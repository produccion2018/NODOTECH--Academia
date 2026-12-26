-- Pruebas de la migración 016: los docentes editan el temario de su área (solo el temario).
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
create or replace function pg_temp.intento(_sql text) returns text language plpgsql as $$
begin execute _sql; return 'ok'; exception when others then return 'rechazada: ' || sqlerrm; end $$;
-- La docente de pruebas-015 (área curso-abierto-009), con su doble factor vigente.
insert into public.owner_totp (user_id, secret, confirmed_at, verified_until)
  values ('d0ce0000-0000-0000-0000-000000000015', '\x00'::bytea, now(), now() + interval '1 hour')
  on conflict (user_id) do update set confirmed_at = now(), verified_until = now() + interval '1 hour';
insert into public.teacher_areas (user_id, item_type, item_slug)
  values ('d0ce0000-0000-0000-0000-000000000015', 'course', 'curso-abierto-009') on conflict do nothing;
insert into public.academic_content (item_type, item_slug, published, data)
  values ('course', 'curso-abierto-009', true, '{"title": "Título del propietario", "duration": "4 semanas", "curriculum": {"stages": []}}')
  on conflict (item_type, item_slug) do update set published = true,
    data = '{"title": "Título del propietario", "duration": "4 semanas", "curriculum": {"stages": []}}';

-- E1: la docente guarda el temario de su curso con su clave de corrección.
select pg_temp.como('d0ce0000-0000-0000-0000-000000000015'); set role authenticated;
select pg_temp.intento($q$select public.teacher_save_content('course', 'curso-abierto-009',
  '{"stages": [{"id": "e1", "title": "Etapa de la docente", "modules": []}], "title": "intento de cambiar el nombre"}',
  '[{"class_id": "clase-016", "questions": [{"q": "¿?", "answer": 1}], "attempts_allowed": 2, "passing_grade": 3.5}]')$q$) as e1 \gset
reset role;
select case when :'e1' = 'ok'
  and (select data->'curriculum'->'stages'->0->>'title' from public.academic_content where item_type = 'course' and item_slug = 'curso-abierto-009') = 'Etapa de la docente'
  and exists (select 1 from public.evaluation_keys where item_slug = 'curso-abierto-009' and class_id = 'clase-016' and attempts_allowed = 2)
  then 'OK E1 la docente guarda el temario de su área' else 'FALLA E1 ' || :'e1' end;

-- E2: lo que es del propietario no cambia (nombre, duración, publicado).
select case when (select data->>'title' from public.academic_content where item_slug = 'curso-abierto-009') = 'Título del propietario'
  and (select data->>'duration' from public.academic_content where item_slug = 'curso-abierto-009') = '4 semanas'
  and (select published from public.academic_content where item_slug = 'curso-abierto-009') is true
  then 'OK E2 nombre, duración y «Publicado» siguen siendo del propietario' else 'FALLA E2' end;

-- E3: fuera de su área, no.
select pg_temp.como('d0ce0000-0000-0000-0000-000000000015'); set role authenticated;
select case when pg_temp.intento($q$select public.teacher_save_content('course', 'react', '{"stages": []}', '[]')$q$) like 'rechazada%'
  then 'OK E3 no edita carreras ni cursos de otra área' else 'FALLA E3' end;
-- E4: tampoco puede escribir directo en la tabla ni en las claves.
select case when pg_temp.intento($q$update public.academic_content set published = false where item_slug = 'curso-abierto-009'$q$) like 'rechazada%'
    or (select published from public.academic_content where item_slug = 'curso-abierto-009') is true
  then 'OK E4 no cambia «Publicado» escribiendo directo en la tabla' else 'FALLA E4' end;
select case when pg_temp.intento($q$insert into public.evaluation_keys (item_slug, class_id, questions) values ('react', 'x', '[]')$q$) like 'rechazada%'
  then 'OK E5 no escribe claves de otra área' else 'FALLA E5' end;
-- E6: borradores y versiones de su área sí; de otra área no.
select case when pg_temp.intento($q$insert into public.academic_content_drafts (item_type, item_slug, data) values ('course', 'curso-abierto-009', '{"curriculum": {"stages": []}}') on conflict (item_type, item_slug) do update set data = excluded.data$q$) = 'ok'
  and pg_temp.intento($q$insert into public.academic_content_drafts (item_type, item_slug, data) values ('course', 'react', '{}')$q$) like 'rechazada%'
  then 'OK E6 borradores solo de su área' else 'FALLA E6' end;
select case when (select count(*) from public.academic_content_versions where item_slug = 'curso-abierto-009') > 0
  and (select count(*) from public.academic_content_versions where item_slug <> 'curso-abierto-009') = 0
  then 'OK E7 ve solo las versiones de su área' else 'FALLA E7' end;
reset role;

-- E8: sin doble factor vigente no puede.
update public.owner_totp set verified_until = now() - interval '1 minute' where user_id = 'd0ce0000-0000-0000-0000-000000000015';
select pg_temp.como('d0ce0000-0000-0000-0000-000000000015'); set role authenticated;
select case when pg_temp.intento($q$select public.teacher_save_content('course', 'curso-abierto-009', '{"stages": []}', '[]')$q$) like 'rechazada%'
  then 'OK E8 sin doble factor no guarda' else 'FALLA E8' end;
reset role;
-- E9: un visitante sigue viendo el contenido publicado (la política nueva no lo afecta).
set role anonymous;
select case when pg_temp.intento($q$select count(*) from public.academic_content$q$) = 'ok'
  then 'OK E9 el sitio público sigue leyendo el contenido' else 'FALLA E9' end;
reset role;
