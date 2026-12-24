-- Pruebas de la migración 012: diapositivas y material de clase.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
create or replace function pg_temp.intento(_sql text) returns text language plpgsql as $$
begin execute _sql; return 'ok'; exception when others then return 'rechazada: ' || sqlerrm; end $$;
create temp table m (k text primary key, v uuid);
grant all on m to authenticated, anonymous;
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';

-- Otra estudiante, aprobada en OTRO curso.
insert into neon_auth."user" values ('13131313-0000-0000-0000-000000000013', 'Nora', 'nora@ejemplo.test') on conflict do nothing;
select pg_temp.como('13131313-0000-0000-0000-000000000013'); set role authenticated;
select public.submit_enrollment('course', 'otro-curso-012', 'Otro curso', 'Nora Prueba', 'CC', '70901212',
  'nora@ejemplo.test', '3000000000', 'Cartagena', 'Manga', '2000-01-01', '2018-01-01', 'Cartagena',
  'Ninguno', 'Noche', null, null, true);
reset role;
update public.enrollments set status = 'approved' where user_id = '13131313-0000-0000-0000-000000000013';
-- Marta (pruebas 009/010) está aprobada en curso-abierto-009.

select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
insert into m select 'f1', public.upload_file_begin('class-materials', 'diapositivas.pdf', 'application/pdf', 10, 'curso-abierto-009');
select public.upload_file_chunk((select v from m where k = 'f1'), 0, encode('%PDF-', 'base64'));
select public.upload_file_chunk((select v from m where k = 'f1'), 0, encode('%PDF-', 'base64')); -- reintento: no duplica
select case when pg_temp.intento(format('select public.upload_file_finish(%L)', (select v from m where k = 'f1'))) like 'rechazada%'
  then 'OK MC1 no se cierra una subida incompleta' else 'FALLA MC1' end;
select case when pg_temp.intento(format('select public.upload_file_chunk(%L, 9, %L)', (select v from m where k = 'f1'), encode('x', 'base64'))) like 'rechazada%'
  then 'OK MC2 una parte fuera de orden se rechaza' else 'FALLA MC2' end;
select public.upload_file_chunk((select v from m where k = 'f1'), 5, encode('12345', 'base64'));
select case when pg_temp.intento(format('select public.upload_file_finish(%L)', (select v from m where k = 'f1'))) = 'ok'
  then 'OK MC3 subida por partes completa' else 'FALLA MC3' end;
insert into m select 'mat', public.add_class_material('course', 'curso-abierto-009', 'clase-1', 'diapositivas', 'Diapositivas clase 1',
  (select v from m where k = 'f1'), false);
select case when (select count(*) from m where k = 'mat') = 1 then 'OK MC4 el propietario registra el material (sin publicar)' else 'FALLA MC4' end;
reset role;

select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select count(*) from public.class_materials) = 0 and not public.can_read_file((select v from m where k = 'f1'))
  then 'OK MC5 sin publicar, la estudiante no lo ve ni lo abre' else 'FALLA MC5' end;
reset role;

select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.update_class_material((select v from m where k = 'mat'), null, null, true, null, null);
reset role;
select case when (select published_at is not null from public.class_materials where id = (select v from m where k = 'mat'))
  then 'OK MC6 publicar guarda la fecha de publicación' else 'FALLA MC6' end;

select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select count(*) from public.class_materials where class_id = 'clase-1') = 1
  and convert_from(decode(public.read_file_chunk((select v from m where k = 'f1'), 0, 100), 'base64'), 'UTF8') = '%PDF-12345'
  and (select size_bytes from public.read_file_info((select v from m where k = 'f1'))) = 10
  then 'OK MC7 publicado: la estudiante de ese curso lo ve y lo descarga completo' else 'FALLA MC7' end;
select case when pg_temp.intento(format('select public.update_class_material(%L, ''x'', null, false, null, null)', (select v from m where k = 'mat'))) like 'rechazada%'
  and pg_temp.intento(format('select public.delete_class_material(%L)', (select v from m where k = 'mat'))) like 'rechazada%'
  then 'OK MC8 la estudiante no edita ni borra materiales' else 'FALLA MC8' end;
select case when pg_temp.intento('select public.upload_file_begin(''class-materials'', ''x.pdf'', ''application/pdf'', 5, ''curso-abierto-009'')') like 'rechazada%'
  then 'OK MC9 la estudiante no sube material' else 'FALLA MC9' end;
select case when pg_temp.intento('select public.upload_file(''class-materials'', ''x.pdf'', ''application/pdf'', ''eA=='')') like 'rechazada%'
  then 'OK MC10 no se puede saltar la subida controlada' else 'FALLA MC10' end;
select case when pg_temp.intento(format('select public.upload_file(''residence-documents'', ''grande.pdf'', ''application/pdf'', %L)',
  encode(convert_to(repeat('a', 4300000), 'UTF8'), 'base64'))) like 'rechazada%'
  then 'OK MC11 los demás archivos siguen con límite de 4 MB' else 'FALLA MC11' end;
reset role;

select pg_temp.como('13131313-0000-0000-0000-000000000013'); set role authenticated;
select case when (select count(*) from public.class_materials) = 0 and public.read_file_chunk((select v from m where k = 'f1'), 0, 100) is null
  then 'OK MC12 una estudiante de otro curso no lo ve ni lo descarga' else 'FALLA MC12' end;
reset role;
select set_config('request.jwt.claims', '{"role":"anonymous"}', false); set role anonymous;
select case when public.read_file_chunk((select v from m where k = 'f1'), 0, 100) is null
  and (select count(*) from public.read_file_info((select v from m where k = 'f1'))) = 0
  then 'OK MC13 un visitante no lo descarga' else 'FALLA MC13' end;
reset role;

-- Reemplazo del archivo.
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
insert into m select 'f2', public.upload_file_begin('class-materials', 'diapositivas-v2.pptx',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation', 3, 'curso-abierto-009');
select public.upload_file_chunk((select v from m where k = 'f2'), 0, encode('v2!', 'base64'));
select public.upload_file_finish((select v from m where k = 'f2'));
select public.update_class_material((select v from m where k = 'mat'), 'Diapositivas clase 1 (v2)', 'presentacion', null, 3, (select v from m where k = 'f2'));
reset role;
select case when not exists (select 1 from public.stored_files where id = (select v from m where k = 'f1'))
  and (select file_id from public.class_materials where id = (select v from m where k = 'mat')) = (select v from m where k = 'f2')
  and (select mime_type from public.class_materials where id = (select v from m where k = 'mat')) like '%presentationml%'
  then 'OK MC14 reemplazar cambia el archivo y borra el anterior' else 'FALLA MC14' end;

select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.update_class_material((select v from m where k = 'mat'), null, null, false, null, null);
reset role;
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select count(*) from public.class_materials) = 0 and not public.can_read_file((select v from m where k = 'f2'))
  then 'OK MC15 despublicado deja de verse en el aula' else 'FALLA MC15' end;
reset role;

select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.delete_class_material((select v from m where k = 'mat'));
reset role;
select case when not exists (select 1 from public.class_materials where id = (select v from m where k = 'mat'))
  and not exists (select 1 from public.stored_files where id = (select v from m where k = 'f2'))
  and (select count(*) from public.admin_audit_log where action like 'material.%') >= 4
  then 'OK MC16 eliminar borra material y archivo, y todo queda en la auditoría' else 'FALLA MC16' end;
select case when (select count(*) from public.admin_audit_log where action = 'material.subido') >= 1
  then 'OK MC17 el registro guarda quién subió el material' else 'FALLA MC17' end;
