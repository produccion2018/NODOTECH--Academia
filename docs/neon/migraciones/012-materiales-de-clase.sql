-- 012: diapositivas y material de cada clase, cargados desde el panel.
-- - Tabla class_materials: archivo, tipo, carrera o curso, clase, orden, estado, fecha de publicación y
--   quién lo cargó. Lo gestionan los propietarios y los docentes del área (con doble factor).
-- - Los archivos van en stored_files con el tipo 'class-materials' y NO son públicos: solo los leen
--   el personal y los estudiantes con inscripción aprobada en esa carrera o curso, y solo si el material
--   está publicado. No hay enlaces públicos permanentes.
-- - Archivos de hasta 20 MB, subidos y leídos por partes (la API no acepta pedidos tan grandes de una vez).
--   Los demás tipos de archivo siguen con su límite de 4 MB.
-- No borra datos existentes. Idempotente. Reversión: ver el bloque comentado al final.

alter table public.stored_files add column if not exists complete boolean not null default true;
alter table public.stored_files drop constraint if exists stored_files_size_bytes_check;
alter table public.stored_files add constraint stored_files_size_bytes_check check (size_bytes between 1 and 20971520);
alter table public.stored_files drop constraint if exists stored_files_bucket_check;
alter table public.stored_files add constraint stored_files_bucket_check check (bucket in (
  'residence-documents', 'academic-resources', 'final-projects', 'signatures', 'activity-submissions', 'class-materials'));
alter table public.stored_files drop constraint if exists stored_files_mime_type_check;
alter table public.stored_files add constraint stored_files_mime_type_check check (mime_type in (
  'application/pdf', 'image/jpeg', 'image/png', 'image/webp',
  'application/vnd.ms-powerpoint', 'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation'));

-- Subida en un solo pedido (tipos de antes): sigue el límite de 4 MB; el material de clase va por partes.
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
  if _bucket <> 'academic-resources'
     and _mime_type not in ('application/pdf', 'image/jpeg', 'image/png', 'image/webp') then
    raise exception 'Solo se aceptan PDF, JPG, PNG o WEBP' using errcode = '22023';
  end if;
  if _bucket not in ('residence-documents', 'academic-resources', 'final-projects', 'signatures', 'activity-submissions') then
    raise exception 'Tipo de archivo no válido' using errcode = '22023';
  end if;
  _content := decode(_content_base64, 'base64');
  if length(_content) > 4194304 then raise exception 'El archivo supera 4 MB' using errcode = '22023'; end if;
  insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content)
    values (_bucket, _uid, _file_name, _mime_type, length(_content), _content)
    returning id into _id;
  return _id;
end;
$$;

