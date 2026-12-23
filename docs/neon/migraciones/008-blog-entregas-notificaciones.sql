-- 008: blog administrable, entregas de actividades por clase y notificaciones configurables.
-- Idempotente. No borra datos. Reversión: ver el bloque comentado al final.

-- ─── Blog ────────────────────────────────────────────────────────────────────────────────────────
create table if not exists public.blog_categories (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'),
  name text not null check (char_length(trim(name)) between 2 and 80),
  created_at timestamptz not null default now()
);
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null check (char_length(trim(title)) between 3 and 200),
  excerpt text not null default '',
  category_slug text references public.blog_categories (slug) on update cascade on delete set null,
  content text not null default '',
  image_url text,
  image_alt text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  publish_at timestamptz not null default now(),
  author_label text not null default 'Equipo NODOTECH',
  read_minutes int not null default 5 check (read_minutes between 1 and 120),
  created_by uuid references neon_auth."user" (id) on delete set null,
  updated_by uuid references neon_auth."user" (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists blog_posts_public on public.blog_posts (status, publish_at desc);
alter table public.blog_categories enable row level security;
alter table public.blog_posts enable row level security;
grant select on public.blog_categories, public.blog_posts to anonymous, authenticated;
grant insert, update, delete on public.blog_categories, public.blog_posts to authenticated;
revoke insert, update, delete on public.blog_categories, public.blog_posts from anonymous;

drop policy if exists "blog_categories_read" on public.blog_categories;
create policy "blog_categories_read" on public.blog_categories for select to anonymous, authenticated using (true);
drop policy if exists "blog_categories_owner" on public.blog_categories;
create policy "blog_categories_owner" on public.blog_categories for all to authenticated
  using (public.is_owner_aal2()) with check (public.is_owner_aal2());

-- Público: solo lo publicado y con fecha cumplida (programación). Propietarios: todo.
drop policy if exists "blog_posts_public" on public.blog_posts;
create policy "blog_posts_public" on public.blog_posts for select to anonymous, authenticated
  using ((status = 'published' and publish_at <= now()) or public.is_owner_aal2());
drop policy if exists "blog_posts_owner_insert" on public.blog_posts;
create policy "blog_posts_owner_insert" on public.blog_posts for insert to authenticated with check (public.is_owner_aal2());
drop policy if exists "blog_posts_owner_update" on public.blog_posts;
create policy "blog_posts_owner_update" on public.blog_posts for update to authenticated
  using (public.is_owner_aal2()) with check (public.is_owner_aal2());
-- Control: un artículo publicado no se borra; primero se archiva.
drop policy if exists "blog_posts_owner_delete" on public.blog_posts;
create policy "blog_posts_owner_delete" on public.blog_posts for delete to authenticated
  using (public.is_owner_aal2() and status <> 'published');

create or replace function public.blog_posts_audit()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' then
    insert into public.admin_audit_log (actor_id, action, target, detail)
      values (public.request_uid(), 'blog.eliminar', old.slug, jsonb_build_object('titulo', old.title));
    return old;
  end if;
  new.updated_at := now();
  new.updated_by := public.request_uid();
  if tg_op = 'INSERT' then new.created_by := public.request_uid(); end if;
  if public.request_uid() is not null then
    insert into public.admin_audit_log (actor_id, action, target, detail)
      values (public.request_uid(), 'blog.' || lower(tg_op), new.slug, jsonb_build_object('estado', new.status));
  end if;
  return new;
end;
$$;
drop trigger if exists blog_posts_audit on public.blog_posts;
create trigger blog_posts_audit before insert or update or delete on public.blog_posts
  for each row execute function public.blog_posts_audit();

-- Artículos que ya estaban en el sitio (Equipo NODOTECH): pasan a la base para poder editarlos.
insert into public.blog_categories (slug, name) values
  ('inteligencia-artificial', 'Inteligencia artificial'),
  ('desarrollo-profesional', 'Desarrollo profesional'),
  ('seguridad-digital', 'Seguridad digital'),
  ('comunidad', 'Comunidad')
on conflict (slug) do nothing;
insert into public.blog_posts (slug, title, excerpt, category_slug, content, image_url, status, publish_at, read_minutes) values
  ('aprender-ia-sin-perder-criterio', 'Aprender con IA sin entregarle nuestro criterio', 'La inteligencia artificial puede acompañar el estudio, pero la comprensión sigue necesitando preguntas, práctica y verificación.', 'inteligencia-artificial', 'Una herramienta de inteligencia artificial puede explicar un concepto de varias maneras, proponer ejercicios o ayudarnos a ordenar una idea. Eso la convierte en una compañera de práctica, no en una fuente que siempre tiene la razón.

Antes de aceptar una respuesta, conviene hacer tres preguntas: ¿qué evidencia la respalda?, ¿qué información pudo faltar en mi instrucción?, ¿puedo comprobarla con una fuente confiable? Este pequeño ritual transforma el uso de IA en una oportunidad para pensar mejor.

En NODOTECH promovemos un uso responsable: no compartir datos personales, revisar los resultados y reconocer cuándo necesitamos la mirada de otra persona. La tecnología aporta velocidad; el criterio aporta dirección.', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85', 'published', '2026-12-10T12:00:00Z', 5),
  ('primer-portafolio-digital', 'Tu primer portafolio digital puede empezar con un proyecto pequeño', 'No necesitas una colección enorme: necesitas un proyecto que explique qué problema resolviste y qué aprendiste.', 'desarrollo-profesional', 'Un portafolio útil no es una vitrina de pantallas bonitas. Es una conversación sobre tu manera de resolver problemas. Una página para un emprendimiento local, un tablero con datos abiertos o un prototipo de servicio pueden ser un comienzo valioso.

Documenta el punto de partida, las decisiones que tomaste y el resultado. Si algo no funcionó, también cuéntalo: la capacidad de aprender de una prueba dice mucho más que una imagen sin contexto.

Elige un proyecto que puedas terminar. La constancia para cerrar una primera versión abre el camino para mejorarla con nuevas habilidades.', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85', 'published', '2026-12-04T12:00:00Z', 4),
  ('habitos-seguridad-digital', 'Cinco hábitos de seguridad digital para empezar hoy', 'Contraseñas únicas, verificación en dos pasos y una pausa antes de hacer clic pueden evitar muchos problemas.', 'seguridad-digital', 'La seguridad digital comienza con hábitos sencillos. Usa una contraseña diferente para cada cuenta importante y guarda tus claves en un gestor confiable en lugar de repetirlas o enviarlas por mensajes.

Activa la verificación en dos pasos, mantén tus dispositivos actualizados y haz copias de respaldo de los archivos que no puedes perder. Estas medidas reducen tanto el riesgo como el impacto de un incidente.

Ante un mensaje urgente que pide datos o dinero, detente. Comprueba al remitente por otro canal y evita abrir enlaces hasta confirmar que la solicitud es legítima.', 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85', 'published', '2026-11-26T12:00:00Z', 6),
  ('cartagena-talento-digital', 'Talento digital en Cartagena: aprender desde lo cotidiano', 'Las habilidades digitales tienen más sentido cuando responden a necesidades cercanas y proyectos de nuestra propia ciudad.', 'comunidad', 'Aprender tecnología no exige empezar por una gran empresa o por una idea lejana. Un comercio del barrio, una organización comunitaria o un proyecto familiar pueden plantear retos reales de organización, comunicación y análisis.

Esos contextos permiten practicar con propósito: crear un catálogo, ordenar una base de contactos, diseñar una campaña o proteger la información de clientes.

NODOTECH nace para acercar esas oportunidades a residentes de Cartagena con formación gratuita y proyectos que puedan crecer paso a paso.', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85', 'published', '2026-11-18T12:00:00Z', 4)
on conflict (slug) do nothing;


-- ─── Notificaciones configurables ────────────────────────────────────────────────────────────────
-- institution_settings 'notificaciones' = {"evento": false} desactiva ese aviso. El aviso queda
-- registrado igual (estado "desactivado"), para que la base siga siendo el registro oficial.
alter table public.email_outbox drop constraint if exists email_outbox_status_check;
alter table public.email_outbox add constraint email_outbox_status_check
  check (status in ('pendiente', 'enviado', 'error', 'sin_configurar', 'desactivado'));
insert into public.institution_settings (key, value) values ('notificaciones', '{}'::jsonb) on conflict (key) do nothing;

create or replace function public.queue_email(_event text, _to text, _to_admins boolean, _subject text, _body text, _related uuid)
returns void language sql volatile security definer set search_path = public as $$
  insert into public.email_outbox (event, to_address, to_admins, subject, body, related_id, status)
  values (_event, nullif(trim(_to), ''), _to_admins, _subject, _body, _related,
    case when coalesce((select (s.value ->> _event)::boolean from public.institution_settings s where s.key = 'notificaciones'), true)
         then 'pendiente' else 'desactivado' end)
$$;
revoke all on function public.queue_email(text, text, boolean, text, text, uuid) from public;
do $$ begin
  revoke all on function public.queue_email(text, text, boolean, text, text, uuid) from authenticated, anonymous;
exception when undefined_object then null; end $$;

-- ─── Entregas de actividades por clase ───────────────────────────────────────────────────────────
alter table public.stored_files drop constraint if exists stored_files_bucket_check;
alter table public.stored_files add constraint stored_files_bucket_check
  check (bucket in ('residence-documents', 'academic-resources', 'final-projects', 'signatures', 'activity-submissions'));

create table if not exists public.activity_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references neon_auth."user" (id) on delete set null,
  enrollment_id uuid references public.enrollments (id),
  item_type text not null,
  item_slug text not null,
  class_id text not null,
  activity_key text not null,
  activity_title text not null,
  answer_text text not null default '',
  link_url text,
  file_id uuid references public.stored_files (id) on delete set null,
  status text not null default 'entregada' check (status in ('entregada', 'aprobada', 'devuelta')),
  version int not null default 1,
  feedback text,
  grade numeric(2,1) check (grade is null or grade between 0 and 5),
  reviewer_id uuid references neon_auth."user" (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (enrollment_id, class_id, activity_key)
);
create index if not exists activity_submissions_item on public.activity_submissions (item_slug, status);
alter table public.activity_submissions enable row level security;
revoke insert, update, delete on public.activity_submissions from authenticated, anonymous;
revoke select on public.activity_submissions from anonymous;
grant select on public.activity_submissions to authenticated;
drop policy if exists "activity_submissions_select" on public.activity_submissions;
create policy "activity_submissions_select" on public.activity_submissions for select to authenticated
  using (user_id = public.request_uid() or public.teacher_can(item_slug));

-- El estudiante entrega solo en el programa de su inscripción aprobada. Una actividad aprobada no se
-- vuelve a entregar; una devuelta o entregada se puede reemplazar (sube la versión).
create or replace function public.submit_activity(_item_slug text, _class_id text, _activity_key text,
  _activity_title text, _answer text, _link text, _file_id uuid)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid(); _e public.enrollments%rowtype; _s public.activity_submissions%rowtype; _id uuid;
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
  select * into _s from public.activity_submissions where enrollment_id = _e.id and class_id = _class_id and activity_key = _activity_key for update;
  if found then
    if _s.status = 'aprobada' then raise exception 'Esta actividad ya fue aprobada' using errcode = '22023'; end if;
    update public.activity_submissions set answer_text = coalesce(trim(_answer), ''), link_url = nullif(trim(_link), ''),
      file_id = _file_id, status = 'entregada', version = version + 1, updated_at = now()
      where id = _s.id returning id into _id;
  else
    insert into public.activity_submissions (user_id, enrollment_id, item_type, item_slug, class_id, activity_key, activity_title, answer_text, link_url, file_id)
      values (_uid, _e.id, _e.item_type, _item_slug, left(_class_id, 200), left(_activity_key, 200), left(coalesce(_activity_title, ''), 300),
        coalesce(trim(_answer), ''), nullif(trim(_link), ''), _file_id)
      returning id into _id;
  end if;
  return _id;
end;
$$;
revoke all on function public.submit_activity(text, text, text, text, text, text, uuid) from public, anonymous;
grant execute on function public.submit_activity(text, text, text, text, text, text, uuid) to authenticated;

create or replace function public.review_activity(_id uuid, _status text, _feedback text, _grade numeric)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _s public.activity_submissions%rowtype; _e public.enrollments%rowtype;
begin
  select * into _s from public.activity_submissions where id = _id;
  if not found then raise exception 'No existe la entrega' using errcode = 'P0002'; end if;
  if not public.teacher_can(_s.item_slug) then
    raise exception 'Solo propietarios o docentes de esta área, con doble factor' using errcode = '42501';
  end if;
  if _status not in ('aprobada', 'devuelta') then raise exception 'Estado no válido' using errcode = '22023'; end if;
  if _status = 'devuelta' and char_length(coalesce(trim(_feedback), '')) < 5 then
    raise exception 'Escribe la devolución para el estudiante' using errcode = '22023';
  end if;
  if _grade is not null and (_grade < 0 or _grade > 5) then raise exception 'La nota va de 0.0 a 5.0' using errcode = '22023'; end if;
  update public.activity_submissions set status = _status, feedback = nullif(trim(_feedback), ''), grade = _grade,
    reviewer_id = public.request_uid(), reviewed_at = now(), updated_at = now() where id = _id;
  select * into _e from public.enrollments where id = _s.enrollment_id;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'actividad.' || _status, _e.reference_code, jsonb_build_object('clase', _s.class_id, 'nota', _grade));
  perform public.queue_email('actividad_estado', _e.email, false, 'Tu actividad: ' || _status,
    'Tu actividad «' || _s.activity_title || '» quedó ' || _status || '.' || coalesce(' Comentarios: ' || nullif(trim(_feedback), ''), ''), _s.id);
