-- NODOTECH · Migración 004: repaso con tiempo controlado por el servidor, reglas para completar una clase,
-- trabajo final, firmas y certificados de finalización con verificación pública. Idempotente. No borra datos.

-- ─── Archivos: nuevos destinos y conservación ─────────────────────────────────────────────────────
alter table public.stored_files drop constraint if exists stored_files_bucket_check;
alter table public.stored_files add constraint stored_files_bucket_check
  check (bucket in ('residence-documents', 'academic-resources', 'final-projects', 'signatures'));
-- Borrar la cuenta no borra los soportes de una solicitud (la solicitud es un registro permanente).
alter table public.stored_files alter column owner_id drop not null;
do $$
declare _c text;
begin
  select conname into _c from pg_constraint
   where conrelid = 'public.stored_files'::regclass and contype = 'f' and confdeltype = 'c';
  if _c is not null then
    execute format('alter table public.stored_files drop constraint %I', _c);
    alter table public.stored_files add constraint stored_files_owner_id_fkey
      foreign key (owner_id) references neon_auth."user" (id) on delete set null;
  end if;
end $$;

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
  if _bucket = 'final-projects' and not exists (
       select 1 from public.enrollments e where e.user_id = _uid and public.is_enrollment_approved(e.status)) then
    raise exception 'Solo estudiantes con inscripción aprobada entregan trabajo final' using errcode = '42501';
  end if;
  _content := decode(_content_base64, 'base64');
  insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content)
    values (_bucket, _uid, _file_name, _mime_type, length(_content), _content)
    returning id into _id;
  return _id;
end;
$$;

-- ─── Repaso antes de cada clase ───────────────────────────────────────────────────────────────────
-- Preguntas de la clase anterior que se responden antes de la siguiente (gate_class_id). Las respuestas
-- correctas solo viven aquí: el estudiante no las recibe hasta terminar.
create table if not exists public.review_sets (
  item_slug text not null,
  class_id text not null,
  gate_class_id text,
  mode text not null default 'sin-ia' check (mode in ('sin-ia', 'con-ia', 'practica', 'tiempo-ampliado', 'entrega-codigo', 'justificacion')),
  questions jsonb not null default '[]'::jsonb,
  question_count int not null default 3 check (question_count between 1 and 20),
  prep_seconds int not null default 300 check (prep_seconds between 0 and 3600),
  eval_seconds int not null default 120 check (eval_seconds between 30 and 7200),
  per_question_seconds int not null default 60 check (per_question_seconds between 10 and 3600),
  attempts_allowed int not null default 2 check (attempts_allowed between 1 and 10),
  integrity_note text not null default 'Responde con lo que aprendiste, sin ayuda externa. El tiempo y tus respuestas quedan registrados.',
  published boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (item_slug, class_id)
);
alter table public.review_sets enable row level security;
drop policy if exists "review_sets_owner" on public.review_sets;
create policy "review_sets_owner" on public.review_sets
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());
create index if not exists review_sets_gate on public.review_sets (item_slug, gate_class_id);

create table if not exists public.review_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references neon_auth."user" (id) on delete set null,
  item_slug text not null,
  class_id text not null,
  mode text not null,
  started_at timestamptz not null default now(),
  prep_until timestamptz not null,
  eval_started_at timestamptz,
  deadline timestamptz,
  last_answer_at timestamptz,
  finished_at timestamptz,
  question_ids jsonb not null default '[]'::jsonb,
  answers jsonb not null default '{}'::jsonb,
  score numeric(2, 1),
  pending_review boolean not null default false
);
alter table public.review_attempts enable row level security;
drop policy if exists "review_attempts_select" on public.review_attempts;
create policy "review_attempts_select" on public.review_attempts
  for select to authenticated using (user_id = public.request_uid() or public.is_owner_aal2());
revoke insert, update, delete on public.review_attempts from authenticated, anonymous;

