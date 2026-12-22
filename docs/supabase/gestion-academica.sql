-- NODOTECH · Gestión académica
-- Tablas que necesita el panel de propietarios. Aplicar una sola vez en la base actual
-- (Lovable Cloud) pidiéndoselo a Lovable o desde el editor SQL. No borra ni modifica datos existentes.
-- La autorización se valida en la base con RLS usando la función has_role que ya existe.
-- Las escrituras de propietarios exigen además sesión con doble factor (aal2, TOTP de Supabase Auth).

-- Propietario con doble factor verificado en esta sesión.
create or replace function public.is_owner_aal2()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.has_role(_user_id => auth.uid(), _role => 'admin')
     and coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
$$;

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

-- Cualquiera puede leer el contenido publicado (temarios públicos); los propietarios leen todo.
create policy "academic_content_select" on public.academic_content
  for select using (coalesce(published, true) or public.has_role(_user_id => auth.uid(), _role => 'admin'));

create policy "academic_content_write" on public.academic_content
  for all to authenticated
  using (public.is_owner_aal2())
  with check (public.is_owner_aal2());

-- Registro de cambios hechos desde el panel.
create table if not exists public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid not null references auth.users (id),
  action text not null,
  target text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.admin_audit_log enable row level security;

create policy "audit_select_admin" on public.admin_audit_log
  for select to authenticated using (public.has_role(_user_id => auth.uid(), _role => 'admin'));

create policy "audit_insert_admin" on public.admin_audit_log
  for insert to authenticated
  with check (actor_id = auth.uid() and public.is_owner_aal2());

-- Intentos de evaluación de los estudiantes.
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

create policy "attempts_own_select" on public.evaluation_attempts
  for select to authenticated using (user_id = auth.uid() or public.has_role(_user_id => auth.uid(), _role => 'admin'));

create policy "attempts_own_insert" on public.evaluation_attempts
  for insert to authenticated with check (user_id = auth.uid());

-- Archivos del panel (PDF e imágenes de clases). Lectura pública; escritura solo propietarios.
insert into storage.buckets (id, name, public) values ('academic-resources', 'academic-resources', true)
  on conflict (id) do nothing;

create policy "academic_resources_write" on storage.objects
  for all to authenticated
  using (bucket_id = 'academic-resources' and public.is_owner_aal2())
  with check (bucket_id = 'academic-resources' and public.is_owner_aal2());

-- Operaciones críticas sobre tablas que ya existen: si quien escribe es propietario, debe tener doble factor.
-- Son políticas RESTRICTIVAS: no dan permisos nuevos a nadie y no cambian lo que pueden hacer los estudiantes.
create policy "owner_mfa_enrollments_update" on public.enrollments as restrictive
  for update to authenticated
  using (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

create policy "owner_mfa_enrollments_delete" on public.enrollments as restrictive
  for delete to authenticated
  using (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

create policy "owner_mfa_roles_insert" on public.user_roles as restrictive
  for insert to authenticated
  with check (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

create policy "owner_mfa_roles_update" on public.user_roles as restrictive
  for update to authenticated
  using (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

create policy "owner_mfa_roles_delete" on public.user_roles as restrictive
  for delete to authenticated
  using (not public.has_role(_user_id => auth.uid(), _role => 'admin') or public.is_owner_aal2());

-- Los estudiantes guardan intentos solo de clases de programas en los que están inscriptos.
create or replace function public.check_attempt_enrollment()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.enrollments e where e.user_id = new.user_id and e.item_slug = new.item_slug) then
    raise exception 'No hay inscripción para este programa';
  end if;
  return new;
end;
$$;

drop trigger if exists evaluation_attempts_enrollment on public.evaluation_attempts;
create trigger evaluation_attempts_enrollment before insert on public.evaluation_attempts
  for each row execute function public.check_attempt_enrollment();
