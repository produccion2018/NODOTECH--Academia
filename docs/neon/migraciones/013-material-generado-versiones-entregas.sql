-- 013: material generado automáticamente, borradores y versiones del contenido, y preentregas con fechas.
-- No borra datos. Se puede aplicar dos veces. Reversión al final.

-- ─── 1) Material generado por NODOTECH (sin una persona que lo suba) ────────────────────────────────
-- Los PDF generados se guardan una sola vez por contenido (sha256) y varias carreras pueden usar el mismo.
alter table public.stored_files alter column owner_id drop not null;
alter table public.stored_files add column if not exists sha256 text;
create unique index if not exists stored_files_generated_sha on public.stored_files (sha256)
  where bucket = 'class-materials' and sha256 is not null;

alter table public.class_materials alter column uploaded_by drop not null;
alter table public.class_materials add column if not exists scope text not null default 'clase';
alter table public.class_materials drop constraint if exists class_materials_scope_check;
alter table public.class_materials add constraint class_materials_scope_check
  check (scope in ('programa', 'modulo', 'clase'));
-- 'generado' = lo cargó la plataforma; 'panel' = lo subió o cambió un propietario. La carga automática
-- nunca pisa un material que un propietario cambió.
alter table public.class_materials add column if not exists source text not null default 'panel';
alter table public.class_materials drop constraint if exists class_materials_source_check;
alter table public.class_materials add constraint class_materials_source_check check (source in ('panel', 'generado'));
create unique index if not exists class_materials_generated_key
  on public.class_materials (item_type, item_slug, scope, class_id, kind) where source = 'generado';

