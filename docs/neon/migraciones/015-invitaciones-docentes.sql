-- NODOTECH · Migración 015: invitaciones reales a docentes, perfil del docente y videos por clase.
-- 1. Un propietario (con doble factor) crea una invitación con el nombre, el correo y las carreras o cursos
--    del docente. La base devuelve un enlace secreto UNA sola vez (guarda solo su huella sha256); vence a los
--    7 días y se puede anular. El docente abre el enlace, crea su cuenta con ESE correo y la acepta: recién
--    ahí queda como docente de esas áreas. Así no hace falta que la cuenta exista antes.
-- 2. Cada docente completa su perfil: nombre visible, presentación, foto o avatar, audio de voz y el enlace
--    del video de su avatar. Los archivos van a stored_files (bucket teacher-media) y solo los ven el docente
--    y los propietarios.
-- 3. El docente (o un propietario) pone el enlace del video de cada clase de su área en class_videos. No
--    toca el temario guardado: el aula usa ese video antes que el del temario.
-- No borra ni cambia datos existentes. Idempotente.

alter table public.stored_files drop constraint if exists stored_files_bucket_check;
alter table public.stored_files add constraint stored_files_bucket_check
  check (bucket in ('residence-documents', 'academic-resources', 'final-projects', 'signatures',
                    'activity-submissions', 'class-materials', 'teacher-media'));
-- Se suman formatos de audio para la voz del docente (los demás quedan igual).
alter table public.stored_files drop constraint if exists stored_files_mime_type_check;
alter table public.stored_files add constraint stored_files_mime_type_check
  check (mime_type in ('application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'application/vnd.ms-powerpoint',
    'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/wav', 'audio/x-wav', 'audio/ogg', 'audio/webm'));

-- 1. Invitaciones -------------------------------------------------------------------------------------
create table if not exists public.teacher_invitations (
  id uuid primary key default gen_random_uuid(),
  token_hash bytea not null unique,
  email text not null check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  full_name text not null check (char_length(btrim(full_name)) between 2 and 120),
  areas jsonb not null check (jsonb_typeof(areas) = 'array' and jsonb_array_length(areas) > 0),
  created_by uuid references neon_auth."user" (id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  accepted_by uuid references neon_auth."user" (id) on delete set null,
  accepted_at timestamptz,
  revoked_at timestamptz
);
alter table public.teacher_invitations enable row level security;
revoke all on public.teacher_invitations from authenticated, anonymous;

create or replace function public.owner_create_teacher_invitation(_email text, _full_name text, _areas jsonb)
returns text language plpgsql volatile security definer set search_path = public as $$
declare _token text; _clean jsonb;
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  if coalesce(btrim(_email), '') !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Escribe un correo válido' using errcode = '22023';
  end if;
  if char_length(btrim(coalesce(_full_name, ''))) < 2 then
    raise exception 'Escribe el nombre del docente' using errcode = '22023';
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('type', x->>'type', 'slug', x->>'slug')), '[]'::jsonb) into _clean
    from jsonb_array_elements(case when jsonb_typeof(_areas) = 'array' then _areas else '[]'::jsonb end) x
   where x->>'type' in ('program', 'course') and coalesce(x->>'slug', '') <> '';
  if jsonb_array_length(_clean) = 0 then raise exception 'Elige al menos una carrera o curso' using errcode = '22023'; end if;
  _token := translate(encode(gen_random_bytes(24), 'base64'), '+/', '-_');
  insert into public.teacher_invitations (token_hash, email, full_name, areas, created_by)
    values (sha256(convert_to(_token, 'UTF8')), lower(btrim(_email)), btrim(_full_name), _clean, public.request_uid());
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'docente.invitar', lower(btrim(_email)), jsonb_build_object('areas', _clean));
  return _token;
end;
$$;

