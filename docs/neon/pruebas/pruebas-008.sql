-- Pruebas de la migración 008: blog, entregas de actividades y notificaciones configurables.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';

-- B1-B6: blog.
select set_config('request.jwt.claims', '{"role":"anonymous"}', false); set role anonymous;
select case when (select count(*) from public.blog_posts) = 4 then 'OK B1 el público ve los 4 artículos publicados' else 'FALLA B1' end;
do $$ begin insert into public.blog_posts (slug, title) values ('anonimo', 'Intento anónimo'); raise notice 'FALLA B2'; exception when others then raise notice 'OK B2 un visitante no escribe en el blog'; end $$;
reset role;
select pg_temp.como('88888888-0000-0000-0000-000000000008'); set role authenticated;
do $$ begin insert into public.blog_posts (slug, title) values ('estudiante', 'Intento de estudiante'); raise notice 'FALLA B3'; exception when others then raise notice 'OK B3 un estudiante no escribe en el blog'; end $$;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
insert into public.blog_posts (slug, title, status) values ('borrador-prueba', 'Borrador de prueba', 'draft');
insert into public.blog_posts (slug, title, status, publish_at) values ('programado-prueba', 'Programado de prueba', 'published', now() + interval '1 day');
do $$ begin delete from public.blog_posts where slug = 'aprender-ia-sin-perder-criterio'; if found then raise notice 'FALLA B4'; else raise notice 'OK B4 un artículo publicado no se borra sin archivarlo'; end if; end $$;
reset role;
select set_config('request.jwt.claims', '{"role":"anonymous"}', false); set role anonymous;
select case when not exists (select 1 from public.blog_posts where slug in ('borrador-prueba', 'programado-prueba')) then 'OK B5 borradores y programados no son públicos' else 'FALLA B5' end;
reset role;
select case when (select count(*) from public.admin_audit_log where action like 'blog.%') >= 2 then 'OK B6 cambios del blog quedan auditados' else 'FALLA B6' end;

-- N1: aviso desactivado queda registrado, no se envía.
insert into public.institution_settings (key, value) values ('notificaciones', '{"actividad_estado": false}') on conflict (key) do update set value = excluded.value;

-- A1-A9: entregas de actividades.
select pg_temp.como('88888888-0000-0000-0000-000000000008'); set role authenticated;
do $$ begin perform public.submit_activity('excel', 'c1', 'a1', 'Ejercicio', 'respuesta', null, null); raise notice 'FALLA A1'; exception when others then raise notice 'OK A1 no entrega en un programa que no es el suyo'; end $$;
do $$ begin perform public.submit_activity('react', 'c1', 'a1', 'Ejercicio', '', '', null); raise notice 'FALLA A2'; exception when others then raise notice 'OK A2 entrega vacía rechazada'; end $$;
select public.submit_activity('react', 'c1', 'a1', 'Ejercicio de componentes', 'Mi componente Saludo', 'https://github.com/ejemplo/saludo', null);
select public.submit_activity('react', 'c1', 'a1', 'Ejercicio de componentes', 'Mi componente Saludo v2', null, null);
select case when (select version from public.activity_submissions where class_id = 'c1') = 2 then 'OK A3 reemplaza la entrega y sube la versión' else 'FALLA A3' end;
do $$ begin update public.activity_submissions set status = 'aprobada'; raise notice 'FALLA A4'; exception when others then raise notice 'OK A4 el estudiante no se aprueba solo'; end $$;
do $$ begin perform public.review_activity((select id from public.activity_submissions limit 1), 'aprobada', null, 5); raise notice 'FALLA A5'; exception when others then raise notice 'OK A5 el estudiante no revisa'; end $$;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
do $$ begin perform public.review_activity((select id from public.activity_submissions limit 1), 'devuelta', '', null); raise notice 'FALLA A6'; exception when others then raise notice 'OK A6 devolver exige comentario'; end $$;
select public.review_activity((select id from public.activity_submissions limit 1), 'aprobada', 'Bien resuelto', 4.5);
reset role;
select case when (select status from public.email_outbox where event = 'actividad_estado' order by created_at desc limit 1) = 'desactivado' then 'OK N1 aviso desactivado queda registrado sin enviarse' else 'FALLA N1' end;
select pg_temp.como('88888888-0000-0000-0000-000000000008'); set role authenticated;
select case when (select status from public.activity_submissions limit 1) = 'aprobada' and (select grade from public.activity_submissions limit 1) = 4.5 then 'OK A7 el estudiante ve su nota y estado' else 'FALLA A7' end;
do $$ begin perform public.submit_activity('react', 'c1', 'a1', 'Ejercicio', 'otra', null, null); raise notice 'FALLA A8'; exception when others then raise notice 'OK A8 una actividad aprobada no se reemplaza'; end $$;
reset role;
select pg_temp.como('77777777-0000-0000-0000-000000000007'); set role authenticated;
select case when (select count(*) from public.activity_submissions) = 0 then 'OK A9 otro usuario no ve entregas ajenas' else 'FALLA A9' end;
reset role;
delete from public.institution_settings where key = 'notificaciones';
