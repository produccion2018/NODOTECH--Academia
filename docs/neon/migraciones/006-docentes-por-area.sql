-- NODOTECH · Migración 006: docentes con su propia cuenta y acceso solo a su área.
-- Cada docente crea su cuenta (usuario y contraseña) y un propietario le asigna, desde el panel, las
-- carreras o cursos que le corresponden. El docente usa el mismo doble factor que los propietarios y solo
-- ve estudiantes, repasos, evaluaciones y trabajos finales de su área; no ve inscripciones, documentos,
-- correos, certificados ni configuración. Los propietarios siguen viendo todo. Idempotente.

create table if not exists public.teacher_areas (
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null,
  assigned_by uuid references neon_auth."user" (id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (user_id, item_type, item_slug)
);
alter table public.teacher_areas enable row level security;
revoke insert, update, delete on public.teacher_areas from authenticated, anonymous;
revoke select on public.teacher_areas from anonymous;
grant select on public.teacher_areas to authenticated;
drop policy if exists "teacher_areas_select" on public.teacher_areas;
create policy "teacher_areas_select" on public.teacher_areas
  for select to authenticated using (user_id = public.request_uid() or public.is_owner_aal2());

create or replace function public.is_teacher(_uid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select _uid is not null and exists (select 1 from public.teacher_areas where user_id = _uid)
$$;

-- Propietario o docente con el doble factor vigente.
create or replace function public.is_staff_aal2()
returns boolean language sql stable security definer set search_path = public as $$
  select (coalesce(public.has_role(public.request_uid(), 'admin'), false) or public.is_teacher(public.request_uid()))
     and exists (select 1 from public.owner_totp t
                 where t.user_id = public.request_uid() and t.confirmed_at is not null and t.verified_until > now())
$$;

-- ¿Puede la persona actual ver o trabajar sobre este programa? Propietarios: todo. Docentes: su área.
create or replace function public.teacher_can(_slug text)
returns boolean language sql stable security definer set search_path = public as $$
  select public.is_owner_aal2()
      or (public.is_staff_aal2()
          and exists (select 1 from public.teacher_areas a where a.user_id = public.request_uid() and a.item_slug = _slug))
$$;
revoke all on function public.is_teacher(uuid), public.is_staff_aal2(), public.teacher_can(text) from public, anonymous;
grant execute on function public.is_teacher(uuid), public.is_staff_aal2(), public.teacher_can(text) to authenticated;

-- El doble factor ahora también lo usan los docentes (is_owner_aal2 sigue siendo solo de propietarios).
create or replace function public.owner_mfa_status()
returns table (is_owner boolean, enrolled boolean, verified boolean)
language sql stable security definer set search_path = public as $$
  select coalesce(public.has_role(public.request_uid(), 'admin'), false) or public.is_teacher(public.request_uid()),
         exists (select 1 from public.owner_totp t where t.user_id = public.request_uid() and t.confirmed_at is not null),
         public.is_staff_aal2()
$$;

create or replace function public.owner_mfa_enroll()
returns table (secret text, otpauth_uri text)
language plpgsql volatile security definer set search_path = public, extensions as $$
declare
  _uid uuid := public.request_uid();
  _secret bytea;
  _email text;
begin
  if _uid is null or not (public.has_role(_uid, 'admin') or public.is_teacher(_uid)) then
    raise exception 'Solo las cuentas de propietarios y docentes usan este doble factor' using errcode = '42501';
  end if;
  if exists (select 1 from public.owner_totp t where t.user_id = _uid and t.confirmed_at is not null) then
    raise exception 'El doble factor ya está configurado en esta cuenta' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('mfa:' || _uid::text, 0));
  select t.secret into _secret from public.owner_totp t
   where t.user_id = _uid and t.confirmed_at is null and t.updated_at > now() - interval '15 minutes';
  if _secret is null then
    _secret := gen_random_bytes(20);
    insert into public.owner_totp (user_id, secret) values (_uid, _secret)
      on conflict (user_id) do update set secret = excluded.secret, failed_attempts = 0, locked_until = null, updated_at = now();
  end if;
  select u.email into _email from neon_auth."user" u where u.id = _uid;
  return query select public.base32_encode(_secret),
    'otpauth://totp/NODOTECH:' || replace(coalesce(_email, 'cuenta'), '@', '%40')
      || '?secret=' || public.base32_encode(_secret) || '&issuer=NODOTECH&digits=6&period=30';
end;
$$;

create or replace function public.owner_mfa_verify(_code text)
returns boolean language plpgsql volatile security definer set search_path = public as $$
declare
  _uid uuid := public.request_uid();
  _row public.owner_totp%rowtype;
  _now_step bigint := floor(extract(epoch from now()) / 30)::bigint;
  _step bigint;
begin
  if _uid is null or not (public.has_role(_uid, 'admin') or public.is_teacher(_uid)) then
    raise exception 'Solo las cuentas de propietarios y docentes usan este doble factor' using errcode = '42501';
  end if;
  select * into _row from public.owner_totp t where t.user_id = _uid for update;
  if not found then
    raise exception 'Primero configura el doble factor' using errcode = 'P0002';
  end if;
  if _row.locked_until is not null and _row.locked_until > now() then
    raise exception 'Demasiados intentos. Espera unos minutos y vuelve a probar' using errcode = 'P0001';
  end if;
  if coalesce(_code, '') ~ '^[0-9]{6}$' then
    for _step in _now_step - 1 .. _now_step + 1 loop
      if (_row.last_step is null or _step > _row.last_step) and public.totp_code(_row.secret, _step) = _code then
        update public.owner_totp set confirmed_at = coalesce(confirmed_at, now()), last_step = _step,
          failed_attempts = 0, locked_until = null, verified_until = now() + interval '8 hours', updated_at = now()
          where user_id = _uid;
        return true;
      end if;
    end loop;
  end if;
  update public.owner_totp set failed_attempts = failed_attempts + 1,
    locked_until = case when failed_attempts + 1 >= 5 then now() + interval '10 minutes' end,
    updated_at = now()
    where user_id = _uid;
  return false;
end;
$$;
revoke all on function public.owner_mfa_status(), public.owner_mfa_enroll(), public.owner_mfa_verify(text) from public, anonymous;
grant execute on function public.owner_mfa_status(), public.owner_mfa_enroll(), public.owner_mfa_verify(text) to authenticated;

-- Rol de la persona actual, para mostrar el panel que le corresponde (la base valida cada acción igual).
create or replace function public.staff_role()
returns table (is_owner boolean, is_teacher boolean, areas jsonb)
language sql stable security definer set search_path = public as $$
  select coalesce(public.has_role(public.request_uid(), 'admin'), false),
         public.is_teacher(public.request_uid()),
         coalesce((select jsonb_agg(jsonb_build_object('type', a.item_type, 'slug', a.item_slug) order by a.item_type, a.item_slug)
                   from public.teacher_areas a where a.user_id = public.request_uid()), '[]'::jsonb)
$$;
revoke all on function public.staff_role() from public, anonymous;
grant execute on function public.staff_role() to authenticated;

-- Gestión de docentes (solo propietarios con doble factor).
create or replace function public.owner_list_teachers()
returns table (user_id uuid, email text, full_name text, areas jsonb, mfa_configured boolean)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  return query
    select u.id, u.email::text, coalesce(nullif(p.full_name, ''), u.name)::text,
           jsonb_agg(jsonb_build_object('type', a.item_type, 'slug', a.item_slug) order by a.item_type, a.item_slug),
           exists (select 1 from public.owner_totp t where t.user_id = u.id and t.confirmed_at is not null)
      from public.teacher_areas a
      join neon_auth."user" u on u.id = a.user_id
      left join public.profiles p on p.id = u.id
     group by u.id, u.email, u.name, p.full_name
     order by 3;
end;
$$;

create or replace function public.owner_set_teacher(_email text, _areas jsonb)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid; _n int;
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  select u.id into _uid from neon_auth."user" u where lower(u.email) = lower(trim(_email));
  if _uid is null then
    raise exception 'Todavía no hay una cuenta con ese correo. El docente debe crearla primero en Ingresar > Crear cuenta' using errcode = 'P0002';
  end if;
  if jsonb_typeof(_areas) <> 'array' or jsonb_array_length(_areas) = 0 then
    raise exception 'Elige al menos una carrera o curso' using errcode = '22023';
  end if;
  delete from public.teacher_areas where user_id = _uid;
  insert into public.teacher_areas (user_id, item_type, item_slug, assigned_by)
    select _uid, x->>'type', x->>'slug', public.request_uid() from jsonb_array_elements(_areas) x
     where x->>'type' in ('program', 'course') and coalesce(x->>'slug', '') <> ''
    on conflict do nothing;
  get diagnostics _n = row_count;
  if _n = 0 then raise exception 'Elige al menos una carrera o curso' using errcode = '22023'; end if;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'docente.asignar', _uid::text, jsonb_build_object('areas', _areas));
  return _uid;