create or replace function public.review_mode_factor(_mode text) returns numeric
language sql immutable as $$ select case when _mode = 'tiempo-ampliado' then 2 else 1 end::numeric $$;

-- Estado del repaso que corresponde antes de esta clase (sin respuestas).
create or replace function public.review_for_class(_item_slug text, _gate_class_id text)
returns table (class_id text, mode text, question_count int, prep_seconds int, eval_seconds int,
  per_question_seconds int, attempts_allowed int, attempts_used int, integrity_note text,
  open_attempt uuid, finished boolean, best_score numeric)
language sql stable security definer set search_path = public as $$
  select s.class_id, s.mode, least(s.question_count, jsonb_array_length(s.questions)),
    (s.prep_seconds * public.review_mode_factor(s.mode))::int, (s.eval_seconds * public.review_mode_factor(s.mode))::int,
    case when s.mode in ('entrega-codigo', 'justificacion') then null else (s.per_question_seconds * public.review_mode_factor(s.mode))::int end,
    s.attempts_allowed,
    (select count(*)::int from public.review_attempts a where a.user_id = public.request_uid() and a.item_slug = s.item_slug and a.class_id = s.class_id),
    s.integrity_note,
    (select a.id from public.review_attempts a where a.user_id = public.request_uid() and a.item_slug = s.item_slug
       and a.class_id = s.class_id and a.finished_at is null order by a.started_at desc limit 1),
    exists (select 1 from public.review_attempts a where a.user_id = public.request_uid() and a.item_slug = s.item_slug
       and a.class_id = s.class_id and a.finished_at is not null),
    (select max(a.score) from public.review_attempts a where a.user_id = public.request_uid() and a.item_slug = s.item_slug and a.class_id = s.class_id)
  from public.review_sets s
  where s.item_slug = _item_slug and s.gate_class_id = _gate_class_id and s.published and jsonb_array_length(s.questions) > 0
$$;

-- Empieza (o retoma) un intento: abre la preparación de hasta prep_seconds.
create or replace function public.start_review(_item_slug text, _class_id text)
returns table (attempt_id uuid, prep_until timestamptz, server_now timestamptz)
language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid(); _s public.review_sets%rowtype; _open public.review_attempts%rowtype; _used int; _id uuid;
begin
  if _uid is null then raise exception 'Inicia sesión' using errcode = '28000'; end if;
  if not exists (select 1 from public.enrollments e where e.user_id = _uid and e.item_slug = _item_slug and public.is_enrollment_approved(e.status)) then
    raise exception 'No tienes una inscripción aprobada en este programa' using errcode = '42501';
  end if;
  select * into _s from public.review_sets s where s.item_slug = _item_slug and s.class_id = _class_id and s.published;
  if not found then raise exception 'Este repaso no está habilitado' using errcode = 'P0002'; end if;
  select * into _open from public.review_attempts a where a.user_id = _uid and a.item_slug = _item_slug and a.class_id = _class_id and a.finished_at is null
    order by a.started_at desc limit 1;
  if found then return query select _open.id, _open.prep_until, now(); return; end if;
  select count(*) into _used from public.review_attempts a where a.user_id = _uid and a.item_slug = _item_slug and a.class_id = _class_id;
  if _used >= _s.attempts_allowed then raise exception 'Ya usaste los % intentos de este repaso', _s.attempts_allowed using errcode = 'P0001'; end if;
  insert into public.review_attempts (user_id, item_slug, class_id, mode, prep_until)
    values (_uid, _item_slug, _class_id, _s.mode, now() + make_interval(secs => _s.prep_seconds * public.review_mode_factor(_s.mode)))
    returning id into _id;
  return query select _id, now() + make_interval(secs => _s.prep_seconds * public.review_mode_factor(_s.mode)), now();
end;
$$;

