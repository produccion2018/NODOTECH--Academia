-- Pruebas de la migración 011: observaciones internas.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
create or replace function pg_temp.intento(_sql text) returns text language plpgsql as $$
begin execute _sql; return 'ok'; exception when others then return 'rechazada: ' || sqlerrm; end $$;
update public.enrollments set admin_notes = 'nota interna de prueba' where user_id = '12121212-0000-0000-0000-000000000012';
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';

select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when pg_temp.intento('select admin_notes from public.enrollments') like 'rechazada%'
  then 'OK I1 el estudiante no lee la nota interna de su inscripción' else 'FALLA I1' end;
select case when (select count(*) from public.enrollments where user_id = '12121212-0000-0000-0000-000000000012') = 1
  then 'OK I2 el estudiante sigue viendo su inscripción' else 'FALLA I2' end;
select case when pg_temp.intento('select public.enrollment_admin_notes()') like 'rechazada%'
  then 'OK I3 el estudiante no usa la función de notas' else 'FALLA I3' end;
reset role;

select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select case when exists (select 1 from public.enrollment_admin_notes() where admin_notes = 'nota interna de prueba')
  then 'OK I4 el propietario lee las notas internas' else 'FALLA I4' end;
reset role;
