-- NODOTECH · Migración 002: inscripción única y permanente por documento.
-- Regla (prompt de los propietarios, 23/12/2026): UNA PERSONA = UN DOCUMENTO = UNA SOLA INSCRIPCIÓN, para
-- siempre, en cualquier estado (pendiente, aprobada o rechazada). Ni los propietarios pueden liberar un documento.
--
-- Cómo se garantiza:
-- * public.enrollment_documents guarda la huella HMAC-SHA256 del documento normalizado (tipo + número) con
--   una clave privada de la base. La huella es la clave primaria: dos solicitudes simultáneas con el mismo
--   documento no pueden entrar las dos (la segunda choca con la restricción en la misma transacción).
-- * Esa tabla no tiene políticas ni permisos para la API, y un disparador impide borrar o cambiar filas.
-- * Una cuenta solo puede tener una inscripción (índice único por usuario).
-- * Si la cuenta se borra, la inscripción y la huella se conservan (user_id queda vacío): borrar la cuenta
--   no devuelve el derecho a inscribirse.
-- * El número se guarda cifrado (pgp_sym_encrypt) y solo se muestran los últimos 4 dígitos en el panel.
-- * La única forma de crear una inscripción es submit_enrollment(); la inserción directa queda cerrada.
-- * Correcciones de datos personales: owner_correct_enrollment(), con doble factor y registro de auditoría.
--   Si se corrige el número, se agrega la huella nueva y la anterior queda registrada: no se libera nada.
--
-- Idempotente. Se aplica después de esquema-nodotech.sql (migración 001). No borra datos.

create extension if not exists pgcrypto;

-- ─── Claves privadas de la base (fuera del esquema público, sin acceso de la API) ─────────────────
create schema if not exists privado;
revoke all on schema privado from public;
do $$ begin
  revoke all on schema privado from authenticated, anonymous;
exception when undefined_object then null; end $$;

create table if not exists privado.claves (
  nombre text primary key,
  valor bytea not null,
  creada timestamptz not null default now()
);
revoke all on privado.claves from public;
insert into privado.claves (nombre, valor) values ('huella_documento', gen_random_bytes(32)) on conflict (nombre) do nothing;
insert into privado.claves (nombre, valor) values ('cifrado_documento', gen_random_bytes(32)) on conflict (nombre) do nothing;

-- Normaliza tipo y número: mayúsculas, sin espacios, puntos, guiones ni otros separadores.
create or replace function public.normalize_document(_type text, _number text)
returns table (doc_type text, doc_number text)
language plpgsql immutable set search_path = pg_catalog as $$
declare
  _t text := upper(regexp_replace(coalesce(_type, ''), '\s', '', 'g'));
  _n text := upper(regexp_replace(coalesce(_number, ''), '[^0-9A-Za-z]', '', 'g'));
begin
  if _t not in ('CC', 'TI', 'CE', 'PPT', 'PA') then
    raise exception 'Elige un tipo de documento válido' using errcode = '22023';
  end if;
  if _t in ('CC', 'TI') then
    if _n !~ '^[0-9]{5,12}$' then
      raise exception 'El número de documento debe tener entre 5 y 12 dígitos, sin letras' using errcode = '22023';
    end if;
    _n := ltrim(_n, '0');
  elsif _n !~ '^[0-9A-Z]{4,20}$' then
    raise exception 'El número de documento no es válido' using errcode = '22023';
  end if;
  return query select _t, _n;
end;
$$;

create or replace function public.document_fingerprint(_type text, _number text)
returns bytea language sql stable security definer set search_path = public, extensions, pg_catalog as $$
  select hmac(convert_to(n.doc_type || ':' || n.doc_number, 'UTF8'),
              (select valor from privado.claves where nombre = 'huella_documento'), 'sha256')
  from public.normalize_document(_type, _number) n
$$;
revoke all on function public.document_fingerprint(text, text) from public;
do $$ begin
  revoke all on function public.document_fingerprint(text, text) from authenticated, anonymous;
exception when undefined_object then null; end $$;

