-- Pruebas de la migración 002 (inscripción única por documento). Casos 1 a 10 del prompt de los propietarios
-- y permisos. Cada línea imprime OK o FALLA. Se ejecuta después de pruebas-neon.sql.
\set ON_ERROR_STOP 0
insert into neon_auth."user" values
  ('dddddddd-0000-0000-0000-000000000004', 'Laura', 'laura@ejemplo.test'),
  ('eeeeeeee-0000-0000-0000-000000000005', 'Laura otra cuenta', 'laura2@ejemplo.test'),
  ('ffffffff-0000-0000-0000-000000000006', 'Pedro', 'pedro@ejemplo.test'),
  ('99999999-0000-0000-0000-000000000009', 'Rosa', 'rosa@ejemplo.test'),
  ('88888888-0000-0000-0000-000000000008', 'Juan', 'juan@ejemplo.test');

create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false);
end $$;
create or replace function pg_temp.pedir(_tipo text, _slug text, _doc_tipo text, _doc text) returns text language plpgsql as $$
begin
  perform public.submit_enrollment(_tipo, _slug, initcap(replace(_slug, '-', ' ')), 'Persona de prueba', _doc_tipo, _doc,
    'prueba@ejemplo.test', '3000000000', 'Cartagena', 'Manga', '2000-01-01', '2018-01-01', 'Cartagena',
    'Ninguno', 'Noche', null, null, true);
  return 'ok';
exception when others then return 'rechazada: ' || sqlerrm;
end $$;

-- La propietaria tiene el doble factor vigente (equivale a haber puesto un código válido; ver N10 en pruebas-neon.sql).
update public.owner_totp set verified_until = now() + interval '1 hour', locked_until = null, failed_attempts = 0 where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';
-- La migración registró la inscripción anterior (de pruebas-neon.sql) aunque su perfil no tenía documento:
select case when (select count(*) from public.profiles where document_number is not null) = 0 then 'OK D0 sin documentos en claro en perfiles' else 'FALLA D0' end;

select pg_temp.como('dddddddd-0000-0000-0000-000000000004'); set role authenticated;
select public.ensure_my_account('Laura');
-- Caso 1: se inscribe a JavaScript; luego intenta React.
select case when pg_temp.pedir('course', 'javascript-desde-cero', 'CC', '1.047.123.456') = 'ok' then 'OK D1a primera solicitud aceptada' else 'FALLA D1a' end;
select case when pg_temp.pedir('course', 'react', 'CC', '1047123456') like 'rechazada%' then 'OK D1 segundo curso rechazado' else 'FALLA D1' end;
-- Caso 2: intenta una carrera.
select case when pg_temp.pedir('program', 'desarrollo-full-stack', 'CC', '1047123456') like 'rechazada%' then 'OK D2 carrera rechazada' else 'FALLA D2' end;
-- No puede insertar directo ni borrar su solicitud.
do $$ begin insert into public.enrollments (user_id, item_type, item_slug, item_title, knowledge_level, availability) values ('dddddddd-0000-0000-0000-000000000004', 'course', 'react', 'React', 'x', 'y'); raise notice 'FALLA D2b inserta directo'; exception when others then raise notice 'OK D2b inserción directa cerrada'; end $$;
do $$ begin delete from public.enrollments; raise notice 'FALLA D2c borra'; exception when others then raise notice 'OK D2c no borra su solicitud'; end $$;
do $$ begin perform document_encrypted from public.enrollments; raise notice 'FALLA D2d lee cifrado'; exception when others then raise notice 'OK D2d no lee el documento cifrado'; end $$;
do $$ begin perform * from public.enrollment_documents; raise notice 'FALLA D2e lee huellas'; exception when others then raise notice 'OK D2e huellas cerradas'; end $$;
select case when (select document_last4 from public.enrollments where user_id = public.request_uid()) = '3456' then 'OK D2f solo últimos 4 dígitos' else 'FALLA D2f' end;
reset role;

-- Caso 3: otra cuenta con el mismo documento, con espacios, puntos, guiones y ceros a la izquierda (caso 9).
select pg_temp.como('eeeeeeee-0000-0000-0000-000000000005'); set role authenticated;
select public.ensure_my_account('Laura 2');
select case when pg_temp.pedir('course', 'react', 'CC', ' 1047-123 456 ') like 'rechazada%' then 'OK D3 otra cuenta rechazada' else 'FALLA D3' end;
select case when pg_temp.pedir('course', 'react', 'cc', '01.047.123.456') like 'rechazada%' then 'OK D9 formato distinto no evade' else 'FALLA D9' end;
select case when pg_temp.pedir('course', 'react', 'CC', '12ab') like 'rechazada: El número%' then 'OK D9b número inválido' else 'FALLA D9b' end;
-- El mensaje no revela datos de la solicitud anterior.
select case when pg_temp.pedir('course', 'react', 'CC', '1047123456') not like '%javascript%' then 'OK D3b mensaje sin datos previos' else 'FALLA D3b' end;
reset role;

