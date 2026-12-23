\set ON_ERROR_STOP 0
\set owner '00000000-0000-0000-0000-00000000000a'
\set alumno '00000000-0000-0000-0000-00000000000b'
\set otro '00000000-0000-0000-0000-00000000000c'
-- clave de prueba cargada como superusuario
insert into public.evaluation_keys (item_slug, class_id, questions, attempts_allowed, passing_grade) values
 ('javascript-desde-cero', 'c1', '[{"id":"q1","kind":"opcion-multiple","correctIndex":1,"points":1},{"id":"q2","kind":"verdadero-falso","correct":false,"points":1},{"id":"q3","kind":"abierta","points":1}]', 2, 3.0);

create or replace function pg_temp.as_user(uid text, aal text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', uid, false);
  perform set_config('request.jwt.claims', json_build_object('sub', uid, 'aal', aal)::text, false);
end $$;

\echo '== T1 alumno no lee claves (espera 0)'
select pg_temp.as_user(:'alumno', 'aal1'); set role authenticated;
select count(*) from public.evaluation_keys;
\echo '== T2 alumno no inserta intento directo (espera ERROR)'
insert into public.evaluation_attempts (user_id, item_slug, class_id, grade) values (:'alumno', 'javascript-desde-cero', 'c1', 5);
\echo '== T3 alumno envía respuestas (espera nota 5.0 aprobado, intento 1 de 2)'
select * from public.submit_evaluation_attempt('javascript-desde-cero', 'c1', '{"q1":"1","q2":"false"}');
\echo '== T4 segundo intento con error (espera 2.5, no aprobado)'
select * from public.submit_evaluation_attempt('javascript-desde-cero', 'c1', '{"q1":"0","q2":"false"}');
\echo '== T5 tercer intento (espera ERROR límite)'
select * from public.submit_evaluation_attempt('javascript-desde-cero', 'c1', '{"q1":"1","q2":"false"}');
\echo '== T6 alumno ve solo sus intentos (espera 2)'
select count(*) from public.evaluation_attempts;
\echo '== T7 alumno no edita contenido académico (espera ERROR)'
insert into public.academic_content (item_type, item_slug, data) values ('course', 'hack', '{}');
\echo '== T8 alumno no se da rol admin (espera ERROR)'
insert into public.user_roles (user_id, role) values (:'alumno', 'admin');
\echo '== T9 alumno no aprueba inscripciones (espera UPDATE 0)'
update public.enrollments set status = 'approved' where user_id = :'otro';
reset role;
select status as estado_tras_t9 from public.enrollments where user_id = :'otro';
\echo '== T10 inscripción pendiente no puede enviar evaluación (espera ERROR)'
select pg_temp.as_user(:'otro', 'aal1'); set role authenticated;
select * from public.submit_evaluation_attempt('javascript-desde-cero', 'c1', '{}');
reset role;
\echo '== T11 propietario SIN doble factor no guarda contenido (espera ERROR)'
select pg_temp.as_user(:'owner', 'aal1'); set role authenticated;
insert into public.academic_content (item_type, item_slug, data) values ('course', 'nuevo', '{"title":"Nuevo"}');
\echo '== T12 propietario sin doble factor no aprueba inscripciones (espera UPDATE 0)'
update public.enrollments set status = 'approved' where user_id = :'otro';
reset role;
select status as estado_tras_t12 from public.enrollments where user_id = :'otro';
\echo '== T13 propietario CON doble factor guarda, lee perfiles, aprueba y audita (espera OK)'
select pg_temp.as_user(:'owner', 'aal2'); set role authenticated;
insert into public.academic_content (item_type, item_slug, published, data) values ('course', 'nuevo', false, '{"title":"Nuevo"}');
update public.academic_content set data = '{"title":"Nuevo editado"}' where item_slug = 'nuevo';
select data->>'title' as titulo from public.academic_content where item_slug = 'nuevo';
select count(*) as perfiles_visibles from public.profiles;
update public.enrollments set status = 'approved', decided_by = auth.uid() where user_id = :'otro';
insert into public.admin_audit_log (actor_id, action, target) values (auth.uid(), 'aprobar inscripción', 'x');
insert into public.evaluation_keys (item_slug, class_id, questions) values ('nuevo', 'c9', '[]');
insert into storage.objects (bucket_id, name) values ('academic-resources', 'a.pdf');
select count(*) as intentos_visibles from public.evaluation_attempts;
reset role;
select status as estado_tras_t13 from public.enrollments where user_id = :'otro';
\echo '== T14 visitante anónimo ve contenido publicado pero no borradores (espera 0 filas de nuevo)'
select pg_temp.as_user('', ''); set role anon;
select count(*) from public.academic_content where item_slug = 'nuevo';
reset role;
\echo '== T15 alumno no sube archivos al bucket (espera ERROR)'
select pg_temp.as_user(:'alumno', 'aal1'); set role authenticated;
insert into storage.objects (bucket_id, name) values ('academic-resources', 'x.pdf');
reset role;