-- Pasa a la evaluación rápida: elige preguntas al azar (varían entre intentos) y fija el límite en el servidor.
create or replace function public.begin_review(_attempt uuid)
returns table (deadline timestamptz, per_question_seconds int, server_now timestamptz, questions jsonb)
language plpgsql volatile security definer set search_path = public as $$
declare _a public.review_attempts%rowtype; _s public.review_sets%rowtype; _ids jsonb; _pq int;
begin
  select * into _a from public.review_attempts a where a.id = _attempt and a.user_id = public.request_uid() for update;
  if not found then raise exception 'Intento no encontrado' using errcode = 'P0002'; end if;
  if _a.finished_at is not null then raise exception 'Este intento ya terminó' using errcode = 'P0001'; end if;
  select * into _s from public.review_sets s where s.item_slug = _a.item_slug and s.class_id = _a.class_id;
  _pq := case when _s.mode in ('entrega-codigo', 'justificacion') then null else (_s.per_question_seconds * public.review_mode_factor(_s.mode))::int end;
  if _a.eval_started_at is null then
    select coalesce(jsonb_agg(q -> 'id'), '[]'::jsonb) into _ids
      from (select q from jsonb_array_elements(_s.questions) q order by random() limit _s.question_count) x;
    update public.review_attempts set eval_started_at = now(), last_answer_at = now(), question_ids = _ids,
      deadline = now() + make_interval(secs => _s.eval_seconds * public.review_mode_factor(_s.mode))
      where id = _attempt returning * into _a;
  end if;
  return query select _a.deadline, _pq, now(),
    (select coalesce(jsonb_agg(jsonb_build_object('id', q -> 'id', 'prompt', q -> 'prompt', 'options', q -> 'options')
        order by ord), '[]'::jsonb)
       from jsonb_array_elements(_a.question_ids) with ordinality as i(qid, ord)
       join lateral (select q from jsonb_array_elements(_s.questions) q where q -> 'id' = i.qid) z on true);
end;
$$;

-- Guarda una respuesta con la hora del servidor. Fuera del tiempo total o del minuto por pregunta, queda
-- registrada pero no suma.
create or replace function public.answer_review(_attempt uuid, _question_id text, _answer text)
returns table (on_time boolean)
language plpgsql volatile security definer set search_path = public as $$
declare _a public.review_attempts%rowtype; _s public.review_sets%rowtype; _late boolean; _pq numeric;
begin
  select * into _a from public.review_attempts a where a.id = _attempt and a.user_id = public.request_uid() for update;
  if not found or _a.eval_started_at is null then raise exception 'Intento no encontrado' using errcode = 'P0002'; end if;
  if _a.finished_at is not null then raise exception 'Este intento ya terminó' using errcode = 'P0001'; end if;
  if not (_a.question_ids @> jsonb_build_array(_question_id)) then raise exception 'Pregunta no válida' using errcode = '22023'; end if;
  if _a.answers ? _question_id then raise exception 'Esa pregunta ya fue respondida' using errcode = 'P0001'; end if;
  select * into _s from public.review_sets s where s.item_slug = _a.item_slug and s.class_id = _a.class_id;
  _pq := case when _s.mode in ('entrega-codigo', 'justificacion') then null else _s.per_question_seconds * public.review_mode_factor(_s.mode) end;
  _late := now() > _a.deadline + interval '3 seconds'
    or (_pq is not null and now() > _a.last_answer_at + make_interval(secs => _pq + 3));
  update public.review_attempts set last_answer_at = now(),
    answers = answers || jsonb_build_object(_question_id, jsonb_build_object('answer', left(coalesce(_answer, ''), 4000), 'at', now(), 'late', _late))
    where id = _attempt;
  return query select not _late;
end;
$$;