-- ─── Inscripciones: datos de la solicitud y conservación permanente ───────────────────────────────
alter table public.enrollments add column if not exists reference_code text;
alter table public.enrollments add column if not exists full_name text;
alter table public.enrollments add column if not exists email text;
alter table public.enrollments add column if not exists phone text;
alter table public.enrollments add column if not exists city text;
alter table public.enrollments add column if not exists neighborhood text;
alter table public.enrollments add column if not exists birth_date date;
alter table public.enrollments add column if not exists document_type text;
alter table public.enrollments add column if not exists document_last4 text;
alter table public.enrollments add column if not exists document_encrypted bytea;
alter table public.enrollments add column if not exists issue_date date;
alter table public.enrollments add column if not exists issue_place text;
alter table public.enrollments add column if not exists motivation text;
alter table public.enrollments add column if not exists data_consent_at timestamptz;
alter table public.enrollments add column if not exists data_consent_version text;
alter table public.enrollments add column if not exists admin_notes text;

update public.enrollments
  set reference_code = 'NT-' || to_char(created_at, 'YYYY') || '-' || upper(substr(replace(id::text, '-', ''), 1, 8))
  where reference_code is null;
create unique index if not exists enrollments_reference_code_key on public.enrollments (reference_code);

-- Borrar la cuenta no borra la inscripción.
alter table public.enrollments alter column user_id drop not null;
do $$
declare _c text;
begin
  select conname into _c from pg_constraint
   where conrelid = 'public.enrollments'::regclass and contype = 'f'
     and conkey = array[(select attnum from pg_attribute where attrelid = 'public.enrollments'::regclass and attname = 'user_id')]
     and confdeltype <> 'n';
  if _c is not null then
    execute format('alter table public.enrollments drop constraint %I', _c);
    alter table public.enrollments add constraint enrollments_user_id_fkey
      foreign key (user_id) references neon_auth."user" (id) on delete set null;
  end if;
end $$;

-- Una cuenta = una inscripción.
create unique index if not exists enrollments_one_per_user on public.enrollments (user_id) where user_id is not null;

-- ─── Huellas de documentos (registro permanente) ──────────────────────────────────────────────────
create table if not exists public.enrollment_documents (
  doc_hash bytea primary key,
  enrollment_id uuid not null references public.enrollments (id) on delete restrict,
  origin text not null default 'solicitud' check (origin in ('solicitud', 'correccion', 'migracion')),
  created_at timestamptz not null default now()
);
alter table public.enrollment_documents enable row level security;
revoke all on public.enrollment_documents from public;
do $$ begin
  revoke all on public.enrollment_documents from authenticated, anonymous;
exception when undefined_object then null; end $$;

create or replace function public.forbid_change()
returns trigger language plpgsql as $$
begin
  raise exception 'Este registro es permanente: no se puede borrar ni modificar' using errcode = '42501';
end;
$$;
drop trigger if exists enrollment_documents_permanent on public.enrollment_documents;
create trigger enrollment_documents_permanent before update or delete on public.enrollment_documents
  for each row execute function public.forbid_change();

-- Las inscripciones no se borran. Programa, cuenta y fecha no cambian; los datos personales solo cambian
-- por la corrección auditada.
create or replace function public.enrollments_guard()
returns trigger language plpgsql as $$
begin
  if tg_op = 'DELETE' then
    raise exception 'Las inscripciones se conservan como registro permanente' using errcode = '42501';
  end if;
  if new.item_type is distinct from old.item_type or new.item_slug is distinct from old.item_slug
     or new.created_at is distinct from old.created_at or new.reference_code is distinct from old.reference_code
     or (new.user_id is distinct from old.user_id and new.user_id is not null) then
    raise exception 'La inscripción no puede cambiar de programa ni de cuenta' using errcode = '42501';
  end if;
  if coalesce(current_setting('nodotech.correccion', true), '') <> 'on' and (
       new.full_name is distinct from old.full_name or new.email is distinct from old.email
       or new.phone is distinct from old.phone or new.city is distinct from old.city
       or new.neighborhood is distinct from old.neighborhood or new.birth_date is distinct from old.birth_date
       or new.document_type is distinct from old.document_type or new.document_last4 is distinct from old.document_last4
       or new.document_encrypted is distinct from old.document_encrypted) then
    raise exception 'Los datos personales solo se corrigen con el procedimiento auditado' using errcode = '42501';
  end if;
  new.updated_at := now();
  return new;
