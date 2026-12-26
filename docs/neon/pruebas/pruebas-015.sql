-- Pruebas de la migración 015: invitaciones a docentes, perfil del docente y videos por clase.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
create or replace function pg_temp.intento(_sql text) returns text language plpgsql as $$
begin execute _sql; return 'ok'; exception when others then return 'rechazada: ' || sqlerrm; end $$;
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';
insert into neon_auth."user" values ('d0ce0000-0000-0000-0000-000000000015', 'Docente invitada', 'invitada.015@ejemplo.test'),
                                    ('d0ce0000-0000-0000-0000-000000000016', 'Otra persona', 'otra.015@ejemplo.test')
  on conflict do nothing;
create temp table t015 (token text);
grant all on t015 to authenticated;

-- I1: un estudiante no puede invitar.
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when pg_temp.intento($q$select public.owner_create_teacher_invitation('x@ejemplo.test', 'X', '[{"type":"course","slug":"react"}]')$q$) like 'rechazada%'
  then 'OK I1 solo propietarios invitan' else 'FALLA I1' end;
reset role;

-- I2: la propietaria invita y recibe un enlace; la base guarda solo la huella.
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
insert into t015 select public.owner_create_teacher_invitation('Invitada.015@ejemplo.test', 'Docente Invitada', '[{"type":"course","slug":"curso-abierto-009"}]');
reset role;
select case when length((select token from t015)) >= 30
  and exists (select 1 from public.teacher_invitations where token_hash = sha256(convert_to((select token from t015), 'UTF8')) and length(token_hash) = 32)
  then 'OK I2 enlace creado y guardado como huella' else 'FALLA I2' end;
select case when (select count(*) from public.teacher_invitation_info((select token from t015)) where status = 'pendiente' and email = 'invitada.015@ejemplo.test') = 1
  then 'OK I3 el enlace muestra a quién va dirigido' else 'FALLA I3' end;

-- I4: otra cuenta no puede usarla.
select pg_temp.como('d0ce0000-0000-0000-0000-000000000016'); set role authenticated;
select case when pg_temp.intento('select public.accept_teacher_invitation(' || quote_literal((select token from t015)) || ')') like 'rechazada%'
  then 'OK I4 solo la cuenta con el correo invitado la acepta' else 'FALLA I4' end;
reset role;

-- I5: la invitada la acepta y queda como docente de esa área, con su perfil iniciado.
select pg_temp.como('d0ce0000-0000-0000-0000-000000000015'); set role authenticated;
select public.accept_teacher_invitation((select token from t015));
reset role;
select case when exists (select 1 from public.teacher_areas where user_id = 'd0ce0000-0000-0000-0000-000000000015' and item_slug = 'curso-abierto-009')
  and (select display_name from public.teacher_profiles where user_id = 'd0ce0000-0000-0000-0000-000000000015') = 'Docente Invitada'
  then 'OK I5 aceptada: docente del área' else 'FALLA I5' end;
select case when (select status from public.teacher_invitation_info((select token from t015))) = 'aceptada'
  then 'OK I6 la invitación no se puede volver a usar' else 'FALLA I6' end;
select case when (select count(*) from public.teacher_invitation_info('token-falso')) = 0
  then 'OK I7 un enlace inventado no muestra nada' else 'FALLA I7' end;

-- I8: anulada no sirve.
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
truncate t015;
insert into t015 select public.owner_create_teacher_invitation('otra.015@ejemplo.test', 'Otra', '[{"type":"course","slug":"react"}]');
select public.owner_revoke_teacher_invitation((select id from public.owner_list_teacher_invitations() where email = 'otra.015@ejemplo.test'));
reset role;
select pg_temp.como('d0ce0000-0000-0000-0000-000000000016'); set role authenticated;
select case when pg_temp.intento('select public.accept_teacher_invitation(' || quote_literal((select token from t015)) || ')') like 'rechazada%'
  and not exists (select 1 from public.teacher_areas where user_id = 'd0ce0000-0000-0000-0000-000000000016')
  then 'OK I8 una invitación anulada no da acceso' else 'FALLA I8' end;
reset role;

-- Perfil y videos (la docente necesita su doble factor).
insert into public.owner_totp (user_id, secret, confirmed_at, verified_until)
  values ('d0ce0000-0000-0000-0000-000000000015', '\x00'::bytea, now(), now() + interval '1 hour')
  on conflict (user_id) do update set confirmed_at = now(), verified_until = now() + interval '1 hour';
select pg_temp.como('d0ce0000-0000-0000-0000-000000000015'); set role authenticated;
select pg_temp.intento($q$select public.teacher_save_profile('Docente Invitada', 'Hola, soy docente.', null, null, 'https://www.youtube.com/watch?v=abc')$q$) as p1_guardado \gset
select case when :'p1_guardado' = 'ok'
  and (select presentation from public.teacher_profiles where user_id = 'd0ce0000-0000-0000-0000-000000000015') = 'Hola, soy docente.'
  then 'OK P1 la docente guarda su perfil' else 'FALLA P1' end;
select case when pg_temp.intento($q$select public.upload_file_begin('teacher-media', 'voz.mp3', 'audio/mpeg', 1000, null)$q$) = 'ok'
  and pg_temp.intento($q$select public.upload_file_begin('teacher-media', 'x.exe', 'application/octet-stream', 1000, null)$q$) like 'rechazada%'
  then 'OK P2 sube audio o imagen, nada más' else 'FALLA P2' end;
select case when pg_temp.intento($q$select public.set_class_video('course', 'curso-abierto-009', 'clase-1', '{"url":"https://www.youtube.com/watch?v=abc","provider":"youtube","title":"Clase 1","status":"publicado","releaseDate":"2027-02-01"}')$q$) = 'ok'
  then 'OK V1 la docente pone el video de una clase de su área' else 'FALLA V1' end;
select case when pg_temp.intento($q$select public.set_class_video('course', 'react', 'clase-1', '{"url":"https://www.youtube.com/watch?v=abc","provider":"youtube","title":"X","status":"publicado"}')$q$) like 'rechazada%'
  then 'OK V2 no puede tocar otra área' else 'FALLA V2' end;
reset role;
select pg_temp.como('12121212-0000-0000-0000-000000000012'); set role authenticated;
select case when (select count(*) from public.class_videos where item_slug = 'curso-abierto-009') = 1
  and (select count(*) from public.teacher_profiles) = 0
  then 'OK V3 la estudiante del curso ve el video y no ve perfiles' else 'FALLA V3' end;
select case when pg_temp.intento($q$select public.set_class_video('course', 'curso-abierto-009', 'clase-1', null)$q$) like 'rechazada%'
  then 'OK V4 la estudiante no cambia videos' else 'FALLA V4' end;
reset role;
