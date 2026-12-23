-- NODOTECH · Gestión académica
-- Migración para la base actual (Supabase de Lovable Cloud). Se puede ejecutar más de una vez:
-- solo crea lo que falta y reemplaza las políticas propias de este archivo. No borra ni modifica datos.
--
-- Seguridad:
-- * Los permisos se validan en la base con RLS, usando la función has_role que ya existe.
-- * Las escrituras de propietarios exigen sesión con doble factor (aal2, TOTP de Supabase Auth).
-- * Las respuestas correctas de las evaluaciones viven en evaluation_keys, que los estudiantes no pueden leer.
--   La nota la calcula la función submit_evaluation_attempt en el servidor; el estudiante no puede enviarla.

-- ─── Funciones de apoyo ────────────────────────────────────────────────────────────────────────────

-- Propietario con doble factor verificado en esta sesión.
create or replace function public.is_owner_aal2()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.has_role(_user_id => auth.uid(), _role => 'admin'), false)
     and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
$$;

-- Estados de inscripción que habilitan el aula (mismos que usa el sitio).
create or replace function public.is_enrollment_approved(_status text)
returns boolean
language sql
immutable
as $$
  select lower(coalesce(_status, '')) in ('approved', 'aprobada', 'aprobado', 'active', 'activa')
$$;

-- ─── Contenido académico editado desde el panel ───────────────────────────────────────────────────

create table if not exists public.academic_content (
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null check (item_slug ~ '^[a-z0-9-]+$'),
  published boolean,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id),
  primary key (item_type, item_slug)
);

alter table public.academic_content enable row level security;

drop policy if exists "academic_content_select" on public.academic_content;
create policy "academic_content_select" on public.academic_content
  for select using (coalesce(published, true) or public.has_role(_user_id => auth.uid(), _role => 'admin'));

drop policy if exists "academic_content_write" on public.academic_content;
create policy "academic_content_write" on public.academic_content
  for all to authenticated
  using (public.is_owner_aal2())
  with check (public.is_owner_aal2());

-- ─── Auditoría ────────────────────────────────────────────────────────────────────────────────────

create table if not exists public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid not null references auth.users (id),
  action text not null,
  target text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.admin_audit_log enable row level security;

drop policy if exists "audit_select_admin" on public.admin_audit_log;
create policy "audit_select_admin" on public.admin_audit_log
  for select to authenticated using (public.has_role(_user_id => auth.uid(), _role => 'admin'));

drop policy if exists "audit_insert_admin" on public.admin_audit_log;
create policy "audit_insert_admin" on public.admin_audit_log
  for insert to authenticated
  with check (actor_id = auth.uid() and public.is_owner_aal2());

-- ─── Evaluaciones: clave de respuestas (privada) e intentos ───────────────────────────────────────

create table if not exists public.evaluation_keys (
  item_slug text not null,
  class_id text not null,
  questions jsonb not null,
  attempts_allowed int not null default 3 check (attempts_allowed between 1 and 20),
  passing_grade numeric(2, 1) not null default 3.0 check (passing_grade between 0 and 5),
  updated_at timestamptz not null default now(),
  primary key (item_slug, class_id)
);

alter table public.evaluation_keys enable row level security;

-- Solo propietarios. Los estudiantes no leen las respuestas correctas.
drop policy if exists "evaluation_keys_owner" on public.evaluation_keys;
create policy "evaluation_keys_owner" on public.evaluation_keys
  for all to authenticated
  using (public.is_owner_aal2())
  with check (public.is_owner_aal2());

create table if not exists public.evaluation_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  item_slug text not null,
  class_id text not null,
  grade numeric(2, 1) not null check (grade between 0 and 5),
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.evaluation_attempts enable row level security;

drop policy if exists "attempts_own_select" on public.evaluation_attempts;
create policy "attempts_own_select" on public.evaluation_attempts
  for select to authenticated using (user_id = auth.uid() or public.has_role(_user_id => auth.uid(), _role => 'admin'));

-- Sin política de inserción: los intentos solo entran por submit_evaluation_attempt.
drop policy if exists "attempts_own_insert" on public.evaluation_attempts;

-- Corrige en el servidor, controla inscripción aprobada y límite de intentos, y guarda el intento.
create or replace function public.submit_evaluation_attempt(_item_slug text, _class_id text, _answers jsonb)
returns table (grade numeric, passed boolean, attempts_used int, attempts_allowed int)
language plpgsql
security definer
set search_path = public
as $$
declare
  _uid uuid := auth.uid();
  _key public.evaluation_keys%rowtype;
  _q jsonb;
  _points numeric := 0;
  _max numeric := 0;
  _used int;
  _grade numeric(2, 1);
