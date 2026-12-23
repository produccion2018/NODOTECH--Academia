-- Pruebas de la migración 010: biblioteca de materiales.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
create or replace function pg_temp.intento(_sql text) returns text language plpgsql as $$
begin execute _sql; return 'ok'; exception when others then return 'rechazada: ' || sqlerrm; end $$;
create temp table ids (k text primary key, v uuid);
grant all on ids to authenticated, anonymous;
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';

select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
insert into ids select 'doc', public.upload_file('academic-resources', 'guia.docx',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', encode('hola', 'base64'));
insert into ids select 'pdf', public.upload_file('academic-resources', 'abierto.pdf', 'application/pdf', encode('pdf', 'base64'));
select case when (select count(*) from ids) = 2 then 'OK L1 el propietario sube un Word como material' else 'FALLA L1' end;
select case when (select count(*) from public.list_library() where id in (select v from ids)) = 2
  then 'OK L2 el propietario ve la biblioteca' else 'FALLA L2' end;
select 'edición: ' || pg_temp.intento(format('select public.update_library_file(%L, %L, %L, true)',
  (select v from ids where k = 'doc'), 'Guía de estudio.docx', 'Guías'));
select case when (select folder || private::text from public.list_library() where id = (select v from ids where k = 'doc')) = 'Guíastrue'
  then 'OK L3 renombra, cambia de carpeta y marca solo estudiantes' else 'FALLA L3' end;
reset role;
select case when exists (select 1 from public.admin_audit_log where action = 'editar archivo de biblioteca'
  and target = (select v::text from ids where k = 'doc')) then 'OK L4 el cambio queda en la auditoría' else 'FALLA L4' end;

select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when pg_temp.intento('select public.upload_file(''residence-documents'', ''x.docx'', ''application/vnd.openxmlformats-officedocument.wordprocessingml.document'', ''aG9sYQ=='')') like 'rechazada%'
  then 'OK L5 un estudiante no sube Word como soporte' else 'FALLA L5' end;
select case when pg_temp.intento('select public.list_library()') like 'rechazada%' then 'OK L6 un estudiante no ve la biblioteca' else 'FALLA L6' end;
select case when pg_temp.intento(format('select public.update_library_file(%L, ''x'', ''x'', false)', (select v from ids where k = 'doc'))) like 'rechazada%'
  then 'OK L7 un estudiante no edita la biblioteca' else 'FALLA L7' end;
select case when (select count(*) from public.read_file((select v from ids where k = 'doc'))) = 0
  then 'OK L8 sin inscripción aprobada no lee material solo para estudiantes' else 'FALLA L8' end;
reset role;

select set_config('request.jwt.claims', '{"role":"anonymous"}', false); set role anonymous;
select case when (select count(*) from public.read_file((select v from ids where k = 'doc'))) = 0
  then 'OK L9 el público no lee material solo para estudiantes' else 'FALLA L9' end;
select case when (select count(*) from public.read_file((select v from ids where k = 'pdf'))) = 1
  then 'OK L10 el material abierto sigue siendo público' else 'FALLA L10' end;
reset role;

update public.enrollments set status = 'approved' where user_id = '12121212-0000-0000-0000-000000000012';
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select count(*) from public.read_file((select v from ids where k = 'doc'))) = 1
  then 'OK L11 con inscripción aprobada lee el material solo para estudiantes' else 'FALLA L11' end;
reset role;