-- Cierra el intento, califica las preguntas de opción y devuelve la corrección (con la respuesta esperada).
create or replace function public.finish_review(_attempt uuid)
returns table (score numeric, pending_review boolean, results jsonb)
language plpgsql volatile security definer set search_path = public as $$
declare _a public.review_attempts%rowtype; _s public.review_sets%rowtype; _q jsonb; _ans jsonb;
  _points int := 0; _max int := 0; _open boolean := false; _res jsonb := '[]'::jsonb; _ok boolean; _score numeric(2, 1);
begin
  select * into _a from public.review_attempts a where a.id = _attempt and a.user_id = public.request_uid() for update;
  if not found then raise exception 'Intento no encontrado' using errcode = 'P0002'; end if;
  select * into _s from public.review_sets s where s.item_slug = _a.item_slug and s.class_id = _a.class_id;
  for _q in select q from jsonb_array_elements(_s.questions) q where _a.question_ids @> jsonb_build_array(q -> 'id') loop
    _ans := _a.answers -> (_q ->> 'id');
    if jsonb_typeof(_q -> 'options') = 'array' and _q ? 'answer' then
      _max := _max + 1;
      _ok := _ans is not null and not coalesce((_ans ->> 'late')::boolean, false) and _ans ->> 'answer' = _q ->> 'answer';
      if _ok then _points := _points + 1; end if;
    else
      _open := true; _ok := null;
    end if;
    _res := _res || jsonb_build_array(jsonb_build_object('id', _q -> 'id', 'prompt', _q -> 'prompt', 'options', _q -> 'options',
      'answer', _q -> 'answer', 'expected', _q -> 'expected', 'given', _ans -> 'answer', 'late', coalesce((_ans ->> 'late')::boolean, _ans is null), 'correct', _ok));
  end loop;
  _score := case when _max > 0 then round(_points::numeric / _max * 5, 1) else null end;
  if _a.finished_at is null then
    update public.review_attempts set finished_at = now(), score = _score, pending_review = _open where id = _attempt;
  end if;
  return query select _score::numeric, _open, _res;
end;
$$;

revoke all on function public.review_for_class(text, text), public.start_review(text, text), public.begin_review(uuid),
  public.answer_review(uuid, text, text), public.finish_review(uuid) from public, anonymous;
grant execute on function public.review_for_class(text, text), public.start_review(text, text), public.begin_review(uuid),
  public.answer_review(uuid, text, text), public.finish_review(uuid) to authenticated;

-- ─── Completar una clase: solo con los requisitos cumplidos (validado en la base) ─────────────────
create or replace function public.complete_class(_item_slug text, _class_id text)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid(); _k public.evaluation_keys%rowtype;
begin
  if _uid is null then raise exception 'Inicia sesión' using errcode = '28000'; end if;
  if not exists (select 1 from public.enrollments e where e.user_id = _uid and e.item_slug = _item_slug and public.is_enrollment_approved(e.status)) then
    raise exception 'No tienes una inscripción aprobada en este programa' using errcode = '42501';
  end if;
  if exists (select 1 from public.review_sets s where s.item_slug = _item_slug and s.gate_class_id = _class_id and s.published and jsonb_array_length(s.questions) > 0)
     and not exists (select 1 from public.review_attempts a join public.review_sets s on s.item_slug = a.item_slug and s.class_id = a.class_id
                      where a.user_id = _uid and a.item_slug = _item_slug and s.gate_class_id = _class_id and a.finished_at is not null) then
    raise exception 'Primero haz el repaso de la clase anterior' using errcode = 'P0001';
  end if;
  select * into _k from public.evaluation_keys k where k.item_slug = _item_slug and k.class_id = _class_id;
  if found and not exists (select 1 from public.evaluation_attempts a where a.user_id = _uid and a.item_slug = _item_slug
                             and a.class_id = _class_id and a.grade >= _k.passing_grade) then
    raise exception 'Para completar la clase debes aprobar su evaluación (nota mínima %)', _k.passing_grade using errcode = 'P0001';
  end if;
  insert into public.lesson_progress (user_id, course_slug, lesson_id) values (_uid, _item_slug, _class_id)
    on conflict do nothing;