begin
  if _uid is null then
    raise exception 'Inicia sesión para enviar la evaluación' using errcode = '28000';
  end if;

  if not exists (
    select 1 from public.enrollments e
    where e.user_id = _uid and e.item_slug = _item_slug and public.is_enrollment_approved(e.status)
  ) then
    raise exception 'No tienes una inscripción aprobada en este programa' using errcode = '42501';
  end if;

  select * into _key from public.evaluation_keys k where k.item_slug = _item_slug and k.class_id = _class_id;
  if not found then
    raise exception 'Esta evaluación todavía no está habilitada' using errcode = 'P0002';
  end if;

  select count(*) into _used from public.evaluation_attempts a
    where a.user_id = _uid and a.item_slug = _item_slug and a.class_id = _class_id;
  if _used >= _key.attempts_allowed then
    raise exception 'Ya usaste los % intentos permitidos', _key.attempts_allowed using errcode = 'P0001';
  end if;

  for _q in select * from jsonb_array_elements(_key.questions) loop
    if _q ->> 'kind' = 'opcion-multiple' then
      _max := _max + coalesce((_q ->> 'points')::numeric, 1);
      if _answers ->> (_q ->> 'id') = _q ->> 'correctIndex' then
        _points := _points + coalesce((_q ->> 'points')::numeric, 1);
      end if;
    elsif _q ->> 'kind' = 'verdadero-falso' then
      _max := _max + coalesce((_q ->> 'points')::numeric, 1);
      if _answers ->> (_q ->> 'id') = _q ->> 'correct' then
        _points := _points + coalesce((_q ->> 'points')::numeric, 1);
      end if;
    end if;
    -- Las preguntas abiertas no suman a la nota automática: las revisa un propietario.
  end loop;

  _grade := case when _max > 0 then round(_points / _max * 5, 1) else 0 end;

  insert into public.evaluation_attempts (user_id, item_slug, class_id, grade, answers)
    values (_uid, _item_slug, _class_id, _grade, coalesce(_answers, '{}'::jsonb));

  return query select _grade::numeric, _grade >= _key.passing_grade, _used + 1, _key.attempts_allowed;
end;
$$;

revoke all on function public.submit_evaluation_attempt(text, text, jsonb) from public, anon;
grant execute on function public.submit_evaluation_attempt(text, text, jsonb) to authenticated;

-- ─── Archivos del panel (PDF e imágenes de clases) ────────────────────────────────────────────────

insert into storage.buckets (id, name, public) values ('academic-resources', 'academic-resources', true)
  on conflict (id) do nothing;

drop policy if exists "academic_resources_write" on storage.objects;
create policy "academic_resources_write" on storage.objects
  for all to authenticated
  using (bucket_id = 'academic-resources' and public.is_owner_aal2())
  with check (bucket_id = 'academic-resources' and public.is_owner_aal2());

-- ─── Tablas que ya existen: lectura y gestión para propietarios ───────────────────────────────────
-- Permisivas: solo agregan acceso para propietarios con doble factor. No cambian lo que ve un estudiante.

drop policy if exists "owner_select_profiles" on public.profiles;
create policy "owner_select_profiles" on public.profiles
  for select to authenticated using (public.is_owner_aal2());

drop policy if exists "owner_select_enrollments" on public.enrollments;
create policy "owner_select_enrollments" on public.enrollments
  for select to authenticated using (public.is_owner_aal2());

drop policy if exists "owner_update_enrollments" on public.enrollments;
create policy "owner_update_enrollments" on public.enrollments
  for update to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

drop policy if exists "owner_select_progress" on public.lesson_progress;
create policy "owner_select_progress" on public.lesson_progress
  for select to authenticated using (public.is_owner_aal2());

-- Restrictivas: si quien escribe es propietario, debe tener doble factor. No dan permisos nuevos a nadie.
drop policy if exists "owner_mfa_enrollments_update" on public.enrollments;
create policy "owner_mfa_enrollments_update" on public.enrollments as restrictive
  for update to authenticated
  using (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

drop policy if exists "owner_mfa_enrollments_delete" on public.enrollments;
create policy "owner_mfa_enrollments_delete" on public.enrollments as restrictive
  for delete to authenticated
  using (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

drop policy if exists "owner_mfa_roles_insert" on public.user_roles;
create policy "owner_mfa_roles_insert" on public.user_roles as restrictive
  for insert to authenticated
  with check (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

drop policy if exists "owner_mfa_roles_update" on public.user_roles;
create policy "owner_mfa_roles_update" on public.user_roles as restrictive
  for update to authenticated
  using (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

drop policy if exists "owner_mfa_roles_delete" on public.user_roles;
create policy "owner_mfa_roles_delete" on public.user_roles as restrictive
  for delete to authenticated
  using (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

-- Versiones anteriores de este archivo creaban este disparador; la función de envío ya controla la inscripción.
drop trigger if exists evaluation_attempts_enrollment on public.evaluation_attempts;
drop function if exists public.check_attempt_enrollment();