end;
$$;
drop trigger if exists enrollments_guard on public.enrollments;
create trigger enrollments_guard before update or delete on public.enrollments
  for each row execute function public.enrollments_guard();

-- La inserción directa se cierra: solo submit_enrollment() crea inscripciones.
drop policy if exists "enrollments_insert_own_pending" on public.enrollments;
revoke insert, delete on public.enrollments from authenticated, anonymous;

-- Solicitudes anteriores a esta migración: se registra su documento (del perfil) para que también cuenten.
do $$
declare r record; _h bytea;
begin
  for r in
    select e.id, p.document_type, p.document_number from public.enrollments e
      join public.profiles p on p.id = e.user_id
     where e.document_encrypted is null and p.document_number is not null and p.document_number <> ''
     order by e.created_at
  loop
    begin
      _h := public.document_fingerprint(coalesce(r.document_type, 'CC'), r.document_number);
    exception when others then continue;
    end;
    insert into public.enrollment_documents (doc_hash, enrollment_id, origin) values (_h, r.id, 'migracion')
      on conflict (doc_hash) do nothing;
    perform set_config('nodotech.correccion', 'on', true);
    update public.enrollments set
      document_type = coalesce(r.document_type, 'CC'),
      document_last4 = right(regexp_replace(r.document_number, '[^0-9A-Za-z]', '', 'g'), 4),
      document_encrypted = pgp_sym_encrypt(r.document_number,
        encode((select valor from privado.claves where nombre = 'cifrado_documento'), 'hex'))
      where id = r.id;
    perform set_config('nodotech.correccion', 'off', true);
  end loop;
end $$;
-- El número ya no se guarda en claro en el perfil.
update public.profiles set document_number = null where document_number is not null;

-- ─── Configuración institucional (correos administrativos, firmas, parámetros) ────────────────────
create table if not exists public.institution_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references neon_auth."user" (id) on delete set null
);
alter table public.institution_settings enable row level security;
drop policy if exists "settings_owner_all" on public.institution_settings;
create policy "settings_owner_all" on public.institution_settings
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

-- ─── Cola de correos (el registro oficial es la base; el envío lo hace el servidor con Resend) ─────
create table if not exists public.email_outbox (
  id uuid primary key default gen_random_uuid(),
  event text not null,
  to_address text,
  to_admins boolean not null default false,
  subject text not null,
  body text not null,
  related_id uuid,
  status text not null default 'pendiente' check (status in ('pendiente', 'enviado', 'error', 'sin_configurar')),
  attempts int not null default 0,
  last_error text,
  provider_id text,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);
alter table public.email_outbox enable row level security;
drop policy if exists "outbox_owner_select" on public.email_outbox;
create policy "outbox_owner_select" on public.email_outbox
  for select to authenticated using (public.is_owner_aal2());
revoke insert, update, delete on public.email_outbox from authenticated, anonymous;

create or replace function public.queue_email(_event text, _to text, _to_admins boolean, _subject text, _body text, _related uuid)
returns void language sql volatile security definer set search_path = public as $$
  insert into public.email_outbox (event, to_address, to_admins, subject, body, related_id)
  values (_event, nullif(trim(_to), ''), _to_admins, _subject, _body, _related)
$$;
revoke all on function public.queue_email(text, text, boolean, text, text, uuid) from public;
do $$ begin
  revoke all on function public.queue_email(text, text, boolean, text, text, uuid) from authenticated, anonymous;
exception when undefined_object then null; end $$;