-- Un archivo puede estar en varios materiales: solo se borra cuando ya nadie lo usa.
create or replace function public.update_class_material(_id uuid, _title text, _kind text, _published boolean,
                                                        _position int, _new_file_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _m record; _uid uuid := public.request_uid();
begin
  select * into _m from public.class_materials where id = _id for update;
  if not found then raise exception 'Material no encontrado' using errcode = 'P0002'; end if;
  if not public.teacher_can(_m.item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  if _new_file_id is not null and (
       not exists (select 1 from public.stored_files where id = _new_file_id and owner_id = _uid and bucket = 'class-materials' and complete)
       or exists (select 1 from public.class_materials where file_id = _new_file_id)) then
    raise exception 'Archivo no válido' using errcode = '22023';
  end if;
  update public.class_materials set
    title = coalesce(nullif(btrim(_title), ''), title),
    kind = coalesce(_kind, kind),
    published = coalesce(_published, published),
    published_at = case when coalesce(_published, published) and not published then now()
                        when not coalesce(_published, published) then null else published_at end,
    position = coalesce(_position, position),
    file_id = coalesce(_new_file_id, file_id),
    file_name = coalesce((select f.file_name from public.stored_files f where f.id = _new_file_id), file_name),
    mime_type = coalesce((select f.mime_type from public.stored_files f where f.id = _new_file_id), mime_type),
    size_bytes = coalesce((select f.size_bytes from public.stored_files f where f.id = _new_file_id), size_bytes),
    source = case when _new_file_id is not null or nullif(btrim(_title), '') is not null or _kind is not null
                  then 'panel' else source end,
    updated_by = _uid, updated_at = now()
  where id = _id;
  if _new_file_id is not null and not exists (select 1 from public.class_materials where file_id = _m.file_id) then
    delete from public.stored_files where id = _m.file_id;
  end if;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (_uid, case when _new_file_id is not null then 'material.reemplazado' else 'material.editado' end,
            _m.item_type || ':' || _m.item_slug,
            jsonb_build_object('clase', _m.class_id, 'titulo', coalesce(nullif(btrim(_title), ''), _m.title),
                               'publicado', coalesce(_published, _m.published)));
end;
$$;

create or replace function public.delete_class_material(_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _m record;
begin
  select * into _m from public.class_materials where id = _id;
  if not found then raise exception 'Material no encontrado' using errcode = 'P0002'; end if;
  if not public.teacher_can(_m.item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  delete from public.class_materials where id = _id;
  if not exists (select 1 from public.class_materials where file_id = _m.file_id) then
    delete from public.stored_files where id = _m.file_id;
  end if;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'material.eliminado', _m.item_type || ':' || _m.item_slug,
            jsonb_build_object('clase', _m.class_id, 'titulo', _m.title, 'tipo', _m.kind));
end;
$$;

-- Resumen para el control de cumplimiento: cuántos archivos hay por carrera o curso, alcance y tipo.
create or replace function public.material_summary()
returns table (item_type text, item_slug text, scope text, kind text, class_id text, total int, published int, bytes bigint)
language sql stable security definer set search_path = public as $$
  select m.item_type, m.item_slug, m.scope, m.kind, m.class_id, count(*)::int,
         count(*) filter (where m.published)::int, sum(m.size_bytes)::bigint
  from public.class_materials m
  where public.is_staff_aal2()
  group by 1, 2, 3, 4, 5
$$;
revoke all on function public.material_summary() from public, anonymous;
grant execute on function public.material_summary() to authenticated;

-- ─── 2) Borradores y versiones anteriores del contenido académico ───────────────────────────────────
create table if not exists public.academic_content_drafts (
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null check (item_slug ~ '^[a-z0-9-]+$'),
  data jsonb not null,
  saved_at timestamptz not null default now(),
  saved_by uuid references neon_auth."user" (id),
  primary key (item_type, item_slug)
);
alter table public.academic_content_drafts enable row level security;
revoke all on public.academic_content_drafts from anonymous;
grant select, insert, update, delete on public.academic_content_drafts to authenticated;
drop policy if exists "academic_content_drafts_owner" on public.academic_content_drafts;
create policy "academic_content_drafts_owner" on public.academic_content_drafts
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

create table if not exists public.academic_content_versions (
  id uuid primary key default gen_random_uuid(),
  item_type text not null,
  item_slug text not null,
  kind text not null check (kind in ('publicado', 'borrador', 'eliminado')),
  published boolean,
  data jsonb not null,
  saved_at timestamptz not null default now(),
  saved_by uuid
);
create index if not exists academic_content_versions_item on public.academic_content_versions (item_type, item_slug, saved_at desc);
alter table public.academic_content_versions enable row level security;
revoke all on public.academic_content_versions from anonymous, authenticated;
grant select on public.academic_content_versions to authenticated;
drop policy if exists "academic_content_versions_owner" on public.academic_content_versions;
create policy "academic_content_versions_owner" on public.academic_content_versions
  for select to authenticated using (public.is_owner_aal2());

-- Cada guardado queda como versión, también lo que se borra. Las versiones no se editan ni se borran.
create or replace function public.keep_content_version()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_table_name = 'academic_content' then
    if tg_op = 'DELETE' then
      insert into public.academic_content_versions (item_type, item_slug, kind, published, data, saved_by)
        values (old.item_type, old.item_slug, 'eliminado', old.published, old.data, public.request_uid());
      return old;
    end if;
    insert into public.academic_content_versions (item_type, item_slug, kind, published, data, saved_by)
      values (new.item_type, new.item_slug, 'publicado', new.published, new.data, coalesce(public.request_uid(), new.updated_by));
  else
    if tg_op = 'DELETE' then return old; end if;
    insert into public.academic_content_versions (item_type, item_slug, kind, published, data, saved_by)
      values (new.item_type, new.item_slug, 'borrador', null, new.data, coalesce(public.request_uid(), new.saved_by));
  end if;
  return new;
end;
$$;
drop trigger if exists academic_content_version on public.academic_content;
create trigger academic_content_version after insert or update or delete on public.academic_content
  for each row execute function public.keep_content_version();
drop trigger if exists academic_content_draft_version on public.academic_content_drafts;
create trigger academic_content_draft_version after insert or update on public.academic_content_drafts
  for each row execute function public.keep_content_version();

-- La versión vigente de lo que ya estaba guardado antes de esta migración.
insert into public.academic_content_versions (item_type, item_slug, kind, published, data, saved_at, saved_by)
select c.item_type, c.item_slug, 'publicado', c.published, c.data, c.updated_at, c.updated_by
from public.academic_content c
where not exists (select 1 from public.academic_content_versions v
                  where v.item_type = c.item_type and v.item_slug = c.item_slug);

-- ─── 3) Guías de actividades, preentregas y proyecto final: fechas y entregas ──────────────────────
-- El contenido de cada instancia va en el temario. Acá van las fechas que fijan los propietarios:
-- una fecha fija (due_at) o una cantidad de días desde la aprobación de la inscripción (due_days).
create table if not exists public.practice_deadlines (
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null,
  practice_key text not null check (char_length(practice_key) between 3 and 200),
  kind text not null check (kind in ('guia', 'preentrega', 'proyecto_final')),
  due_at timestamptz,
  due_days int check (due_days is null or due_days between 1 and 1000),
  accepts_late boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references neon_auth."user" (id),
  primary key (item_type, item_slug, practice_key)
);
alter table public.practice_deadlines enable row level security;
revoke all on public.practice_deadlines from anonymous;
grant select on public.practice_deadlines to authenticated;
drop policy if exists "practice_deadlines_select" on public.practice_deadlines;
create policy "practice_deadlines_select" on public.practice_deadlines for select to authenticated using (
  public.teacher_can(item_slug)
  or exists (select 1 from public.enrollments e where e.user_id = public.request_uid()
             and e.item_type = practice_deadlines.item_type and e.item_slug = practice_deadlines.item_slug
             and public.is_enrollment_approved(e.status)));

create or replace function public.set_practice_deadline(_item_type text, _item_slug text, _practice_key text, _kind text,
                                                        _due_at timestamptz, _due_days int, _accepts_late boolean)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.teacher_can(_item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  if _due_at is not null and _due_days is not null then
    raise exception 'Elige una fecha fija o una cantidad de días, no las dos' using errcode = '22023';
  end if;
  insert into public.practice_deadlines (item_type, item_slug, practice_key, kind, due_at, due_days, accepts_late, updated_by)
    values (_item_type, _item_slug, _practice_key, _kind, _due_at, _due_days, coalesce(_accepts_late, true), public.request_uid())
  on conflict (item_type, item_slug, practice_key) do update set kind = excluded.kind, due_at = excluded.due_at,
    due_days = excluded.due_days, accepts_late = excluded.accepts_late, updated_at = now(), updated_by = excluded.updated_by;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'entrega.fecha', _item_type || ':' || _item_slug,
            jsonb_build_object('entrega', _practice_key, 'fecha', _due_at, 'dias', _due_days));
end;
$$;
revoke all on function public.set_practice_deadline(text, text, text, text, timestamptz, int, boolean) from public, anonymous;
grant execute on function public.set_practice_deadline(text, text, text, text, timestamptz, int, boolean) to authenticated;

-- Fecha límite de una entrega para una inscripción.
create or replace function public.practice_due_for(_enrollment_id uuid, _practice_key text)
returns timestamptz language sql stable security definer set search_path = public as $$
  select coalesce(d.due_at, coalesce(e.decided_at, e.created_at) + make_interval(days => d.due_days))
  from public.enrollments e
  join public.practice_deadlines d on d.item_type = e.item_type and d.item_slug = e.item_slug and d.practice_key = _practice_key
  where e.id = _enrollment_id
$$;
revoke all on function public.practice_due_for(uuid, text) from public, anonymous;


-- Fechas límite que ve el estudiante en su aula, ya calculadas para su inscripción.
create or replace function public.my_practice_deadlines(_item_slug text)
returns table (practice_key text, kind text, due_at timestamptz, accepts_late boolean)
language sql stable security definer set search_path = public as $$
  select d.practice_key, d.kind, coalesce(d.due_at, coalesce(e.decided_at, e.created_at) + make_interval(days => d.due_days)),
         d.accepts_late
  from public.enrollments e
  join public.practice_deadlines d on d.item_type = e.item_type and d.item_slug = e.item_slug
  where e.user_id = public.request_uid() and e.item_slug = _item_slug and public.is_enrollment_approved(e.status)
$$;
revoke all on function public.my_practice_deadlines(text) from public, anonymous;
grant execute on function public.my_practice_deadlines(text) to authenticated;

alter table public.activity_submissions add column if not exists kind text not null default 'actividad';
alter table public.activity_submissions drop constraint if exists activity_submissions_kind_check;
alter table public.activity_submissions add constraint activity_submissions_kind_check
  check (kind in ('actividad', 'guia', 'preentrega', 'proyecto_final'));
alter table public.activity_submissions add column if not exists due_at timestamptz;
alter table public.activity_submissions add column if not exists late boolean not null default false;

-- Entrega del estudiante. La clave dice el tipo: «guia:…», «preentrega:…», «proyecto-final»; lo demás es
-- una actividad de clase. Si la entrega tiene fecha, se guarda y se marca si llegó tarde; si no se aceptan
-- entregas tarde, se rechaza.
create or replace function public.submit_activity(_item_slug text, _class_id text, _activity_key text,
  _activity_title text, _answer text, _link text, _file_id uuid)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare
  _uid uuid := public.request_uid(); _e public.enrollments%rowtype; _s public.activity_submissions%rowtype; _id uuid;
  _kind text := case when _activity_key like 'guia:%' then 'guia' when _activity_key like 'preentrega:%' then 'preentrega'
                     when _activity_key = 'proyecto-final' then 'proyecto_final' else 'actividad' end;
  _due timestamptz; _late_ok boolean;
begin
  if _uid is null then raise exception 'Inicia sesión para entregar' using errcode = '28000'; end if;
  select * into _e from public.enrollments where user_id = _uid and item_slug = _item_slug and public.is_enrollment_approved(status) limit 1;
  if not found then raise exception 'Solo puedes entregar actividades de tu carrera o curso aprobado' using errcode = '42501'; end if;
  if coalesce(trim(_answer), '') = '' and coalesce(trim(_link), '') = '' and _file_id is null then
    raise exception 'Escribe tu respuesta, pega un enlace o adjunta un archivo' using errcode = '22023';
  end if;
  if coalesce(trim(_link), '') <> '' and trim(_link) !~ '^https?://' then
    raise exception 'El enlace debe empezar con http:// o https://' using errcode = '22023';
  end if;
  if _file_id is not null and not exists (select 1 from public.stored_files f where f.id = _file_id and f.owner_id = _uid and f.bucket = 'activity-submissions') then
    raise exception 'Archivo no válido' using errcode = '42501';
  end if;
  _due := public.practice_due_for(_e.id, _activity_key);
  select accepts_late into _late_ok from public.practice_deadlines
    where item_type = _e.item_type and item_slug = _e.item_slug and practice_key = _activity_key;
  if _due is not null and now() > _due and not coalesce(_late_ok, true) then
    raise exception 'La fecha límite de esta entrega ya pasó' using errcode = '22023';
  end if;
  select * into _s from public.activity_submissions where enrollment_id = _e.id and class_id = _class_id and activity_key = _activity_key for update;
  if found then
    if _s.status = 'aprobada' then raise exception 'Esta actividad ya fue aprobada' using errcode = '22023'; end if;
    update public.activity_submissions set answer_text = coalesce(trim(_answer), ''), link_url = nullif(trim(_link), ''),
      file_id = _file_id, status = 'entregada', version = version + 1, updated_at = now(),
      kind = _kind, due_at = _due, late = (_due is not null and now() > _due)
      where id = _s.id returning id into _id;
  else
    insert into public.activity_submissions (user_id, enrollment_id, item_type, item_slug, class_id, activity_key, activity_title,
                                             answer_text, link_url, file_id, kind, due_at, late)
      values (_uid, _e.id, _e.item_type, _item_slug, left(_class_id, 200), left(_activity_key, 200), left(coalesce(_activity_title, ''), 300),
        coalesce(trim(_answer), ''), nullif(trim(_link), ''), _file_id, _kind, _due, (_due is not null and now() > _due))
      returning id into _id;
  end if;
  return _id;
end;
$$;
revoke all on function public.submit_activity(text, text, text, text, text, text, uuid) from public, anonymous;
grant execute on function public.submit_activity(text, text, text, text, text, text, uuid) to authenticated;

-- Reversión (no borra entregas ni archivos):
--   drop trigger academic_content_version on public.academic_content;
--   drop trigger academic_content_draft_version on public.academic_content_drafts;
--   drop function public.material_summary(); drop function public.set_practice_deadline(...);
--   Las tablas nuevas pueden quedar: no las usa nada más.
