-- NODOTECH · Base de datos en Neon (Postgres + Neon Auth + Data API)
-- Proyecto Neon "nodotech-academia" (plan gratis). Se puede ejecutar más de una vez: crea lo que falta
-- y reemplaza solo las funciones y políticas de este archivo. No borra datos ni contiene datos de ejemplo.
--
-- Adaptado de docs/supabase/esquema-base.sql + gestion-academica.sql:
-- * Las cuentas viven en neon_auth."user" (Neon Auth). request_uid() lee el usuario del JWT de cada pedido.
-- * Neon Auth no tiene TOTP: el doble factor de propietarios se verifica AQUÍ, en la base, con
--   owner_mfa_enroll / owner_mfa_verify (código de 6 números de Google Authenticator, Authy, etc.).
--   Las escrituras del panel exigen is_owner_aal2(): rol admin + doble factor verificado hace menos de 8 horas.
-- * La nota de las evaluaciones la calcula submit_evaluation_attempt en la base.
-- * Los permisos se validan con GRANT + RLS. Ocultar botones no da ni quita permisos.

create extension if not exists pgcrypto;

-- Usuario del pedido actual. El esquema auth de Neon no es accesible para los roles authenticated y
-- anonymous, así que las políticas leen el usuario con esta función (dueño de la base, solo lectura del JWT).
-- Primero lee las claims que la Data API fija en CADA pedido (request.jwt.claims); auth.uid() queda de
-- respaldo. Prueba real del 23/12: auth.uid() devolvía vacío en los primeros pedidos después de ingresar.
create or replace function public.request_uid()
returns uuid language sql stable security definer set search_path = pg_catalog as $$
  select coalesce(
    nullif(nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub', '')::uuid,
    auth.uid())
$$;
grant execute on function public.request_uid() to authenticated, anonymous;

-- ─── Roles ────────────────────────────────────────────────────────────────────────────────────────

do $$ begin
  create type public.app_role as enum ('admin', 'student');
exception when duplicate_object then null; end $$;

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- ─── Doble factor de propietarios (TOTP, RFC 6238) ───────────────────────────────────────────────

create table if not exists public.owner_totp (
  user_id uuid primary key references neon_auth."user" (id) on delete cascade,
  secret bytea not null,
  confirmed_at timestamptz,
  last_step bigint,
  failed_attempts int not null default 0,
  locked_until timestamptz,
  verified_until timestamptz,
  updated_at timestamptz not null default now()
);
-- Sin políticas: nadie la lee ni la escribe directamente; solo las funciones de abajo.
alter table public.owner_totp enable row level security;
revoke all on public.owner_totp from authenticated, anonymous;

create or replace function public.base32_encode(_data bytea)
returns text language plpgsql immutable as $$
declare
  _alphabet text := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  _bits text := '';
  _out text := '';
  _i int;
begin
  for _i in 0 .. length(_data) - 1 loop
    _bits := _bits || get_byte(_data, _i)::bit(8)::text;
  end loop;
  while length(_bits) % 5 <> 0 loop _bits := _bits || '0'; end loop;
  for _i in 0 .. length(_bits) / 5 - 1 loop
    _out := _out || substr(_alphabet, ('0'::bit(3) || substr(_bits, _i * 5 + 1, 5)::bit(5))::bit(8)::int + 1, 1);
  end loop;
  return _out;
end;
$$;

create or replace function public.totp_code(_secret bytea, _step bigint)
returns text language plpgsql immutable set search_path = public, extensions as $$
declare
  _mac bytea := hmac(int8send(_step), _secret, 'sha1');
  _offset int := get_byte(_mac, 19) & 15;
  _bin bigint;
begin
  _bin := ((get_byte(_mac, _offset) & 127)::bigint << 24)
        | (get_byte(_mac, _offset + 1)::bigint << 16)
        | (get_byte(_mac, _offset + 2)::bigint << 8)
        | get_byte(_mac, _offset + 3)::bigint;
  return lpad((_bin % 1000000)::text, 6, '0');
end;
$$;
revoke all on function public.totp_code(bytea, bigint) from public, authenticated, anonymous;

-- Propietario con doble factor verificado (vale 8 horas o hasta cerrar sesión).
create or replace function public.is_owner_aal2()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce(public.has_role(public.request_uid(), 'admin'), false)
     and exists (select 1 from public.owner_totp t
                 where t.user_id = public.request_uid() and t.confirmed_at is not null and t.verified_until > now())
$$;

create or replace function public.owner_mfa_status()
returns table (is_owner boolean, enrolled boolean, verified boolean)
language sql stable security definer set search_path = public as $$
  select public.has_role(public.request_uid(), 'admin'),
         exists (select 1 from public.owner_totp t where t.user_id = public.request_uid() and t.confirmed_at is not null),
         public.is_owner_aal2()
$$;

-- Genera la clave para la aplicación de autenticación. Solo propietarios y solo antes de confirmarla.
create or replace function public.owner_mfa_enroll()
returns table (secret text, otpauth_uri text)
language plpgsql volatile security definer set search_path = public, extensions as $$
declare
  _uid uuid := public.request_uid();
  _secret bytea := gen_random_bytes(20);
  _email text;
begin
  if _uid is null or not public.has_role(_uid, 'admin') then
    raise exception 'Solo las cuentas de propietarios usan este doble factor' using errcode = '42501';
  end if;
  if exists (select 1 from public.owner_totp t where t.user_id = _uid and t.confirmed_at is not null) then
    raise exception 'El doble factor ya está configurado en esta cuenta' using errcode = '42501';
  end if;
  insert into public.owner_totp (user_id, secret) values (_uid, _secret)
    on conflict (user_id) do update set secret = excluded.secret, failed_attempts = 0, locked_until = null, updated_at = now();
  select u.email into _email from neon_auth."user" u where u.id = _uid;
  return query select public.base32_encode(_secret),
    'otpauth://totp/NODOTECH:' || replace(coalesce(_email, 'propietario'), '@', '%40')
      || '?secret=' || public.base32_encode(_secret) || '&issuer=NODOTECH&digits=6&period=30';
end;
$$;

-- Comprueba el código (acepta ±30 s, no deja reutilizar un código y bloquea 10 min tras 5 errores).
create or replace function public.owner_mfa_verify(_code text)
returns boolean language plpgsql volatile security definer set search_path = public as $$
declare
  _uid uuid := public.request_uid();
  _row public.owner_totp%rowtype;
  _now_step bigint := floor(extract(epoch from now()) / 30)::bigint;
  _step bigint;
begin
  if _uid is null or not public.has_role(_uid, 'admin') then
    raise exception 'Solo las cuentas de propietarios usan este doble factor' using errcode = '42501';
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

create or replace function public.owner_mfa_signout()
returns void language sql volatile security definer set search_path = public as $$
  update public.owner_totp set verified_until = null, updated_at = now() where user_id = public.request_uid()
$$;

revoke all on function public.owner_mfa_enroll() from public, anonymous;
revoke all on function public.owner_mfa_verify(text) from public, anonymous;
revoke all on function public.owner_mfa_signout() from public, anonymous;
revoke all on function public.owner_mfa_status() from public, anonymous;
grant execute on function public.owner_mfa_enroll(), public.owner_mfa_verify(text),
  public.owner_mfa_signout(), public.owner_mfa_status() to authenticated;

-- Políticas de user_roles (después de is_owner_aal2, que las usa).
drop policy if exists "roles_select_own_or_admin" on public.user_roles;
create policy "roles_select_own_or_admin" on public.user_roles
  for select to authenticated
  using (user_id = public.request_uid() or public.has_role(public.request_uid(), 'admin'));

drop policy if exists "roles_admin_manage" on public.user_roles;
create policy "roles_admin_manage" on public.user_roles
  for all to authenticated
  using (public.is_owner_aal2())
  with check (public.is_owner_aal2());

-- ─── Perfiles ─────────────────────────────────────────────────────────────────────────────────────

create table if not exists public.profiles (
  id uuid primary key references neon_auth."user" (id) on delete cascade,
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
  for select to authenticated using (id = public.request_uid() or public.is_owner_aal2());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (id = public.request_uid());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = public.request_uid()) with check (id = public.request_uid());

-- Neon Auth no permite disparadores en sus tablas: el sitio llama a esta función al entrar o registrarse.
-- Crea el perfil y el rol de estudiante si faltan. Nunca asigna el rol de propietario.
create or replace function public.ensure_my_account(_full_name text default null)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid();
begin
  if _uid is null then raise exception 'Inicia sesión' using errcode = '28000'; end if;
  insert into public.profiles (id, full_name)
    select _uid, coalesce(nullif(trim(_full_name), ''), u.name, '') from neon_auth."user" u where u.id = _uid
    on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (_uid, 'student') on conflict (user_id, role) do nothing;
end;
$$;
revoke all on function public.ensure_my_account(text) from public, anonymous;
grant execute on function public.ensure_my_account(text) to authenticated;

-- ─── Inscripciones ────────────────────────────────────────────────────────────────────────────────

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null,
  item_title text not null,
  knowledge_level text not null,
  availability text not null,
  status text not null default 'pending',
  residence_document_path text,
  decided_at timestamptz,
  decided_by uuid references neon_auth."user" (id),
  decision_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.enrollments enable row level security;

drop policy if exists "enrollments_select_own" on public.enrollments;
create policy "enrollments_select_own" on public.enrollments
  for select to authenticated using (user_id = public.request_uid() or public.is_owner_aal2());

drop policy if exists "enrollments_insert_own_pending" on public.enrollments;
create policy "enrollments_insert_own_pending" on public.enrollments
  for insert to authenticated
  with check (user_id = public.request_uid() and status = 'pending' and decided_at is null and decided_by is null);

-- Solo un propietario con doble factor decide (aprueba o rechaza).
drop policy if exists "owner_update_enrollments" on public.enrollments;
create policy "owner_update_enrollments" on public.enrollments
  for update to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

-- ─── Progreso de clases ───────────────────────────────────────────────────────────────────────────

create table if not exists public.lesson_progress (
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  course_slug text not null,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_id)
);
alter table public.lesson_progress enable row level security;