create or replace function public.owner_list_teacher_invitations()
returns table (id uuid, email text, full_name text, areas jsonb, created_at timestamptz, expires_at timestamptz,
               status text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  return query
    select i.id, i.email, i.full_name, i.areas, i.created_at, i.expires_at,
           case when i.accepted_at is not null then 'aceptada' when i.revoked_at is not null then 'anulada'
                when i.expires_at < now() then 'vencida' else 'pendiente' end
      from public.teacher_invitations i order by i.created_at desc;
end;
$$;

create or replace function public.owner_revoke_teacher_invitation(_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  update public.teacher_invitations set revoked_at = now()
   where id = _id and accepted_at is null and revoked_at is null;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'docente.invitacion_anulada', _id::text, '{}'::jsonb);
end;
$$;

-- Lo que ve quien abre el enlace (sin iniciar sesión): a quién va dirigida y si sigue vigente.
create or replace function public.teacher_invitation_info(_token text)
returns table (full_name text, email text, areas jsonb, status text)
language sql stable security definer set search_path = public as $$
  select i.full_name, i.email, i.areas,
         case when i.accepted_at is not null then 'aceptada' when i.revoked_at is not null then 'anulada'
              when i.expires_at < now() then 'vencida' else 'pendiente' end
    from public.teacher_invitations i
   where i.token_hash = sha256(convert_to(coalesce(_token, ''), 'UTF8'))
$$;

-- La acepta la cuenta que inició sesión, si su correo es el de la invitación.
create or replace function public.accept_teacher_invitation(_token text)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid(); _inv record; _email text;
begin
  if _uid is null then raise exception 'Inicia sesión primero' using errcode = '42501'; end if;
  select * into _inv from public.teacher_invitations
   where token_hash = sha256(convert_to(coalesce(_token, ''), 'UTF8')) for update;
  if not found then raise exception 'La invitación no existe' using errcode = 'P0002'; end if;
  if _inv.accepted_at is not null then
    if _inv.accepted_by = _uid then return _inv.areas; end if;
    raise exception 'Esta invitación ya fue usada' using errcode = '22023';
  end if;
  if _inv.revoked_at is not null then raise exception 'Esta invitación fue anulada' using errcode = '22023'; end if;
  if _inv.expires_at < now() then raise exception 'Esta invitación venció: pide una nueva' using errcode = '22023'; end if;
  select lower(u.email) into _email from neon_auth."user" u where u.id = _uid;
  if _email is distinct from _inv.email then
    raise exception 'Entra con el correo de la invitación (%)', _inv.email using errcode = '42501';
  end if;
  insert into public.teacher_areas (user_id, item_type, item_slug, assigned_by)
    select _uid, x->>'type', x->>'slug', _inv.created_by from jsonb_array_elements(_inv.areas) x
    on conflict do nothing;
  update public.teacher_invitations set accepted_by = _uid, accepted_at = now() where id = _inv.id;
  insert into public.teacher_profiles (user_id, display_name) values (_uid, _inv.full_name)
    on conflict (user_id) do nothing;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (_uid, 'docente.invitacion_aceptada', _inv.id::text, jsonb_build_object('areas', _inv.areas));
  return _inv.areas;
end;
$$;

-- 2. Perfil del docente ---------------------------------------------------------------------------------
create table if not exists public.teacher_profiles (
  user_id uuid primary key references neon_auth."user" (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 120),
  presentation text not null default '' check (char_length(presentation) <= 4000),
  photo_file_id uuid references public.stored_files (id) on delete set null,
  audio_file_id uuid references public.stored_files (id) on delete set null,
  avatar_video_url text not null default '' check (char_length(avatar_video_url) <= 500),
  updated_at timestamptz not null default now()
);
alter table public.teacher_profiles enable row level security;
revoke all on public.teacher_profiles from authenticated, anonymous;
grant select on public.teacher_profiles to authenticated;
drop policy if exists "teacher_profiles_select" on public.teacher_profiles;
create policy "teacher_profiles_select" on public.teacher_profiles
  for select to authenticated using (user_id = public.request_uid() or public.is_owner_aal2());

create or replace function public.teacher_save_profile(_display_name text, _presentation text, _photo_file_id uuid,
                                                       _audio_file_id uuid, _avatar_video_url text)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid();
begin
  if not (public.is_staff_aal2() and (public.is_teacher(_uid) or public.has_role(_uid, 'admin'))) then
    raise exception 'Solo docentes o propietarios con doble factor' using errcode = '42501';
  end if;
  if _photo_file_id is not null and not exists (select 1 from public.stored_files
       where id = _photo_file_id and owner_id = _uid and bucket = 'teacher-media' and complete and mime_type like 'image/%') then
    raise exception 'La foto no es válida' using errcode = '22023';
  end if;
  if _audio_file_id is not null and not exists (select 1 from public.stored_files
       where id = _audio_file_id and owner_id = _uid and bucket = 'teacher-media' and complete and mime_type like 'audio/%') then
    raise exception 'El audio no es válido' using errcode = '22023';
  end if;
  if coalesce(_avatar_video_url, '') <> '' and _avatar_video_url !~ '^https://' then
    raise exception 'El enlace del video debe empezar con https://' using errcode = '22023';
  end if;
  insert into public.teacher_profiles (user_id, display_name, presentation, photo_file_id, audio_file_id, avatar_video_url, updated_at)
    values (_uid, left(btrim(coalesce(_display_name, '')), 120), left(coalesce(_presentation, ''), 4000), _photo_file_id,
            _audio_file_id, coalesce(btrim(_avatar_video_url), ''), now())
    on conflict (user_id) do update set display_name = excluded.display_name, presentation = excluded.presentation,
      photo_file_id = excluded.photo_file_id, audio_file_id = excluded.audio_file_id,
      avatar_video_url = excluded.avatar_video_url, updated_at = now();
end;
$$;

-- Propietarios: perfiles de todos los docentes.
create or replace function public.owner_list_teacher_profiles()
returns table (user_id uuid, email text, display_name text, presentation text, photo_file_id uuid, audio_file_id uuid,
               avatar_video_url text, updated_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  return query
    select p.user_id, u.email::text, p.display_name, p.presentation, p.photo_file_id, p.audio_file_id,
           p.avatar_video_url, p.updated_at
      from public.teacher_profiles p join neon_auth."user" u on u.id = p.user_id order by p.display_name;
end;
$$;

-- Subida por partes: además del material de clase, la foto y el audio del propio docente (hasta 20 MB).
create or replace function public.upload_file_begin(_bucket text, _file_name text, _mime_type text, _size_bytes int,
                                                    _item_slug text)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare _id uuid;
begin
  if _bucket = 'class-materials' then
    if not public.teacher_can(_item_slug) then
      raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
    end if;
  elsif _bucket = 'teacher-media' then
    if not public.is_staff_aal2() then
      raise exception 'Solo docentes o propietarios con doble factor' using errcode = '42501';
    end if;
    if coalesce(_mime_type, '') not in ('image/jpeg', 'image/png', 'image/webp', 'audio/mpeg', 'audio/mp4',
                                        'audio/x-m4a', 'audio/wav', 'audio/x-wav', 'audio/ogg', 'audio/webm') then
      raise exception 'Solo fotos (JPG, PNG, WEBP) o audio (MP3, M4A, WAV, OGG)' using errcode = '22023';
    end if;
  else
    raise exception 'Tipo de archivo no válido' using errcode = '22023';
  end if;
  if _size_bytes not between 1 and 20971520 then
    raise exception 'El archivo debe pesar como máximo 20 MB' using errcode = '22023';
  end if;
  insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content, complete, private)
    values (_bucket, public.request_uid(), left(btrim(_file_name), 200), _mime_type, _size_bytes, ''::bytea, false, true)
    returning id into _id;
  return _id;
end;
$$;

-- 3. Video de cada clase ----------------------------------------------------------------------------------
create table if not exists public.class_videos (
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null,
  class_id text not null check (char_length(class_id) between 1 and 200),
  video jsonb not null,
  updated_by uuid references neon_auth."user" (id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (item_type, item_slug, class_id)
);
alter table public.class_videos enable row level security;
revoke all on public.class_videos from authenticated, anonymous;
grant select on public.class_videos to authenticated;
drop policy if exists "class_videos_select" on public.class_videos;
create policy "class_videos_select" on public.class_videos for select to authenticated using (
  public.teacher_can(item_slug)
  or (video->>'status' = 'publicado' and exists (
        select 1 from public.enrollments e
        where e.user_id = public.request_uid() and e.item_type = class_videos.item_type
          and e.item_slug = class_videos.item_slug and public.is_enrollment_approved(e.status))));

-- _video null o sin enlace: quita el video de esa clase.
create or replace function public.set_class_video(_item_type text, _item_slug text, _class_id text, _video jsonb)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.teacher_can(_item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  if _item_type not in ('program', 'course') then raise exception 'Tipo no válido' using errcode = '22023'; end if;
  if _video is null or coalesce(_video->>'url', '') = '' then
    delete from public.class_videos where item_type = _item_type and item_slug = _item_slug and class_id = _class_id;
  else
    if _video->>'url' !~ '^https://' then raise exception 'El enlace debe empezar con https://' using errcode = '22023'; end if;
    if coalesce(_video->>'status', '') not in ('borrador', 'publicado') then
      raise exception 'Estado no válido' using errcode = '22023';
    end if;
    if coalesce(_video->>'releaseDate', '') <> '' and _video->>'releaseDate' !~ '^\d{4}-\d{2}-\d{2}$' then
      raise exception 'Fecha de estreno no válida' using errcode = '22023';
    end if;
    insert into public.class_videos (item_type, item_slug, class_id, video, updated_by, updated_at)
      values (_item_type, _item_slug, _class_id, _video, public.request_uid(), now())
      on conflict (item_type, item_slug, class_id) do update set video = excluded.video,
        updated_by = excluded.updated_by, updated_at = now();
  end if;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'clase.video', _item_slug || '/' || _class_id,
            jsonb_build_object('url', _video->>'url', 'status', _video->>'status'));
end;
$$;

revoke all on function public.owner_create_teacher_invitation(text, text, jsonb), public.owner_list_teacher_invitations(),
  public.owner_revoke_teacher_invitation(uuid), public.teacher_invitation_info(text), public.accept_teacher_invitation(text),
  public.teacher_save_profile(text, text, uuid, uuid, text), public.owner_list_teacher_profiles(),
  public.set_class_video(text, text, text, jsonb) from public, anonymous;
grant execute on function public.owner_create_teacher_invitation(text, text, jsonb), public.owner_list_teacher_invitations(),
  public.owner_revoke_teacher_invitation(uuid), public.teacher_invitation_info(text), public.accept_teacher_invitation(text),
  public.teacher_save_profile(text, text, uuid, uuid, text), public.owner_list_teacher_profiles(),
  public.set_class_video(text, text, text, jsonb) to authenticated;
-- Quien abre el enlace sin cuenta todavía puede ver a quién va dirigida la invitación.
grant execute on function public.teacher_invitation_info(text) to anonymous;

-- Para deshacer (sin perder datos de otras tablas): drop function de las 8 funciones nuevas, drop table
-- public.class_videos, public.teacher_profiles, public.teacher_invitations, y volver a crear upload_file_begin
-- de la migración 012.