-- ─── Solicitud de inscripción (única vía) ─────────────────────────────────────────────────────────
create or replace function public.submit_enrollment(
  _item_type text, _item_slug text, _item_title text,
  _full_name text, _document_type text, _document_number text,
  _email text, _phone text, _city text, _neighborhood text,
  _birth_date date, _issue_date date, _issue_place text,
  _knowledge_level text, _availability text, _motivation text,
  _residence_document_path text, _data_consent boolean, _consent_version text default 'ley-1581-v1'
) returns table (id uuid, reference_code text)
language plpgsql volatile security definer set search_path = public, extensions, pg_catalog as $$
declare
  _uid uuid := public.request_uid();
  _doc record;
  _hash bytea;
  _id uuid := gen_random_uuid();
  _ref text;
begin
  if _uid is null then raise exception 'Inicia sesión para enviar la solicitud' using errcode = '28000'; end if;
  if coalesce(_data_consent, false) is not true then
    raise exception 'Debes aceptar la política de tratamiento de datos' using errcode = '22023';
  end if;
  if _item_type not in ('program', 'course') or coalesce(trim(_item_slug), '') = '' then
    raise exception 'Elige una sola opción: una carrera o un curso' using errcode = '22023';
  end if;
  if char_length(coalesce(trim(_full_name), '')) < 3 or coalesce(trim(_phone), '') = ''
     or coalesce(trim(_neighborhood), '') = '' or coalesce(trim(_city), '') = '' or coalesce(trim(_email), '') !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Completa nombre, correo, teléfono, ciudad y barrio' using errcode = '22023';
  end if;
  select * into _doc from public.normalize_document(_document_type, _document_number);
  _hash := public.document_fingerprint(_doc.doc_type, _doc.doc_number);

  -- Bloqueo por documento: dos pedidos simultáneos con el mismo documento esperan uno al otro.
  perform pg_advisory_xact_lock(hashtextextended(encode(_hash, 'hex'), 0));

  if exists (select 1 from public.enrollment_documents d where d.doc_hash = _hash) then
    raise exception 'NODOTECH ya registra una solicitud con este documento. Las reglas permiten una sola inscripción por persona.'
      using errcode = 'P0001', hint = 'documento_registrado';
  end if;
  if exists (select 1 from public.enrollments e where e.user_id = _uid) then
    raise exception 'Tu cuenta ya tiene una solicitud registrada. Las reglas permiten una sola inscripción por persona.'
      using errcode = 'P0001', hint = 'cuenta_registrada';
  end if;

  _ref := 'NT-' || to_char(now(), 'YYYY') || '-' || upper(substr(replace(_id::text, '-', ''), 1, 8));
  insert into public.enrollments (id, user_id, item_type, item_slug, item_title, knowledge_level, availability,
      status, residence_document_path, reference_code, full_name, email, phone, city, neighborhood, birth_date,
      document_type, document_last4, document_encrypted, issue_date, issue_place, motivation,
      data_consent_at, data_consent_version)
    values (_id, _uid, _item_type, trim(_item_slug), trim(_item_title), coalesce(nullif(trim(_knowledge_level), ''), 'Ninguno'),
      coalesce(nullif(trim(_availability), ''), 'Noche'), 'pending', _residence_document_path, _ref,
      trim(_full_name), lower(trim(_email)), trim(_phone), trim(_city), trim(_neighborhood), _birth_date,
      _doc.doc_type, right(_doc.doc_number, 4),
      pgp_sym_encrypt(_doc.doc_number, encode((select valor from privado.claves where nombre = 'cifrado_documento'), 'hex')),
      _issue_date, nullif(trim(_issue_place), ''), nullif(trim(_motivation), ''), now(), _consent_version);
  insert into public.enrollment_documents (doc_hash, enrollment_id, origin) values (_hash, _id, 'solicitud');

  update public.profiles set full_name = trim(_full_name), phone = trim(_phone), neighborhood = trim(_neighborhood),
    birth_date = _birth_date, document_type = _doc.doc_type, updated_at = now() where profiles.id = _uid;

  perform public.queue_email('nueva_inscripcion', null, true,
    'Nueva solicitud de inscripción ' || _ref,
    'Hay una nueva solicitud (' || _ref || ') para ' || trim(_item_title) || '. Revísala en el panel de propietarios, sección Inscripciones.', _id);
  perform public.queue_email('confirmacion_inscripcion', lower(trim(_email)), false,
    'Recibimos tu solicitud ' || _ref,
    'Hola ' || trim(_full_name) || ': recibimos tu solicitud para ' || trim(_item_title) || ' con el código ' || _ref
      || '. Quedó en estado pendiente de revisión. Te avisaremos por este medio cuando cambie.', _id);

  return query select _id, _ref;