end;
$$;

create or replace function public.owner_remove_teacher(_user_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  delete from public.teacher_areas where user_id = _user_id;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'docente.quitar', _user_id::text, '{}'::jsonb);
end;
$$;
revoke all on function public.owner_list_teachers(), public.owner_set_teacher(text, jsonb), public.owner_remove_teacher(uuid) from public, anonymous;
grant execute on function public.owner_list_teachers(), public.owner_set_teacher(text, jsonb), public.owner_remove_teacher(uuid) to authenticated;

-- Estudiantes del área: solo nombre, programa y estado (sin documento, correo, teléfono ni notas internas).
create or replace function public.teacher_students()
returns table (enrollment_id uuid, user_id uuid, full_name text, item_type text, item_slug text, item_title text,
  status text, reference_code text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select e.id, e.user_id, e.full_name, e.item_type, e.item_slug, e.item_title, e.status,
         case when public.is_owner_aal2() then e.reference_code end, e.created_at
    from public.enrollments e
   where public.teacher_can(e.item_slug)
   order by e.created_at desc
$$;
revoke all on function public.teacher_students() from public, anonymous;
grant execute on function public.teacher_students() to authenticated;

-- Lecturas por área (se suman a las de propietarios y a las del propio estudiante).
drop policy if exists "final_projects_teacher" on public.final_projects;
create policy "final_projects_teacher" on public.final_projects
  for select to authenticated using (public.teacher_can(item_slug));
drop policy if exists "review_attempts_teacher" on public.review_attempts;
create policy "review_attempts_teacher" on public.review_attempts
  for select to authenticated using (public.teacher_can(item_slug));
drop policy if exists "evaluation_attempts_teacher" on public.evaluation_attempts;
create policy "evaluation_attempts_teacher" on public.evaluation_attempts
  for select to authenticated using (public.teacher_can(item_slug));
drop policy if exists "progress_teacher" on public.lesson_progress;
create policy "progress_teacher" on public.lesson_progress
  for select to authenticated using (public.teacher_can(course_slug));
-- Los docentes configuran los repasos de las clases de su área.
drop policy if exists "review_sets_teacher" on public.review_sets;
create policy "review_sets_teacher" on public.review_sets
  for all to authenticated using (public.teacher_can(item_slug)) with check (public.teacher_can(item_slug));

-- Revisión del trabajo final: propietarios o docentes del área.
create or replace function public.owner_review_final_project(_id uuid, _status text, _feedback text, _grade numeric)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _p public.final_projects%rowtype; _e public.enrollments%rowtype;
begin
  select * into _p from public.final_projects where id = _id;
  if not found then raise exception 'No existe el trabajo' using errcode = 'P0002'; end if;
  if not public.teacher_can(_p.item_slug) then
    raise exception 'Solo propietarios o docentes de esta área, con doble factor' using errcode = '42501';
  end if;
  if _status not in ('en_revision', 'aprobado', 'devuelto') then raise exception 'Estado no válido' using errcode = '22023'; end if;
  if _status = 'devuelto' and char_length(coalesce(trim(_feedback), '')) < 5 then
    raise exception 'Escribe la devolución para el estudiante' using errcode = '22023';
  end if;
  update public.final_projects set status = _status, feedback = nullif(trim(_feedback), ''), grade = _grade,
    reviewer_id = public.request_uid(), reviewed_at = now() where id = _id returning * into _p;
  select * into _e from public.enrollments where id = _p.enrollment_id;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'trabajo_final.' || _status, _e.reference_code, jsonb_build_object('nota', _grade));
  perform public.queue_email('trabajo_final_estado', _e.email, false, 'Tu trabajo final: ' || replace(_status, '_', ' '),
    'Tu trabajo final de ' || _e.item_title || ' quedó ' || replace(_status, '_', ' ') || '.' || coalesce(' Comentarios: ' || nullif(trim(_feedback), ''), ''), _p.id);
end;
$$;
revoke all on function public.owner_review_final_project(uuid, text, text, numeric) from public, anonymous;
grant execute on function public.owner_review_final_project(uuid, text, text, numeric) to authenticated;