end;
$$;
revoke all on function public.complete_class(text, text) from public, anonymous;
grant execute on function public.complete_class(text, text) to authenticated;
-- El progreso ya no se escribe directo desde el navegador.
drop policy if exists "progress_own" on public.lesson_progress;
drop policy if exists "progress_own_select" on public.lesson_progress;
create policy "progress_own_select" on public.lesson_progress for select to authenticated using (user_id = public.request_uid());
revoke insert, update, delete on public.lesson_progress from authenticated, anonymous;

-- ─── Trabajo final ────────────────────────────────────────────────────────────────────────────────
create table if not exists public.final_projects (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null references public.enrollments (id) on delete restrict,
  user_id uuid references neon_auth."user" (id) on delete set null,
  item_slug text not null,
  title text not null,
  description text,
  repository_url text,
  demo_url text,
  file_id uuid references public.stored_files (id) on delete set null,
  status text not null default 'entregado' check (status in ('entregado', 'en_revision', 'aprobado', 'devuelto')),
  feedback text,
  grade numeric(2, 1) check (grade between 0 and 5),
  reviewer_id uuid references neon_auth."user" (id) on delete set null,
  reviewed_at timestamptz,
  submitted_at timestamptz not null default now(),
  version int not null default 1
);
alter table public.final_projects enable row level security;
drop policy if exists "final_projects_select" on public.final_projects;
create policy "final_projects_select" on public.final_projects
  for select to authenticated using (user_id = public.request_uid() or public.is_owner_aal2());
revoke insert, update, delete on public.final_projects from authenticated, anonymous;

create or replace function public.submit_final_project(_title text, _description text, _repository_url text, _demo_url text, _file_id uuid)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid(); _e public.enrollments%rowtype; _prev public.final_projects%rowtype; _id uuid;
begin
  select * into _e from public.enrollments e where e.user_id = _uid and public.is_enrollment_approved(e.status);
  if not found then raise exception 'Necesitas una inscripción aprobada' using errcode = '42501'; end if;
  if char_length(coalesce(trim(_title), '')) < 3 then raise exception 'Escribe el título del trabajo' using errcode = '22023'; end if;
  if coalesce(trim(_repository_url), '') = '' and coalesce(trim(_demo_url), '') = '' and _file_id is null then
    raise exception 'Adjunta un archivo o un enlace al trabajo' using errcode = '22023';
  end if;
  if _file_id is not null and not exists (select 1 from public.stored_files f where f.id = _file_id and f.owner_id = _uid and f.bucket = 'final-projects') then
    raise exception 'Archivo no válido' using errcode = '22023';
  end if;
  select * into _prev from public.final_projects p where p.enrollment_id = _e.id order by p.version desc limit 1;
  if found and _prev.status in ('entregado', 'en_revision', 'aprobado') then
    raise exception 'Tu trabajo final ya está entregado (estado: %)', _prev.status using errcode = 'P0001';
  end if;
  insert into public.final_projects (enrollment_id, user_id, item_slug, title, description, repository_url, demo_url, file_id, version)
    values (_e.id, _uid, _e.item_slug, trim(_title), nullif(trim(_description), ''), nullif(trim(_repository_url), ''),
      nullif(trim(_demo_url), ''), _file_id, coalesce(_prev.version, 0) + 1)
    returning id into _id;
  perform public.queue_email('trabajo_final', null, true, 'Nuevo trabajo final ' || _e.reference_code,
    'Se entregó un trabajo final (' || _e.reference_code || ', ' || _e.item_title || '). Revísalo en el panel, sección Trabajos finales.', _id);
  return _id;
end;
$$;

