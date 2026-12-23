-- NODOTECH · Esquema base para un proyecto Supabase NUEVO (vacío).
-- Recrea las tablas que el sitio ya usa (mismos nombres y columnas que la base de Lovable Cloud),
-- con permisos (RLS) revisados. Después de este archivo se ejecuta gestion-academica.sql.
-- Se puede ejecutar más de una vez. No contiene datos personales ni datos de ejemplo.
--
-- Orden en un proyecto nuevo:
--   1. esquema-base.sql   (este archivo)
--   2. gestion-academica.sql
--   3. Crear las cuentas de los propietarios desde el sitio y asignarles el rol (ver al final).

create extension if not exists pgcrypto;

-- ─── Roles ────────────────────────────────────────────────────────────────────────────────────────

do $$ begin
  create type public.app_role as enum ('admin', 'student');
exception when duplicate_object then null; end $$;

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

drop policy if exists "roles_select_own_or_admin" on public.user_roles;
create policy "roles_select_own_or_admin" on public.user_roles
  for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));

drop policy if exists "roles_admin_manage" on public.user_roles;
create policy "roles_admin_manage" on public.user_roles
  for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- ─── Perfiles ─────────────────────────────────────────────────────────────────────────────────────

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  document_type text,
  document_number text,
  birth_date date,
  phone text,
  neighborhood text,
  municipality text not null default 'Cartagena de Indias',
  department text not null default 'Bolívar',
  address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = auth.uid());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (id = auth.uid());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Cada cuenta nueva recibe su perfil y el rol de estudiante.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
    values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
    on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'student')
    on conflict (user_id, role) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─── Inscripciones ────────────────────────────────────────────────────────────────────────────────

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null,
  item_title text not null,
  knowledge_level text not null,
  availability text not null,
  status text not null default 'pending',
  residence_document_path text,
  decided_at timestamptz,
  decided_by uuid references auth.users (id),
  decision_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.enrollments enable row level security;

drop policy if exists "enrollments_select_own" on public.enrollments;
create policy "enrollments_select_own" on public.enrollments
  for select to authenticated using (user_id = auth.uid());

-- El estudiante solo crea solicitudes pendientes a su nombre; no puede aprobarse.
drop policy if exists "enrollments_insert_own_pending" on public.enrollments;
create policy "enrollments_insert_own_pending" on public.enrollments
  for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending' and decided_at is null and decided_by is null);

-- ─── Progreso de clases ───────────────────────────────────────────────────────────────────────────

create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_id)
);

alter table public.lesson_progress enable row level security;

drop policy if exists "progress_own" on public.lesson_progress;
create policy "progress_own" on public.lesson_progress
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ─── Certificados ─────────────────────────────────────────────────────────────────────────────────

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  course_title text not null,
  verification_code text not null unique default upper(encode(gen_random_bytes(6), 'hex')),
  issued_at timestamptz not null default now()
);

alter table public.certificates enable row level security;

drop policy if exists "certificates_select_own_or_admin" on public.certificates;
create policy "certificates_select_own_or_admin" on public.certificates
  for select to authenticated using (user_id = auth.uid() or public.has_role(auth.uid(), 'admin'));

-- Solo los propietarios emiten certificados (el estudiante no puede emitirse uno).
drop policy if exists "certificates_admin_write" on public.certificates;
create policy "certificates_admin_write" on public.certificates
  for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- Verificación pública por código, sin exponer la tabla.
create or replace function public.verify_certificate(_code text)
returns table (course_title text, issued_at timestamptz)
language sql
stable
security definer
set search_path = public
as $$
  select c.course_title, c.issued_at from public.certificates c where c.verification_code = upper(_code)
$$;

grant execute on function public.verify_certificate(text) to anon, authenticated;

-- ─── Formularios públicos ─────────────────────────────────────────────────────────────────────────

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 200),
  email text not null check (char_length(email) between 3 and 320),
  subject text not null check (char_length(subject) between 1 and 200),
  message text not null check (char_length(message) between 1 and 5000),
  status text not null default 'nuevo',
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "contact_insert_public" on public.contact_messages;
create policy "contact_insert_public" on public.contact_messages
  for insert to anon, authenticated with check (status = 'nuevo');

drop policy if exists "contact_admin" on public.contact_messages;
create policy "contact_admin" on public.contact_messages
  for all to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) between 3 and 320),
  consent boolean not null,
  source text not null default 'sitio',
  created_at timestamptz not null default now()
);

alter table public.newsletter_subscribers enable row level security;

drop policy if exists "newsletter_insert_public" on public.newsletter_subscribers;
create policy "newsletter_insert_public" on public.newsletter_subscribers
  for insert to anon, authenticated with check (consent = true);

drop policy if exists "newsletter_admin" on public.newsletter_subscribers;
create policy "newsletter_admin" on public.newsletter_subscribers
  for all to authenticated using (public.has_role(auth.uid(), 'admin')) with check (public.has_role(auth.uid(), 'admin'));

-- ─── Soportes de residencia (privados) ────────────────────────────────────────────────────────────

insert into storage.buckets (id, name, public) values ('residence-documents', 'residence-documents', false)
  on conflict (id) do nothing;

-- Cada estudiante sube y ve solo su carpeta ({su id}/archivo).
drop policy if exists "residence_own_insert" on storage.objects;
create policy "residence_own_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'residence-documents' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "residence_own_select" on storage.objects;
create policy "residence_own_select" on storage.objects
  for select to authenticated
  using (bucket_id = 'residence-documents' and ((storage.foldername(name))[1] = auth.uid()::text or public.has_role(auth.uid(), 'admin')));

-- ─── Primer propietario ───────────────────────────────────────────────────────────────────────────
-- Después de que cada propietario cree su cuenta en el sitio, ejecutar (con el correo real):
--
--   insert into public.user_roles (user_id, role)
--   select id, 'admin' from auth.users where email = 'CORREO_DEL_PROPIETARIO'
--   on conflict (user_id, role) do nothing;