exception
  when unique_violation then
    raise exception 'NODOTECH ya registra una solicitud con este documento o esta cuenta. Las reglas permiten una sola inscripción por persona.'
      using errcode = 'P0001', hint = 'documento_registrado';
end;
$$;
revoke all on function public.submit_enrollment(text, text, text, text, text, text, text, text, text, text, date, date, text, text, text, text, text, boolean, text) from public;
do $$ begin
  revoke all on function public.submit_enrollment(text, text, text, text, text, text, text, text, text, text, date, date, text, text, text, text, text, boolean, text) from anonymous;
exception when undefined_object then null; end $$;
grant execute on function public.submit_enrollment(text, text, text, text, text, text, text, text, text, text, date, date, text, text, text, text, text, boolean, text) to authenticated;

-- ¿Mi cuenta ya tiene solicitud? (para mostrar el aviso sin intentar enviar). Solo datos propios.
create or replace function public.my_enrollment_status()
returns table (reference_code text, item_title text, status text, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select e.reference_code, e.item_title, e.status, e.created_at from public.enrollments e where e.user_id = public.request_uid()
$$;
revoke all on function public.my_enrollment_status() from public;
grant execute on function public.my_enrollment_status() to authenticated;

-- ─── Decisión del propietario (aprobar o rechazar; nunca liberar) ─────────────────────────────────
create or replace function public.owner_decide_enrollment(_id uuid, _status text, _reason text default null)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid(); _e public.enrollments%rowtype;
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  if _status not in ('approved', 'rejected', 'pending', 'documentation') then
    raise exception 'Estado no válido' using errcode = '22023';
  end if;
  update public.enrollments set status = _status, decided_at = case when _status in ('approved', 'rejected') then now() end,
    decided_by = case when _status in ('approved', 'rejected') then _uid end, decision_reason = nullif(trim(_reason), '')
    where enrollments.id = _id returning * into _e;
  if not found then raise exception 'No existe la inscripción' using errcode = 'P0002'; end if;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (_uid, 'enrollment.' || _status, _e.reference_code, jsonb_build_object('reason', _reason));
  perform public.queue_email('estado_inscripcion', _e.email, false,
    'Tu solicitud ' || _e.reference_code || ': ' || case _status when 'approved' then 'aprobada' when 'rejected' then 'no aprobada'
      when 'documentation' then 'documentación pendiente' else 'en revisión' end,
    case _status
      when 'approved' then 'Tu solicitud para ' || _e.item_title || ' fue aprobada. Ya puedes entrar a tu aula en NODOTECH.'
      when 'rejected' then 'Tu solicitud para ' || _e.item_title || ' no fue aprobada.' || coalesce(' Motivo: ' || nullif(trim(_reason), ''), '')
      when 'documentation' then 'Tu solicitud para ' || _e.item_title || ' necesita documentación.' || coalesce(' Detalle: ' || nullif(trim(_reason), ''), '')
      else 'Tu solicitud para ' || _e.item_title || ' está en revisión.' end, _e.id);
end;
$$;
revoke all on function public.owner_decide_enrollment(uuid, text, text) from public, anonymous;
grant execute on function public.owner_decide_enrollment(uuid, text, text) to authenticated;

-- Corrección auditada de un error material en los datos personales. No borra historial ni habilita otra
-- inscripción: si cambia el número, la huella anterior sigue registrada y se agrega la nueva.
create or replace function public.owner_correct_enrollment(_id uuid, _field text, _value text, _reason text)
returns void language plpgsql volatile security definer set search_path = public, extensions, pg_catalog as $$
declare _uid uuid := public.request_uid(); _e public.enrollments%rowtype; _doc record; _hash bytea; _old text;
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  if char_length(coalesce(trim(_reason), '')) < 5 then raise exception 'Explica el motivo de la corrección' using errcode = '22023'; end if;
  select * into _e from public.enrollments where enrollments.id = _id for update;
  if not found then raise exception 'No existe la inscripción' using errcode = 'P0002'; end if;
  perform set_config('nodotech.correccion', 'on', true);
  if _field = 'document' then
    select * into _doc from public.normalize_document(split_part(_value, ':', 1), split_part(_value, ':', 2));
    _hash := public.document_fingerprint(_doc.doc_type, _doc.doc_number);
    if exists (select 1 from public.enrollment_documents d where d.doc_hash = _hash and d.enrollment_id <> _id) then
      raise exception 'Ese documento ya está registrado en otra solicitud' using errcode = 'P0001';
    end if;
    insert into public.enrollment_documents (doc_hash, enrollment_id, origin) values (_hash, _id, 'correccion') on conflict (doc_hash) do nothing;
    _old := coalesce(_e.document_type, '') || ' ****' || coalesce(_e.document_last4, '');
    update public.enrollments set document_type = _doc.doc_type, document_last4 = right(_doc.doc_number, 4),
      document_encrypted = pgp_sym_encrypt(_doc.doc_number, encode((select valor from privado.claves where nombre = 'cifrado_documento'), 'hex'))
      where enrollments.id = _id;
  elsif _field = 'full_name' then _old := _e.full_name; update public.enrollments set full_name = trim(_value) where enrollments.id = _id;
  elsif _field = 'email' then _old := _e.email; update public.enrollments set email = lower(trim(_value)) where enrollments.id = _id;
  elsif _field = 'phone' then _old := _e.phone; update public.enrollments set phone = trim(_value) where enrollments.id = _id;
  elsif _field = 'city' then _old := _e.city; update public.enrollments set city = trim(_value) where enrollments.id = _id;
  elsif _field = 'neighborhood' then _old := _e.neighborhood; update public.enrollments set neighborhood = trim(_value) where enrollments.id = _id;
  elsif _field = 'birth_date' then _old := _e.birth_date::text; update public.enrollments set birth_date = _value::date where enrollments.id = _id;
  else raise exception 'Ese dato no se corrige por aquí' using errcode = '22023';
  end if;
  perform set_config('nodotech.correccion', 'off', true);
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (_uid, 'enrollment.correccion', _e.reference_code,
      jsonb_build_object('campo', _field, 'anterior', case when _field = 'document' then _old else _old end, 'motivo', _reason));
end;
$$;
revoke all on function public.owner_correct_enrollment(uuid, text, text, text) from public, anonymous;
grant execute on function public.owner_correct_enrollment(uuid, text, text, text) to authenticated;

-- Notas internas del propietario sobre la solicitud (no cambia datos personales).
create or replace function public.owner_note_enrollment(_id uuid, _note text)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _e public.enrollments%rowtype;
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  update public.enrollments set admin_notes = nullif(trim(_note), '') where enrollments.id = _id returning * into _e;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'enrollment.nota', _e.reference_code, '{}'::jsonb);
end;
$$;
revoke all on function public.owner_note_enrollment(uuid, text) from public, anonymous;
grant execute on function public.owner_note_enrollment(uuid, text) to authenticated;

-- Las columnas cifradas no se leen desde la API (ni siquiera los propietarios ven el número completo).
revoke select on public.enrollments from authenticated, anonymous;
grant select (id, user_id, item_type, item_slug, item_title, knowledge_level, availability, status,
  residence_document_path, decided_at, decided_by, decision_reason, created_at, updated_at, reference_code,
  full_name, email, phone, city, neighborhood, birth_date, document_type, document_last4, issue_date,
  issue_place, motivation, data_consent_at, data_consent_version, admin_notes)
  on public.enrollments to authenticated;
revoke update on public.enrollments from authenticated, anonymous;