drop policy if exists "progress_own" on public.lesson_progress;
create policy "progress_own" on public.lesson_progress
  for all to authenticated using (user_id = public.request_uid()) with check (user_id = public.request_uid());

drop policy if exists "owner_select_progress" on public.lesson_progress;
create policy "owner_select_progress" on public.lesson_progress
  for select to authenticated using (public.is_owner_aal2());

-- ─── Certificados ─────────────────────────────────────────────────────────────────────────────────

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  course_slug text not null,
  course_title text not null,
  verification_code text not null unique default upper(encode(gen_random_bytes(6), 'hex')),
  issued_at timestamptz not null default now()
);
alter table public.certificates enable row level security;

drop policy if exists "certificates_select_own_or_admin" on public.certificates;
create policy "certificates_select_own_or_admin" on public.certificates
  for select to authenticated using (user_id = public.request_uid() or public.has_role(public.request_uid(), 'admin'));

drop policy if exists "certificates_admin_write" on public.certificates;
create policy "certificates_admin_write" on public.certificates
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

create or replace function public.verify_certificate(_code text)
returns table (course_title text, issued_at timestamptz)
language sql stable security definer set search_path = public as $$
  select c.course_title, c.issued_at from public.certificates c where c.verification_code = upper(_code)
$$;
grant execute on function public.verify_certificate(text) to anonymous, authenticated;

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
grant insert on public.contact_messages to anonymous;

