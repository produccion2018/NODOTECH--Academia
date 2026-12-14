create type public.app_role as enum ('admin', 'student');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles"
on public.user_roles for select to authenticated
using (user_id = (select auth.uid()));
create index user_roles_user_id_idx on public.user_roles (user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  document_type text,
  document_number text,
  birth_date date,
  phone text,
  department text not null default 'Bolívar',
  municipality text not null default 'Cartagena de Indias',
  neighborhood text,
  address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "Students and administrators can read profiles"
on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Students and administrators can update profiles"
on public.profiles for update to authenticated
using (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')))
with check (id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));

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
  insert into public.user_roles (user_id, role)
  values (new.id, 'student')
  on conflict (user_id, role) do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null,
  item_title text not null,
  status text not null default 'recibida' check (status in ('recibida', 'en_revision', 'requiere_documentos', 'aprobada', 'rechazada')),
  knowledge_level text not null,
  availability text not null,
  residence_document_path text,
  decision_reason text,
  decided_by uuid,
  decided_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, item_type, item_slug)
);
grant select, insert, update on public.enrollments to authenticated;
grant all on public.enrollments to service_role;
alter table public.enrollments enable row level security;
create policy "Students and administrators can read applications"
on public.enrollments for select to authenticated
using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Students can submit their own applications"
on public.enrollments for insert to authenticated
with check (user_id = (select auth.uid()) and status = 'recibida');
create policy "Administrators can review applications"
on public.enrollments for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create index enrollments_user_created_idx on public.enrollments (user_id, created_at desc);
create index enrollments_status_created_idx on public.enrollments (status, created_at desc);

create table public.lesson_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_slug text not null,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_id)
);
grant select, insert, delete on public.lesson_progress to authenticated;
grant all on public.lesson_progress to service_role;
alter table public.lesson_progress enable row level security;
create policy "Students and administrators can read lesson progress"
on public.lesson_progress for select to authenticated
using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Students can record their own lesson progress"
on public.lesson_progress for insert to authenticated
with check (user_id = (select auth.uid()));
create policy "Students can remove their own lesson progress"
on public.lesson_progress for delete to authenticated
using (user_id = (select auth.uid()));
create index lesson_progress_course_idx on public.lesson_progress (user_id, course_slug);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_slug text not null,
  course_title text not null,
  verification_code text not null unique,
  issued_at timestamptz not null default now(),
  unique (user_id, course_slug)
);
grant select, insert on public.certificates to authenticated;
grant all on public.certificates to service_role;
alter table public.certificates enable row level security;
create policy "Students and administrators can read certificates"
on public.certificates for select to authenticated
using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()), 'admin')));
create policy "Students can receive their own certificates"
on public.certificates for insert to authenticated
with check (user_id = (select auth.uid()));
create index certificates_user_issued_idx on public.certificates (user_id, issued_at desc);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  subject text not null check (char_length(subject) between 2 and 160),
  message text not null check (char_length(message) between 10 and 4000),
  status text not null default 'nuevo' check (status in ('nuevo', 'leido')),
  created_at timestamptz not null default now()
);
grant insert on public.contact_messages to anon, authenticated;
grant select, update on public.contact_messages to authenticated;
grant all on public.contact_messages to service_role;
alter table public.contact_messages enable row level security;
create policy "Administrators can read contact messages"
on public.contact_messages for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Administrators can update contact messages"
on public.contact_messages for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Visitors can send contact messages"
on public.contact_messages for insert to anon, authenticated
with check (true);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) between 3 and 254),
  consent boolean not null default false,
  source text not null default 'sitio',
  created_at timestamptz not null default now()
);
grant insert on public.newsletter_subscribers to anon, authenticated;
grant select, delete on public.newsletter_subscribers to authenticated;
grant all on public.newsletter_subscribers to service_role;
alter table public.newsletter_subscribers enable row level security;
create policy "Administrators can read newsletter subscribers"
on public.newsletter_subscribers for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Administrators can remove newsletter subscribers"
on public.newsletter_subscribers for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Visitors can subscribe with consent"
on public.newsletter_subscribers for insert to anon, authenticated
with check (consent = true);