end;
$$;
revoke all on function public.review_activity(uuid, text, text, numeric) from public, anonymous;
grant execute on function public.review_activity(uuid, text, text, numeric) to authenticated;

-- Subida de archivos: se agrega el tipo de entrega de actividad (estudiantes con inscripción aprobada).
create or replace function public.upload_file(_bucket text, _file_name text, _mime_type text, _content_base64 text)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare
  _uid uuid := public.request_uid();
  _content bytea;
  _id uuid;
begin
  if _uid is null then raise exception 'Inicia sesión para subir archivos' using errcode = '28000'; end if;
  if _bucket in ('academic-resources', 'signatures') and not public.is_owner_aal2() then
    raise exception 'Solo los propietarios con doble factor suben este tipo de archivo' using errcode = '42501';
  end if;
  if _bucket in ('final-projects', 'activity-submissions') and not exists (
       select 1 from public.enrollments e where e.user_id = _uid and public.is_enrollment_approved(e.status)) then
    raise exception 'Solo estudiantes con inscripción aprobada entregan trabajos' using errcode = '42501';
  end if;
  _content := decode(_content_base64, 'base64');
  insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content)
    values (_bucket, _uid, _file_name, _mime_type, length(_content), _content)
    returning id into _id;
  return _id;
end;
$$;