-- Casos 4, 5, 6: pendiente, aprobada y rechazada siguen bloqueando. Se aprueba y luego se rechaza (como propietaria con 2FA).
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_decide_enrollment((select id from public.enrollments where user_id = 'dddddddd-0000-0000-0000-000000000004'), 'approved', null);
reset role;
select pg_temp.como('eeeeeeee-0000-0000-0000-000000000005'); set role authenticated;
select case when pg_temp.pedir('course', 'excel', 'CC', '1047123456') like 'rechazada%' then 'OK D5 aprobada bloquea' else 'FALLA D5' end;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_decide_enrollment((select id from public.enrollments where user_id = 'dddddddd-0000-0000-0000-000000000004'), 'rejected', 'Prueba');
select case when (select count(*) from public.email_outbox where event = 'estado_inscripcion') = 2 then 'OK D5b correos de estado en cola' else 'FALLA D5b' end;
-- No existe forma de liberar: ni borrar la solicitud ni la huella, ni cambiar el programa.
do $$ begin delete from public.enrollments where user_id = 'dddddddd-0000-0000-0000-000000000004'; raise notice 'FALLA D6b propietaria borra'; exception when others then raise notice 'OK D6b propietaria no borra'; end $$;
do $$ begin update public.enrollments set item_slug = 'react' where user_id = 'dddddddd-0000-0000-0000-000000000004'; raise notice 'FALLA D6c cambia programa'; exception when others then raise notice 'OK D6c no cambia el programa'; end $$;
reset role;
do $$ begin delete from public.enrollment_documents; raise notice 'FALLA D6d borra huella'; exception when others then raise notice 'OK D6d huella permanente incluso para el dueño de la base'; end $$;
do $$ begin delete from public.enrollments; raise notice 'FALLA D6e borra'; exception when others then raise notice 'OK D6e inscripción permanente incluso para el dueño de la base'; end $$;
select pg_temp.como('eeeeeeee-0000-0000-0000-000000000005'); set role authenticated;
select case when pg_temp.pedir('course', 'excel', 'CC', '1047123456') like 'rechazada%' then 'OK D6 rechazada bloquea' else 'FALLA D6' end;
reset role;
-- Caso 4: pendiente bloquea (Pedro queda pendiente; otra cuenta usa su documento).
select pg_temp.como('ffffffff-0000-0000-0000-000000000006'); set role authenticated;
select public.ensure_my_account('Pedro');
select pg_temp.pedir('course', 'sql', 'TI', '1002003004');
reset role;
select pg_temp.como('99999999-0000-0000-0000-000000000009'); set role authenticated;
select case when pg_temp.pedir('course', 'excel', 'TI', '1002003004') like 'rechazada%' then 'OK D4 pendiente bloquea' else 'FALLA D4' end;
reset role;

-- Corrección auditada: cambia el número de Pedro; el número anterior SIGUE bloqueado (no se libera).
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_correct_enrollment((select id from public.enrollments where user_id = 'ffffffff-0000-0000-0000-000000000006'), 'document', 'TI:1002003005', 'Error de digitación');
select case when (select count(*) from public.admin_audit_log where action = 'enrollment.correccion') = 1 then 'OK D11 corrección auditada' else 'FALLA D11' end;
reset role;
select pg_temp.como('99999999-0000-0000-0000-000000000009'); set role authenticated;
select case when pg_temp.pedir('course', 'excel', 'TI', '1002003004') like 'rechazada%' and pg_temp.pedir('course', 'excel', 'TI', '1002003005') like 'rechazada%' then 'OK D11b corrección no libera ningún documento' else 'FALLA D11b' end;
-- Un estudiante no puede corregir ni decidir.
do $$ begin perform public.owner_decide_enrollment((select id from public.enrollments limit 1), 'approved'); raise notice 'FALLA D12'; exception when others then raise notice 'OK D12 estudiante no decide'; end $$;
reset role;

-- Caso 10: se borra la cuenta; la inscripción y la huella quedan y el documento sigue bloqueado.
delete from neon_auth."user" where id = 'dddddddd-0000-0000-0000-000000000004';
select case when (select count(*) from public.enrollments where user_id is null and document_last4 = '3456') = 1 then 'OK D10a la solicitud se conserva al borrar la cuenta' else 'FALLA D10a' end;
select pg_temp.como('88888888-0000-0000-0000-000000000008'); set role authenticated;
select public.ensure_my_account('Juan');
select case when pg_temp.pedir('course', 'react', 'CC', '1047123456') like 'rechazada%' then 'OK D10 borrar la cuenta no devuelve el derecho' else 'FALLA D10' end;
-- Un documento nuevo sí entra, y la cola de correos registra aviso a propietarios y confirmación.
select case when pg_temp.pedir('course', 'react', 'CE', 'E-778899') = 'ok' then 'OK D13 documento nuevo aceptado' else 'FALLA D13' end;
select case when (select count(*) from public.my_enrollment_status()) = 1 then 'OK D13b ve su solicitud' else 'FALLA D13b' end;
reset role;
select case when (select count(*) from public.email_outbox where event in ('nueva_inscripcion', 'confirmacion_inscripcion')) = 6 then 'OK D14 avisos en cola' else 'FALLA D14 ' || (select count(*) from public.email_outbox)::text end;
select case when not exists (select 1 from public.email_outbox where body ~ '1047123456|1002003004') then 'OK D15 correos sin número de documento' else 'FALLA D15' end;
