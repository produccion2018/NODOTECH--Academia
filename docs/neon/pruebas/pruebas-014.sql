-- Pruebas de la migración 014: turno del estudiante para habilitar videos.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;

select case when (select value ->> 'Noche' from public.institution_settings where key = 'turnos') = '19:00'
  then 'OK TV1 las horas de los turnos quedan configurables' else 'FALLA TV1' end;
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select count(*) from public.my_shift('curso-abierto-009')) = 1
  and (select hora from public.my_shift('curso-abierto-009')) ~ '^[0-9]{2}:[0-9]{2}$'
  then 'OK TV2 la estudiante aprobada recibe su turno y su hora' else 'FALLA TV2' end;
select case when (select count(*) from public.my_shift('otro-curso-que-no-tiene')) = 0
  then 'OK TV3 sin inscripción aprobada no hay turno' else 'FALLA TV3' end;
select case when (select count(*) from public.institution_settings) = 0
  then 'OK TV4 la estudiante no lee la configuración' else 'FALLA TV4' end;
reset role;
update public.institution_settings set value = jsonb_set(value, '{Noche}', '"20:30"') where key = 'turnos';
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select hora from public.my_shift('curso-abierto-009')) =
  (select case turno when 'Noche' then '20:30' else hora end from public.my_shift('curso-abierto-009'))
  then 'OK TV5 un cambio de hora en Configuración se aplica' else 'FALLA TV5' end;
reset role;