create or replace function public.owner_review_final_project(_id uuid, _status text, _feedback text, _grade numeric)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _p public.final_projects%rowtype; _e public.enrollments%rowtype;
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  if _status not in ('en_revision', 'aprobado', 'devuelto') then raise exception 'Estado no válido' using errcode = '22023'; end if;
  if _status = 'devuelto' and char_length(coalesce(trim(_feedback), '')) < 5 then
    raise exception 'Escribe la devolución para el estudiante' using errcode = '22023';
  end if;
  update public.final_projects set status = _status, feedback = nullif(trim(_feedback), ''), grade = _grade,
    reviewer_id = public.request_uid(), reviewed_at = now() where id = _id returning * into _p;
  if not found then raise exception 'No existe el trabajo' using errcode = 'P0002'; end if;
  select * into _e from public.enrollments where id = _p.enrollment_id;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'trabajo_final.' || _status, _e.reference_code, jsonb_build_object('nota', _grade));
  perform public.queue_email('trabajo_final_estado', _e.email, false, 'Tu trabajo final: ' || replace(_status, '_', ' '),
    'Tu trabajo final de ' || _e.item_title || ' quedó ' || replace(_status, '_', ' ') || '.' || coalesce(' Comentarios: ' || nullif(trim(_feedback), ''), ''), _p.id);
end;
$$;
revoke all on function public.submit_final_project(text, text, text, text, uuid), public.owner_review_final_project(uuid, text, text, numeric) from public, anonymous;
grant execute on function public.submit_final_project(text, text, text, text, uuid), public.owner_review_final_project(uuid, text, text, numeric) to authenticated;

-- ─── Firmas y certificados ────────────────────────────────────────────────────────────────────────
-- Las firmas las cargan los propietarios con datos reales (nombre, cargo y, si existe, la imagen de la firma).
create table if not exists public.certificate_signers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  role_title text not null,
  scope text not null default 'todos',  -- 'todos' o el slug de un programa
  signature_file_id uuid references public.stored_files (id) on delete set null,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.certificate_signers enable row level security;
drop policy if exists "signers_owner" on public.certificate_signers;
create policy "signers_owner" on public.certificate_signers
  for all to authenticated using (public.is_owner_aal2()) with check (public.is_owner_aal2());

alter table public.certificates add column if not exists enrollment_id uuid references public.enrollments (id) on delete restrict;
alter table public.certificates add column if not exists holder_name text;
alter table public.certificates add column if not exists item_type text;
alter table public.certificates add column if not exists hours int;
alter table public.certificates add column if not exists duration text;
alter table public.certificates add column if not exists signers jsonb not null default '[]'::jsonb;
alter table public.certificates add column if not exists status text not null default 'emitido';
alter table public.certificates add column if not exists issued_by uuid references neon_auth."user" (id) on delete set null;
alter table public.certificates add column if not exists revoked_reason text;
alter table public.certificates alter column user_id drop not null;
do $$
declare _c text;
begin
  select conname into _c from pg_constraint
   where conrelid = 'public.certificates'::regclass and contype = 'f' and confdeltype = 'c';
  if _c is not null then
    execute format('alter table public.certificates drop constraint %I', _c);
    alter table public.certificates add constraint certificates_user_id_fkey
      foreign key (user_id) references neon_auth."user" (id) on delete set null;
  end if;
end $$;
-- Los certificados solo se emiten por owner_issue_certificate.
drop policy if exists "certificates_admin_write" on public.certificates;
revoke insert, update, delete on public.certificates from authenticated, anonymous;

create table if not exists public.certificate_requests (
  id uuid primary key default gen_random_uuid(),
  enrollment_id uuid not null unique references public.enrollments (id) on delete restrict,
  user_id uuid references neon_auth."user" (id) on delete set null,
  status text not null default 'solicitado' check (status in ('solicitado', 'emitido', 'rechazado')),
  note text,
  requested_at timestamptz not null default now(),
  decided_at timestamptz
);
alter table public.certificate_requests enable row level security;
drop policy if exists "cert_requests_select" on public.certificate_requests;
create policy "cert_requests_select" on public.certificate_requests
  for select to authenticated using (user_id = public.request_uid() or public.is_owner_aal2());