drop policy if exists "contact_insert_public" on public.contact_messages;
create policy "contact_insert_public" on public.contact_messages
  for insert to anonymous, authenticated with check (status = 'nuevo');

drop policy if exists "contact_admin" on public.contact_messages;
create policy "contact_admin" on public.contact_messages
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (char_length(email) between 3 and 320),
  consent boolean not null,
  source text not null default 'sitio',
  created_at timestamptz not null default now()
);
alter table public.newsletter_subscribers enable row level security;
grant insert on public.newsletter_subscribers to anonymous;

drop policy if exists "newsletter_insert_public" on public.newsletter_subscribers;
create policy "newsletter_insert_public" on public.newsletter_subscribers
  for insert to anonymous, authenticated with check (consent = true);

drop policy if exists "newsletter_admin" on public.newsletter_subscribers;
create policy "newsletter_admin" on public.newsletter_subscribers
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

-- ─── Contenido académico editado desde el panel ───────────────────────────────────────────────────

create or replace function public.is_enrollment_approved(_status text)
returns boolean language sql immutable as $$
  select lower(coalesce(_status, '')) in ('approved', 'aprobada', 'aprobado', 'active', 'activa')
$$;

create table if not exists public.academic_content (
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null check (item_slug ~ '^[a-z0-9-]+$'),
  published boolean,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references neon_auth."user" (id),
  primary key (item_type, item_slug)
);
alter table public.academic_content enable row level security;
grant select on public.academic_content to anonymous;

-- Lo publicado lo ve cualquiera (sitio público y aula); lo no publicado, solo propietarios.
drop policy if exists "academic_content_select" on public.academic_content;
create policy "academic_content_select" on public.academic_content
  for select to anonymous, authenticated
  using (coalesce(published, true) or public.has_role(public.request_uid(), 'admin'));

drop policy if exists "academic_content_write" on public.academic_content;
create policy "academic_content_write" on public.academic_content
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

-- ─── Auditoría ────────────────────────────────────────────────────────────────────────────────────

create table if not exists public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid not null references neon_auth."user" (id),
  action text not null,
  target text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.admin_audit_log enable row level security;

drop policy if exists "audit_select_admin" on public.admin_audit_log;
create policy "audit_select_admin" on public.admin_audit_log
  for select to authenticated using (public.is_owner_aal2());

drop policy if exists "audit_insert_admin" on public.admin_audit_log;
create policy "audit_insert_admin" on public.admin_audit_log
  for insert to authenticated with check (actor_id = public.request_uid() and public.is_owner_aal2());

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

drop policy if exists "evaluation_keys_owner" on public.evaluation_keys;
create policy "evaluation_keys_owner" on public.evaluation_keys
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

