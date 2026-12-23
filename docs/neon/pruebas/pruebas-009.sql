-- Pruebas de la migración 009: oferta despublicada o archivada.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
create or replace function pg_temp.pedir(_tipo text, _slug text, _doc text) returns text language plpgsql as $$
begin
  perform public.submit_enrollment(_tipo, _slug, initcap(replace(_slug, '-', ' ')), 'Persona de prueba', 'CC', _doc,
    'prueba9@ejemplo.test', '3000000000', 'Cartagena', 'Manga', '2000-01-01', '2018-01-01', 'Cartagena',
    'Ninguno', 'Noche', null, null, true);
  return 'ok';
exception when others then return 'rechazada: ' || sqlerrm;
end $$;
insert into neon_auth."user" values ('12121212-0000-0000-0000-000000000012', 'Marta', 'marta@ejemplo.test') on conflict do nothing;
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';

select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
insert into public.academic_content (item_type, item_slug, published, data) values ('course', 'curso-cerrado', false, '{}')
  on conflict (item_type, item_slug) do update set published = false;
insert into public.academic_content (item_type, item_slug, published, data) values ('program', 'carrera-archivada', false, '{"archived": true}')
  on conflict (item_type, item_slug) do update set published = false, data = excluded.data;
reset role;

select set_config('request.jwt.claims', '{"role":"anonymous"}', false); set role anonymous;
select case when (select count(*) from public.hidden_catalog_items() where item_slug in ('curso-cerrado', 'carrera-archivada')) = 2
  then 'OK H1 el público sabe qué ocultar' else 'FALLA H1' end;
select case when (select count(*) from public.academic_content where item_slug = 'curso-cerrado') = 0
  then 'OK H2 el público sigue sin leer el contenido no publicado' else 'FALLA H2' end;
reset role;

select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when pg_temp.pedir('course', 'curso-cerrado', '70900001') like 'rechazada%' then 'OK H3 no se inscribe en un curso despublicado' else 'FALLA H3' end;
select case when pg_temp.pedir('program', 'carrera-archivada', '70900001') like 'rechazada%' then 'OK H4 no se inscribe en una carrera archivada' else 'FALLA H4' end;
select case when pg_temp.pedir('course', 'curso-abierto-009', '70900001') = 'ok' then 'OK H5 el intento rechazado no consumió el documento' else 'FALLA H5' end;
reset role;