revoke insert, update, delete on public.certificate_requests from authenticated, anonymous;

create or replace function public.request_certificate()
returns void language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid(); _e public.enrollments%rowtype;
begin
  select * into _e from public.enrollments e where e.user_id = _uid and public.is_enrollment_approved(e.status);
  if not found then raise exception 'Necesitas una inscripción aprobada' using errcode = '42501'; end if;
  if not exists (select 1 from public.final_projects p where p.enrollment_id = _e.id and p.status = 'aprobado') then
    raise exception 'El certificado se solicita cuando tu trabajo final está aprobado' using errcode = 'P0001';
  end if;
  insert into public.certificate_requests (enrollment_id, user_id) values (_e.id, _uid)
    on conflict (enrollment_id) do update set status = 'solicitado', requested_at = now()
      where public.certificate_requests.status = 'rechazado';
  perform public.queue_email('certificado_solicitud', null, true, 'Solicitud de certificado ' || _e.reference_code,
    'Hay una solicitud de certificado (' || _e.reference_code || ', ' || _e.item_title || '). Revísala en el panel, sección Certificados.', _e.id);
end;
$$;

-- Emite el certificado: exige inscripción aprobada, trabajo final aprobado y al menos una firma activa.
create or replace function public.owner_issue_certificate(_enrollment_id uuid, _hours int, _duration text)
returns text language plpgsql volatile security definer set search_path = public as $$
declare _e public.enrollments%rowtype; _code text; _signers jsonb;
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  select * into _e from public.enrollments where id = _enrollment_id;
  if not found or not public.is_enrollment_approved(_e.status) then raise exception 'La inscripción no está aprobada' using errcode = 'P0001'; end if;
  if not exists (select 1 from public.final_projects p where p.enrollment_id = _e.id and p.status = 'aprobado') then
    raise exception 'Falta el trabajo final aprobado' using errcode = 'P0001';
  end if;
  if exists (select 1 from public.certificates c where c.enrollment_id = _e.id and c.status = 'emitido') then
    raise exception 'Esta inscripción ya tiene certificado' using errcode = 'P0001';
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('full_name', s.full_name, 'role_title', s.role_title,
      'signature_file_id', s.signature_file_id::text) order by s.sort_order, s.created_at), '[]'::jsonb)
    into _signers from public.certificate_signers s where s.active and (s.scope = 'todos' or s.scope = _e.item_slug);
  if jsonb_array_length(_signers) = 0 then
    raise exception 'Carga al menos una firma activa en Certificados > Firmas' using errcode = 'P0001';
  end if;
  _code := 'NT-' || upper(encode(gen_random_bytes(5), 'hex'));
  insert into public.certificates (user_id, course_slug, course_title, verification_code, enrollment_id, holder_name,
      item_type, hours, duration, signers, issued_by)
    values (_e.user_id, _e.item_slug, _e.item_title, _code, _e.id, _e.full_name, _e.item_type, _hours, nullif(trim(_duration), ''),
      _signers, public.request_uid());
  update public.certificate_requests set status = 'emitido', decided_at = now() where enrollment_id = _e.id;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'certificado.emitido', _e.reference_code, jsonb_build_object('codigo', _code));
  perform public.queue_email('certificado', _e.email, false, 'Tu certificado de finalización está listo',
    'Tu certificado de finalización de ' || _e.item_title || ' fue emitido con el código ' || _code
      || '. Puedes descargarlo en Mi aula y cualquiera puede verificarlo en la página Verificar de NODOTECH.', _e.id);
  return _code;
end;
$$;