create table if not exists public.class_materials (
  id uuid primary key default gen_random_uuid(),
  item_type text not null check (item_type in ('program', 'course')),
  item_slug text not null check (char_length(item_slug) between 1 and 120),
  class_id text not null check (char_length(class_id) between 1 and 200),
  kind text not null check (kind in ('diapositivas', 'presentacion', 'guia', 'complementario', 'ejercicio')),
  title text not null check (char_length(btrim(title)) between 1 and 200),
  file_id uuid not null references public.stored_files (id) on delete restrict,
  -- Copia del nombre, tipo y tamaño del archivo, para mostrarlos sin abrir el archivo.
  file_name text not null default '',
  mime_type text not null default '',
  size_bytes int not null default 0,
  position int not null default 0,
  published boolean not null default false,
  published_at timestamptz,
  uploaded_by uuid not null references neon_auth."user" (id),
  updated_by uuid references neon_auth."user" (id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists class_materials_class on public.class_materials (item_type, item_slug, class_id, position);
alter table public.class_materials enable row level security;
revoke all on public.class_materials from authenticated, anonymous;
grant select on public.class_materials to authenticated;

-- Lectura: el personal del área ve todo; el estudiante, solo lo publicado de su carrera o curso aprobado.
drop policy if exists "class_materials_select" on public.class_materials;
create policy "class_materials_select" on public.class_materials for select to authenticated using (
  public.teacher_can(item_slug)
  or (published and exists (
        select 1 from public.enrollments e
        where e.user_id = public.request_uid() and e.item_type = class_materials.item_type
          and e.item_slug = class_materials.item_slug and public.is_enrollment_approved(e.status))));

-- ¿Puede la persona actual leer este archivo? Reúne las reglas de 010 y agrega el material de clase.
create or replace function public.can_read_file(_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.stored_files f
    where f.id = _id and f.complete
      and ((f.bucket = 'academic-resources' and (not f.private
              or public.is_staff_aal2()
              or exists (select 1 from public.enrollments e
                         where e.user_id = public.request_uid() and public.is_enrollment_approved(e.status))))
        or (f.owner_id is not null and f.owner_id = public.request_uid())
        or public.is_owner_aal2()
        or (f.bucket = 'class-materials' and exists (
              select 1 from public.class_materials m
              where m.file_id = f.id and (public.teacher_can(m.item_slug)
                or (m.published and exists (
                      select 1 from public.enrollments e
                      where e.user_id = public.request_uid() and e.item_type = m.item_type
                        and e.item_slug = m.item_slug and public.is_enrollment_approved(e.status))))))
        or (f.bucket = 'activity-submissions' and exists (
              select 1 from public.activity_submissions s where s.file_id = f.id and public.teacher_can(s.item_slug)))
        or (f.bucket = 'final-projects' and exists (
              select 1 from public.final_projects p where p.file_id = f.id and public.teacher_can(p.item_slug)))
        or (f.bucket = 'signatures' and exists (
              select 1 from public.certificates c where c.user_id = public.request_uid() and c.status = 'emitido'
                and c.signers @> jsonb_build_array(jsonb_build_object('signature_file_id', f.id::text))))))
$$;

create or replace function public.read_file(_id uuid)
returns table (file_name text, mime_type text, content_base64 text)
language sql stable security definer set search_path = public as $$
  select f.file_name, f.mime_type, encode(f.content, 'base64') from public.stored_files f
  where f.id = _id and f.size_bytes <= 4194304 and public.can_read_file(f.id)
$$;

create or replace function public.read_file_info(_id uuid)
returns table (file_name text, mime_type text, size_bytes int)
language sql stable security definer set search_path = public as $$
  select f.file_name, f.mime_type, f.size_bytes from public.stored_files f
  where f.id = _id and public.can_read_file(f.id)
$$;

-- Lee una parte del archivo (desde _offset, en bytes; como máximo 3 MB por pedido).
create or replace function public.read_file_chunk(_id uuid, _offset int, _length int)
returns text language sql stable security definer set search_path = public as $$
  select encode(substring(f.content from _offset + 1 for least(greatest(_length, 1), 3145728)), 'base64')
  from public.stored_files f where f.id = _id and public.can_read_file(f.id)
$$;

-- Subida por partes, solo para material de clase (propietarios o docentes del área, con doble factor).
create or replace function public.upload_file_begin(_bucket text, _file_name text, _mime_type text, _size_bytes int,
                                                    _item_slug text)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare _id uuid;
begin
  if _bucket <> 'class-materials' then raise exception 'Tipo de archivo no válido' using errcode = '22023'; end if;
  if not public.teacher_can(_item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  if _size_bytes not between 1 and 20971520 then
    raise exception 'El archivo debe pesar como máximo 20 MB' using errcode = '22023';
  end if;
  insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content, complete)
    values (_bucket, public.request_uid(), left(btrim(_file_name), 200), _mime_type, _size_bytes, ''::bytea, false)
    returning id into _id;
  return _id;
end;
$$;

create or replace function public.upload_file_chunk(_id uuid, _offset int, _chunk_base64 text)
returns int language plpgsql volatile security definer set search_path = public as $$
declare _f record; _chunk bytea := decode(_chunk_base64, 'base64');
begin
  select * into _f from public.stored_files where id = _id for update;
  if not found or _f.owner_id is distinct from public.request_uid() or _f.complete then
    raise exception 'Subida no encontrada' using errcode = 'P0002';
  end if;
  if length(_chunk) > 3145728 then raise exception 'Parte demasiado grande' using errcode = '22023'; end if;
  -- Reintento de una parte ya recibida: no se agrega dos veces.
  if _offset + length(_chunk) <= length(_f.content) then return length(_f.content); end if;
  if _offset <> length(_f.content) then raise exception 'Parte fuera de orden' using errcode = '22023'; end if;
  if length(_f.content) + length(_chunk) > _f.size_bytes then raise exception 'El archivo es más grande de lo indicado' using errcode = '22023'; end if;
  update public.stored_files set content = content || _chunk where id = _id;
  return length(_f.content) + length(_chunk);
end;
$$;

create or replace function public.upload_file_finish(_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _f record;
begin
  select id, owner_id, size_bytes, length(content) as got, complete into _f from public.stored_files where id = _id;
  if not found or _f.owner_id is distinct from public.request_uid() then
    raise exception 'Subida no encontrada' using errcode = 'P0002';
  end if;
  if _f.got <> _f.size_bytes then raise exception 'La subida quedó incompleta' using errcode = '22023'; end if;
  update public.stored_files set complete = true where id = _id;
end;
$$;

-- Alta de un material ya subido.
create or replace function public.add_class_material(_item_type text, _item_slug text, _class_id text, _kind text,
                                                     _title text, _file_id uuid, _published boolean)
returns uuid language plpgsql volatile security definer set search_path = public as $$
declare _id uuid; _uid uuid := public.request_uid();
begin
  if not public.teacher_can(_item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  if not exists (select 1 from public.stored_files where id = _file_id and owner_id = _uid and bucket = 'class-materials' and complete)
     or exists (select 1 from public.class_materials where file_id = _file_id) then
    raise exception 'Archivo no válido' using errcode = '22023';
  end if;
  insert into public.class_materials (item_type, item_slug, class_id, kind, title, file_id, file_name, mime_type,
                                      size_bytes, position, published, published_at, uploaded_by)
    values (_item_type, _item_slug, _class_id, _kind, btrim(_title), _file_id,
            (select f.file_name from public.stored_files f where f.id = _file_id),
            (select f.mime_type from public.stored_files f where f.id = _file_id),
            (select f.size_bytes from public.stored_files f where f.id = _file_id),
            coalesce((select max(position) + 1 from public.class_materials
                      where item_type = _item_type and item_slug = _item_slug and class_id = _class_id), 0),
            coalesce(_published, false), case when _published then now() end, _uid)
    returning id into _id;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (_uid, 'material.subido', _item_type || ':' || _item_slug,
            jsonb_build_object('clase', _class_id, 'tipo', _kind, 'titulo', btrim(_title), 'publicado', coalesce(_published, false)));
  return _id;
end;
$$;

-- Cambios: título, tipo, estado, orden o archivo (reemplazo). El archivo anterior se borra.
create or replace function public.update_class_material(_id uuid, _title text, _kind text, _published boolean,
                                                        _position int, _new_file_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _m record; _uid uuid := public.request_uid();
begin
  select * into _m from public.class_materials where id = _id for update;
  if not found then raise exception 'Material no encontrado' using errcode = 'P0002'; end if;
  if not public.teacher_can(_m.item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  if _new_file_id is not null and (
       not exists (select 1 from public.stored_files where id = _new_file_id and owner_id = _uid and bucket = 'class-materials' and complete)
       or exists (select 1 from public.class_materials where file_id = _new_file_id)) then
    raise exception 'Archivo no válido' using errcode = '22023';
  end if;
  update public.class_materials set
    title = coalesce(nullif(btrim(_title), ''), title),
    kind = coalesce(_kind, kind),
    published = coalesce(_published, published),
    published_at = case when coalesce(_published, published) and not published then now()
                        when not coalesce(_published, published) then null else published_at end,
    position = coalesce(_position, position),
    file_id = coalesce(_new_file_id, file_id),
    file_name = coalesce((select f.file_name from public.stored_files f where f.id = _new_file_id), file_name),
    mime_type = coalesce((select f.mime_type from public.stored_files f where f.id = _new_file_id), mime_type),
    size_bytes = coalesce((select f.size_bytes from public.stored_files f where f.id = _new_file_id), size_bytes),
    updated_by = _uid, updated_at = now()
  where id = _id;
  if _new_file_id is not null then delete from public.stored_files where id = _m.file_id; end if;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (_uid, case when _new_file_id is not null then 'material.reemplazado' else 'material.editado' end,
            _m.item_type || ':' || _m.item_slug,
            jsonb_build_object('clase', _m.class_id, 'titulo', coalesce(nullif(btrim(_title), ''), _m.title),
                               'publicado', coalesce(_published, _m.published)));
end;
$$;

-- Eliminar un material y su archivo (pedido expreso de los propietarios). Queda en la auditoría.
create or replace function public.delete_class_material(_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _m record;
begin
  select * into _m from public.class_materials where id = _id;
  if not found then raise exception 'Material no encontrado' using errcode = 'P0002'; end if;
  if not public.teacher_can(_m.item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  delete from public.class_materials where id = _id;
  delete from public.stored_files where id = _m.file_id;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'material.eliminado', _m.item_type || ':' || _m.item_slug,
            jsonb_build_object('clase', _m.class_id, 'titulo', _m.title, 'tipo', _m.kind));
end;
$$;

revoke all on function public.can_read_file(uuid) from public, anonymous;
grant execute on function public.can_read_file(uuid) to authenticated;
revoke all on function public.read_file(uuid), public.read_file_info(uuid), public.read_file_chunk(uuid, int, int) from public;
grant execute on function public.read_file(uuid), public.read_file_info(uuid), public.read_file_chunk(uuid, int, int)
  to authenticated, anonymous;
revoke all on function public.upload_file_begin(text, text, text, int, text), public.upload_file_chunk(uuid, int, text),
  public.upload_file_finish(uuid), public.add_class_material(text, text, text, text, text, uuid, boolean),
  public.update_class_material(uuid, text, text, boolean, int, uuid), public.delete_class_material(uuid)
  from public, anonymous;
grant execute on function public.upload_file_begin(text, text, text, int, text), public.upload_file_chunk(uuid, int, text),
  public.upload_file_finish(uuid), public.add_class_material(text, text, text, text, text, uuid, boolean),
  public.update_class_material(uuid, text, text, boolean, int, uuid), public.delete_class_material(uuid)
  to authenticated;

-- Reversión (manual, solo con autorización; borra los materiales cargados):
-- drop function public.delete_class_material(uuid); drop function public.update_class_material(uuid, text, text, boolean, int, uuid);
-- drop function public.add_class_material(text, text, text, text, text, uuid, boolean);
-- drop function public.upload_file_finish(uuid); drop function public.upload_file_chunk(uuid, int, text);
-- drop function public.upload_file_begin(text, text, text, int, text);
-- drop function public.read_file_chunk(uuid, int, int); drop function public.read_file_info(uuid);
-- drop table public.class_materials; volver a crear read_file desde 010; drop function public.can_read_file(uuid);
