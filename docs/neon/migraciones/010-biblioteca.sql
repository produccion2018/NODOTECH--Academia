-- 010: biblioteca de materiales del panel.
-- Agrega carpeta y "solo estudiantes" a los archivos de material de clase, acepta documentos de Office
-- (Word, Excel, PowerPoint) solo como material de clase, y da a los propietarios una lista y una edición
-- auditada. No borra ni mueve datos: los archivos existentes quedan en la carpeta "General" y públicos,
-- como estaban. Idempotente. Reversión: ver el bloque comentado al final.

alter table public.stored_files add column if not exists folder text not null default 'General';
alter table public.stored_files add column if not exists private boolean not null default false;
alter table public.stored_files drop constraint if exists stored_files_folder_check;
alter table public.stored_files add constraint stored_files_folder_check
  check (char_length(btrim(folder)) between 1 and 80);

alter table public.stored_files drop constraint if exists stored_files_mime_type_check;
alter table public.stored_files add constraint stored_files_mime_type_check check (mime_type in (
  'application/pdf', 'image/jpeg', 'image/png', 'image/webp',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation'));

-- Igual que en 008, más: los documentos de Office solo se aceptan como material de clase.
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
  _content := decode(_content_base64, 'base64');
  insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content)
    values (_bucket, _uid, _file_name, _mime_type, length(_content), _content)
    returning id into _id;
  return _id;
end;
$$;

-- Lectura: el material marcado "solo estudiantes" lo leen estudiantes con inscripción aprobada,
-- docentes y propietarios con doble factor. El resto, igual que en 008.
create or replace function public.read_file(_id uuid)
returns table (file_name text, mime_type text, content_base64 text)
language sql stable security definer set search_path = public as $$
  select f.file_name, f.mime_type, encode(f.content, 'base64') from public.stored_files f
  where f.id = _id
    and ((f.bucket = 'academic-resources' and (not f.private
            or public.is_staff_aal2()
            or exists (select 1 from public.enrollments e
                       where e.user_id = public.request_uid() and public.is_enrollment_approved(e.status))))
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

-- Lista de la biblioteca (sin el contenido): solo propietarios con doble factor.
create or replace function public.list_library()
returns table (id uuid, file_name text, mime_type text, size_bytes int, folder text, private boolean,
               created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then
    raise exception 'Solo propietarios con doble factor' using errcode = '42501';
  end if;
  return query select f.id, f.file_name, f.mime_type, f.size_bytes, f.folder, f.private, f.created_at
    from public.stored_files f where f.bucket = 'academic-resources' order by f.folder, f.created_at desc;
end;
$$;

-- Renombrar, cambiar de carpeta o de acceso. Queda en la auditoría.
create or replace function public.update_library_file(_id uuid, _file_name text, _folder text, _private boolean)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _before record;
begin
  if not public.is_owner_aal2() then
    raise exception 'Solo propietarios con doble factor' using errcode = '42501';
  end if;
  select file_name, folder, private into _before from public.stored_files
    where id = _id and bucket = 'academic-resources';
  if not found then raise exception 'Archivo no encontrado' using errcode = 'P0002'; end if;
  if char_length(btrim(coalesce(_file_name, ''))) not between 1 and 200 then
    raise exception 'El nombre debe tener entre 1 y 200 caracteres' using errcode = '22023';
  end if;
  update public.stored_files set file_name = btrim(_file_name), folder = btrim(coalesce(_folder, 'General')),
         private = coalesce(_private, false)
    where id = _id;
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (public.request_uid(), 'editar archivo de biblioteca', _id::text,
            jsonb_build_object('antes', to_jsonb(_before),
                               'despues', jsonb_build_object('file_name', btrim(_file_name),
                                 'folder', btrim(coalesce(_folder, 'General')), 'private', coalesce(_private, false))));
end;
$$;

revoke all on function public.list_library(), public.update_library_file(uuid, text, text, boolean) from public, anonymous;
grant execute on function public.list_library(), public.update_library_file(uuid, text, text, boolean) to authenticated;
revoke all on function public.upload_file(text, text, text, text) from public, anonymous;
grant execute on function public.upload_file(text, text, text, text) to authenticated;
revoke all on function public.read_file(uuid) from public;
grant execute on function public.read_file(uuid) to authenticated, anonymous;

-- Reversión (manual, solo con autorización; los archivos de Office subidos impedirían volver a la regla vieja):
-- drop function public.list_library(); drop function public.update_library_file(uuid, text, text, boolean);
-- volver a crear upload_file y read_file desde 008;
-- alter table public.stored_files drop column private; alter table public.stored_files drop column folder;
