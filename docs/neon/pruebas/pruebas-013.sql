-- Pruebas de la migración 013: material generado compartido, borradores y versiones, fechas de entregas.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
create or replace function pg_temp.intento(_sql text) returns text language plpgsql as $$
begin execute _sql; return 'ok'; exception when others then return 'rechazada: ' || sqlerrm; end $$;
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';

-- Carga automática (como la hace el cargador, con el usuario dueño de la base): un archivo, dos carreras.
insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content, sha256)
  values ('class-materials', null, 'clase-1.pdf', 'application/pdf', 5, '%PDF-', 'sha-prueba-013');
insert into public.class_materials (item_type, item_slug, class_id, kind, title, file_id, file_name, mime_type, size_bytes,
                                    published, published_at, source, scope)
select t, s, 'clase-1', 'diapositivas', 'Diapositivas', f.id, f.file_name, f.mime_type, f.size_bytes, true, now(), 'generado', 'clase'
from public.stored_files f, (values ('course', 'curso-abierto-009'), ('program', 'carrera-013')) v(t, s)
where f.sha256 = 'sha-prueba-013';
select case when (select count(*) from public.class_materials where source = 'generado') = 2
  and (select count(distinct file_id) from public.class_materials where source = 'generado') = 1
  then 'OK MG1 un mismo archivo generado sirve a dos formaciones' else 'FALLA MG1' end;
select case when pg_temp.intento($q$insert into public.class_materials (item_type, item_slug, class_id, kind, title, file_id, source, scope)
  select 'course', 'curso-abierto-009', 'clase-1', 'diapositivas', 'Otra', id, 'generado', 'clase' from public.stored_files where sha256 = 'sha-prueba-013'$q$) like 'rechazada%'
  then 'OK MG2 la carga automática no duplica el mismo material' else 'FALLA MG2' end;

select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select count(*) from public.class_materials where source = 'generado') = 1
  and public.can_read_file((select file_id from public.class_materials where source = 'generado'))
  then 'OK MG3 la estudiante ve solo el de su curso y lo puede abrir' else 'FALLA MG3' end;
select case when (select count(*) from public.material_summary()) = 0
  then 'OK MG4 el resumen de material no se muestra a estudiantes' else 'FALLA MG4' end;
reset role;

select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select case when (select sum(total) from public.material_summary() where item_slug in ('curso-abierto-009', 'carrera-013')) = 2
  then 'OK MG5 el resumen cuenta el material por formación' else 'FALLA MG5' end;
select public.delete_class_material((select id from public.class_materials where item_slug = 'carrera-013'));
reset role;
select case when exists (select 1 from public.stored_files where sha256 = 'sha-prueba-013')
  then 'OK MG6 borrar un uso no borra el archivo que otro usa' else 'FALLA MG6' end;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.update_class_material((select id from public.class_materials where item_slug = 'curso-abierto-009' and source = 'generado'), 'Mis diapositivas', null, null, null, null);
reset role;
select case when (select source from public.class_materials where item_slug = 'curso-abierto-009' and class_id = 'clase-1') = 'panel'
  then 'OK MG7 lo que cambia un propietario ya no lo pisa la carga automática' else 'FALLA MG7' end;

-- Borradores y versiones.
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
insert into public.academic_content (item_type, item_slug, published, data) values ('course', 'curso-013', true, '{"v":1}')
  on conflict (item_type, item_slug) do update set data = excluded.data;
update public.academic_content set data = '{"v":2}' where item_slug = 'curso-013';
insert into public.academic_content_drafts (item_type, item_slug, data) values ('course', 'curso-013', '{"v":3}');
select case when (select count(*) from public.academic_content_versions where item_slug = 'curso-013') = 3
  and (select data->>'v' from public.academic_content where item_slug = 'curso-013') = '2'
  then 'OK MG8 cada guardado queda como versión y el borrador no cambia lo publicado' else 'FALLA MG8' end;
reset role;
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select count(*) from public.academic_content_versions) = 0 and (select count(*) from public.academic_content_drafts) = 0
  and pg_temp.intento($q$insert into public.academic_content_drafts (item_type, item_slug, data) values ('course', 'curso-abierto-009', '{}')$q$) like 'rechazada%'
  then 'OK MG9 un estudiante no ve ni escribe borradores ni versiones' else 'FALLA MG9' end;
reset role;
delete from public.academic_content where item_slug = 'curso-013';
select case when exists (select 1 from public.academic_content_versions where item_slug = 'curso-013' and kind = 'eliminado' and data->>'v' = '2')
  then 'OK MG10 lo que se borra queda guardado y se puede recuperar' else 'FALLA MG10' end;

-- Fechas de entregas.
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when pg_temp.intento($q$select public.set_practice_deadline('course', 'curso-abierto-009', 'preentrega:p1', 'preentrega', now() - interval '1 day', null, false)$q$) like 'rechazada%'
  then 'OK MG11 la estudiante no cambia fechas' else 'FALLA MG11' end;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.set_practice_deadline('course', 'curso-abierto-009', 'preentrega:p1', 'preentrega', now() - interval '1 day', null, false);
select public.set_practice_deadline('course', 'curso-abierto-009', 'preentrega:p2', 'preentrega', null, 30, true);
select case when pg_temp.intento($q$select public.set_practice_deadline('course', 'curso-abierto-009', 'preentrega:p3', 'preentrega', now(), 5, true)$q$) like 'rechazada%'
  then 'OK MG12 no se puede poner fecha fija y días a la vez' else 'FALLA MG12' end;
reset role;
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when pg_temp.intento($q$select public.submit_activity('curso-abierto-009', 'preentrega:p1', 'preentrega:p1', 'Preentrega 1', 'mi trabajo', null, null)$q$) like '%fecha límite%'
  then 'OK MG13 vencida y sin entregas tarde: se rechaza' else 'FALLA MG13' end;
select public.submit_activity('curso-abierto-009', 'preentrega:p2', 'preentrega:p2', 'Preentrega 2', 'mi trabajo', null, null);
select case when (select kind = 'preentrega' and due_at > now() and not late from public.activity_submissions where activity_key = 'preentrega:p2')
  and (select count(*) from public.practice_deadlines) = 2
  and (select count(*) from public.my_practice_deadlines('curso-abierto-009') where due_at is not null) = 2
  then 'OK MG14 la preentrega guarda tipo y fecha límite, y la estudiante ve las fechas de su curso' else 'FALLA MG14' end;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.set_practice_deadline('course', 'curso-abierto-009', 'preentrega:p1', 'preentrega', now() - interval '1 day', null, true);
reset role;
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select public.submit_activity('curso-abierto-009', 'preentrega:p1', 'preentrega:p1', 'Preentrega 1', 'tarde', null, null);
select case when (select late from public.activity_submissions where activity_key = 'preentrega:p1')
  then 'OK MG15 si se aceptan entregas tarde, queda marcada como tarde' else 'FALLA MG15' end;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.review_activity((select id from public.activity_submissions where activity_key = 'preentrega:p1'), 'devuelta', 'Falta el punto 2, corrígelo.', 3.0);
reset role;
select case when (select status = 'devuelta' and feedback like 'Falta%' from public.activity_submissions where activity_key = 'preentrega:p1')
  then 'OK MG16 el docente devuelve la preentrega con su corrección' else 'FALLA MG16' end;