-- Lectura: los docentes del área ven los archivos de entregas y trabajos finales de su área.
create or replace function public.read_file(_id uuid)
returns table (file_name text, mime_type text, content_base64 text)
language sql stable security definer set search_path = public as $$
  select f.file_name, f.mime_type, encode(f.content, 'base64') from public.stored_files f
  where f.id = _id
    and (f.bucket = 'academic-resources'
      or (f.owner_id is not null and f.owner_id = public.request_uid())
      or public.is_owner_aal2()
      or (f.bucket = 'activity-submissions' and exists (
            select 1 from public.activity_submissions s where s.file_id = f.id and public.teacher_can(s.item_slug)))
      or (f.bucket = 'final-projects' and exists (
            select 1 from public.final_projects p where p.file_id = f.id and public.teacher_can(p.item_slug)))
      or (f.bucket = 'signatures' and exists (
            select 1 from public.certificates c where c.user_id = public.request_uid() and c.status = 'emitido'
              and c.signers @> jsonb_build_array(jsonb_build_object('signature_file_id', f.id::text)))))
$$;

-- Reversión (manual, solo si los propietarios lo autorizan; borra datos de blog y entregas):
-- drop function public.submit_activity(text, text, text, text, text, text, uuid);
-- drop function public.review_activity(uuid, text, text, numeric);
-- drop table public.activity_submissions; drop table public.blog_posts; drop table public.blog_categories;