create or replace function public.owner_revoke_certificate(_code text, _reason text)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  if char_length(coalesce(trim(_reason), '')) < 5 then raise exception 'Explica el motivo' using errcode = '22023'; end if;
  update public.certificates set status = 'anulado', revoked_reason = trim(_reason) where verification_code = upper(_code);
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'certificado.anulado', upper(_code), jsonb_build_object('motivo', _reason));
end;
$$;

revoke all on function public.request_certificate(), public.owner_issue_certificate(uuid, int, text), public.owner_revoke_certificate(text, text) from public, anonymous;
grant execute on function public.request_certificate(), public.owner_issue_certificate(uuid, int, text), public.owner_revoke_certificate(text, text) to authenticated;

-- Verificación pública: datos del certificado, sin documento ni contacto.
drop function if exists public.verify_certificate(text);
create function public.verify_certificate(_code text)
returns table (course_title text, issued_at timestamptz, holder_name text, item_type text, hours int, duration text,
  status text, signers jsonb)
language sql stable security definer set search_path = public as $$
  select c.course_title, c.issued_at, c.holder_name, c.item_type, c.hours, c.duration, c.status,
    (select coalesce(jsonb_agg(jsonb_build_object('full_name', s ->> 'full_name', 'role_title', s ->> 'role_title')), '[]'::jsonb)
       from jsonb_array_elements(c.signers) s)
  from public.certificates c where c.verification_code = upper(trim(_code))
$$;
grant execute on function public.verify_certificate(text) to anonymous, authenticated;

-- ─── Indicadores del panel (solo propietarios con doble factor) ───────────────────────────────────
create or replace function public.owner_dashboard()
returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  return jsonb_build_object(
    'inscripciones', (select count(*) from public.enrollments),
    'pendientes', (select count(*) from public.enrollments where status in ('pending', 'documentation')),
    'aprobadas', (select count(*) from public.enrollments where public.is_enrollment_approved(status)),
    'rechazadas', (select count(*) from public.enrollments where status = 'rejected'),
    'estudiantes_activos', (select count(distinct user_id) from public.lesson_progress where completed_at > now() - interval '30 days'),
    'clases_completadas', (select count(*) from public.lesson_progress),
    'evaluaciones_rendidas', (select count(*) from public.evaluation_attempts),
    'repasos_rendidos', (select count(*) from public.review_attempts where finished_at is not null),
    'trabajos_pendientes', (select count(*) from public.final_projects where status in ('entregado', 'en_revision')),
    'certificados_solicitados', (select count(*) from public.certificate_requests where status = 'solicitado'),
    'certificados_emitidos', (select count(*) from public.certificates where status = 'emitido'),
    'correos_pendientes', (select count(*) from public.email_outbox where status <> 'enviado'),
    'por_programa', (select coalesce(jsonb_agg(x), '[]'::jsonb) from (
        select item_title as titulo, item_type as tipo, count(*) as total,
          count(*) filter (where public.is_enrollment_approved(status)) as aprobadas
        from public.enrollments group by item_title, item_type order by count(*) desc) x));
end;
$$;
revoke all on function public.owner_dashboard() from public, anonymous;
grant execute on function public.owner_dashboard() to authenticated;

-- Material de clase: cualquiera. Firmas: propietarios y quien tenga un certificado emitido (para su PDF).
-- Soportes y trabajos finales: su dueño o un propietario con doble factor.
create or replace function public.read_file(_id uuid)
returns table (file_name text, mime_type text, content_base64 text)
language sql stable security definer set search_path = public as $$
  select f.file_name, f.mime_type, encode(f.content, 'base64') from public.stored_files f
  where f.id = _id
    and (f.bucket = 'academic-resources'
      or (f.owner_id is not null and f.owner_id = public.request_uid())
      or public.is_owner_aal2()
      or (f.bucket = 'signatures' and exists (
            select 1 from public.certificates c where c.user_id = public.request_uid() and c.status = 'emitido'
              and c.signers @> jsonb_build_array(jsonb_build_object('signature_file_id', f.id::text)))))
$$;

