-- NODOTECH · Gestión académica
-- Tablas que necesita el panel de propietarios. Aplicar una sola vez en la base actual
-- (Lovable Cloud) pidiéndoselo a Lovable o desde el editor SQL. No borra ni modifica datos existentes.
-- La autorización se valida en la base con RLS usando la función has_role que ya existe.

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
  using (public.has_role(_user_id => auth.uid(), _role => 'admin'))
  with check (public.has_role(_user_id => auth.uid(), _role => 'admin'));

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
  with check (actor_id = auth.uid() and public.has_role(_user_id => auth.uid(), _role => 'admin'));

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
  using (bucket_id = 'academic-resources' and public.has_role(_user_id => auth.uid(), _role => 'admin'))
  with check (bucket_id = 'academic-resources' and public.has_role(_user_id => auth.uid(), _role => 'admin'));