create table if not exists public.evaluation_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references neon_auth."user" (id) on delete cascade,
  item_slug text not null,
  class_id text not null,
  grade numeric(2, 1) not null check (grade between 0 and 5),
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.evaluation_attempts enable row level security;

drop policy if exists "attempts_own_select" on public.evaluation_attempts;
create policy "attempts_own_select" on public.evaluation_attempts
  for select to authenticated using (user_id = public.request_uid() or public.is_owner_aal2());
-- Sin política de inserción: los intentos solo entran por submit_evaluation_attempt.

create or replace function public.submit_evaluation_attempt(_item_slug text, _class_id text, _answers jsonb)
returns table (grade numeric, passed boolean, attempts_used int, attempts_allowed int)
language plpgsql security definer set search_path = public as $$
declare
  _uid uuid := public.request_uid();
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
  end loop;
  _grade := case when _max > 0 then round(_points / _max * 5, 1) else 0 end;
  insert into public.evaluation_attempts (user_id, item_slug, class_id, grade, answers)
    values (_uid, _item_slug, _class_id, _grade, coalesce(_answers, '{}'::jsonb));
  return query select _grade::numeric, _grade >= _key.passing_grade, _used + 1, _key.attempts_allowed;
end;
$$;
revoke all on function public.submit_evaluation_attempt(text, text, jsonb) from public, anonymous;
grant execute on function public.submit_evaluation_attempt(text, text, jsonb) to authenticated;

-- Las funciones nuevas no quedan abiertas a anonymous por defecto.
revoke execute on function public.has_role(uuid, public.app_role), public.is_owner_aal2(),
  public.base32_encode(bytea) from anonymous;
grant execute on function public.has_role(uuid, public.app_role), public.is_owner_aal2() to authenticated, anonymous;

-- ─── Archivos (soportes de residencia y PDF/imágenes de clases) ──────────────────────────────────
-- Neon no tiene un almacenamiento con permisos por usuario como Supabase Storage, así que los archivos
-- pequeños (hasta 4 MB) se guardan en la base y solo se leen o escriben con estas funciones.

create table if not exists public.stored_files (
  id uuid primary key default gen_random_uuid(),
  bucket text not null check (bucket in ('residence-documents', 'academic-resources')),
  owner_id uuid not null references neon_auth."user" (id) on delete cascade,
  file_name text not null check (char_length(file_name) between 1 and 200),
  mime_type text not null check (mime_type in ('application/pdf', 'image/jpeg', 'image/png', 'image/webp')),
  size_bytes int not null check (size_bytes between 1 and 4194304),
  content bytea not null,
  created_at timestamptz not null default now()
);
alter table public.stored_files enable row level security;
revoke all on public.stored_files from authenticated, anonymous;

-- Soporte de residencia: lo sube el propio estudiante. Recursos de clase: solo propietarios con doble factor.
create or replace function public.upload_file(_bucket text, _file_name text, _mime_type text, _content_base64 text)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare
  _uid uuid := public.request_uid();
  _content bytea;
  _id uuid;
begin
  if _uid is null then raise exception 'Inicia sesión para subir archivos' using errcode = '28000'; end if;
  if _bucket = 'academic-resources' and not public.is_owner_aal2() then
    raise exception 'Solo los propietarios con doble factor suben material de clase' using errcode = '42501';
  end if;
  _content := decode(_content_base64, 'base64');
  insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content)
    values (_bucket, _uid, _file_name, _mime_type, length(_content), _content)
    returning id into _id;
  return _id;
end;
$$;

-- El material de clase lo lee cualquiera; el soporte de residencia, su dueño o un propietario con doble factor.
create or replace function public.read_file(_id uuid)
returns table (file_name text, mime_type text, content_base64 text)
language sql stable security definer set search_path = public as $$
  select f.file_name, f.mime_type, encode(f.content, 'base64') from public.stored_files f
  where f.id = _id
    and (f.bucket = 'academic-resources' or f.owner_id = public.request_uid() or public.is_owner_aal2())
$$;

revoke all on function public.upload_file(text, text, text, text) from public, anonymous;
grant execute on function public.upload_file(text, text, text, text) to authenticated;
revoke all on function public.read_file(uuid) from public;
grant execute on function public.read_file(uuid) to authenticated, anonymous;

-- ─── Primer propietario ───────────────────────────────────────────────────────────────────────────
-- Cuando cada propietario haya creado su cuenta en el sitio, ejecutar (con su correo real):
--   insert into public.user_roles (user_id, role)
--   select id, 'admin' from neon_auth."user" where email = 'CORREO_DEL_PROPIETARIO'
--   on conflict (user_id, role) do nothing;
-- Al entrar al panel, el sitio le pide configurar el doble factor con su aplicación de autenticación.
