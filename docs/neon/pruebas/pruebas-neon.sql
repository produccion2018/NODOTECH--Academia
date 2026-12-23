-- Pruebas de permisos sobre esquema-nodotech.sql. Cada línea imprime OK o FALLA.
\set ON_ERROR_STOP 0
insert into neon_auth."user" values
  ('aaaaaaaa-0000-0000-0000-000000000001', 'Propietaria', 'duena@ejemplo.test'),
  ('bbbbbbbb-0000-0000-0000-000000000002', 'Estudiante', 'alumno@ejemplo.test'),
  ('cccccccc-0000-0000-0000-000000000003', 'Otro', 'otro@ejemplo.test');
insert into public.user_roles (user_id, role) values ('aaaaaaaa-0000-0000-0000-000000000001', 'admin');

create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin
  if _uid is null then perform set_config('request.jwt.claims', '{"role":"anonymous"}', false);
  else perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end if;
end $$;

-- N0: TOTP igual al vector de prueba del RFC 6238 (SHA-1, T=59 s → 94287082, 6 dígitos 287082)
select case when public.totp_code(convert_to('12345678901234567890', 'UTF8'), 1) = '287082' then 'OK N0 TOTP según RFC 6238' else 'FALLA N0' end;
select case when public.base32_encode(convert_to('foobar', 'UTF8')) = 'MZXW6YTBOI' then 'OK N0b base32' else 'FALLA N0b' end;
-- N1: el estudiante crea su cuenta con ensure_my_account (perfil + rol student)
select pg_temp.como('bbbbbbbb-0000-0000-0000-000000000002'); set role authenticated;
select public.ensure_my_account('Ana Estudiante');
select case when (select count(*) from public.profiles) = 1 and (select count(*) from public.user_roles where role = 'student') = 1 then 'OK N1 ensure_my_account' else 'FALLA N1' end;
-- N2: el estudiante no puede darse rol admin
do $$ begin insert into public.user_roles (user_id, role) values ('bbbbbbbb-0000-0000-0000-000000000002', 'admin'); raise notice 'FALLA N2 se dio admin'; exception when others then raise notice 'OK N2 no puede darse admin'; end $$;
-- N3: inscripción solo pendiente
do $$ begin insert into public.enrollments (user_id, item_type, item_slug, item_title, knowledge_level, availability, status) values ('bbbbbbbb-0000-0000-0000-000000000002', 'program', 'desarrollo-full-stack', 'Full Stack', 'inicial', 'noche', 'approved'); raise notice 'FALLA N3'; exception when others then raise notice 'OK N3 no puede inscribirse aprobado'; end $$;
insert into public.enrollments (user_id, item_type, item_slug, item_title, knowledge_level, availability) values ('bbbbbbbb-0000-0000-0000-000000000002', 'program', 'desarrollo-full-stack', 'Full Stack', 'inicial', 'noche');
-- N4: el estudiante no puede aprobarse
update public.enrollments set status = 'approved';
select case when (select status from public.enrollments limit 1) = 'pending' then 'OK N4 no puede aprobarse' else 'FALLA N4' end;
-- N5: el estudiante no escribe contenido académico
do $$ begin insert into public.academic_content (item_type, item_slug, data) values ('program', 'desarrollo-full-stack', '{"title":"x"}'); raise notice 'FALLA N5'; exception when others then raise notice 'OK N5 estudiante no edita contenido'; end $$;
-- N6: el estudiante no puede pedir doble factor de propietario
do $$ begin perform public.owner_mfa_enroll(); raise notice 'FALLA N6'; exception when others then raise notice 'OK N6 estudiante sin 2FA de propietario'; end $$;
-- N7: el estudiante no lee owner_totp ni evaluation_keys
do $$ begin perform * from public.owner_totp; raise notice 'FALLA N7 lee owner_totp'; exception when others then raise notice 'OK N7 owner_totp cerrada'; end $$;
select case when (select count(*) from public.evaluation_keys) = 0 then 'OK N7b no ve claves' else 'FALLA N7b' end;
reset role;

-- N8: propietaria SIN doble factor no puede escribir
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.ensure_my_account(null);
do $$ begin insert into public.academic_content (item_type, item_slug, data) values ('program', 'desarrollo-full-stack', '{"title":"x"}'); raise notice 'FALLA N8'; exception when others then raise notice 'OK N8 sin 2FA no edita'; end $$;
select case when not verified and not enrolled and is_owner then 'OK N8b estado 2FA pendiente' else 'FALLA N8b' end from public.owner_mfa_status();
-- N9: código incorrecto no habilita
select length(secret) = 32 and otpauth_uri like 'otpauth://totp/NODOTECH:duena%40ejemplo.test?secret=%' as enroll_ok from public.owner_mfa_enroll() \gset
select case when :'enroll_ok' = 't' then 'OK N9 clave generada' else 'FALLA N9' end;
select case when public.owner_mfa_verify('000000') = false and not public.is_owner_aal2() then 'OK N9b código malo rechazado' else 'FALLA N9b' end;
reset role;
-- calcula el código correcto como lo haría la aplicación (solo para la prueba, con permisos de dueño de la base)
select public.totp_code(secret, floor(extract(epoch from now()) / 30)::bigint) as codigo from public.owner_totp where user_id = 'aaaaaaaa-0000-0000-0000-000000000001' \gset
set role authenticated;
select public.owner_mfa_verify(:'codigo') as verificado \gset
select case when :'verificado' = 't' and public.is_owner_aal2() then 'OK N10 código correcto habilita' else 'FALLA N10' end;
-- N11: el mismo código no se puede reutilizar
select case when public.owner_mfa_verify(:'codigo') = false then 'OK N11 código no reutilizable' else 'FALLA N11' end;
-- N12: con 2FA guarda contenido, aprueba inscripción y guarda la clave de evaluación
insert into public.academic_content (item_type, item_slug, data, published) values ('program', 'desarrollo-full-stack', '{"title":"Full Stack (editado)"}', true);
update public.enrollments set status = 'approved', decided_by = public.request_uid(), decided_at = now();
insert into public.evaluation_keys (item_slug, class_id, questions) values ('desarrollo-full-stack', 'c1', '[{"id":"q1","kind":"opcion-multiple","correctIndex":2},{"id":"q2","kind":"verdadero-falso","correct":true}]');
select case when (select count(*) from public.academic_content) = 1 and (select status from public.enrollments limit 1) = 'approved' then 'OK N12 propietaria con 2FA guarda' else 'FALLA N12' end;
select case when (select count(*) from public.profiles) = 2 then 'OK N12b ve perfiles' else 'FALLA N12b' end;
reset role;

-- N13: el visitante anónimo ve lo publicado y no lo borrador; no escribe
select pg_temp.como(null); set role anonymous;
select case when (select data ->> 'title' from public.academic_content) = 'Full Stack (editado)' then 'OK N13 anónimo ve publicado' else 'FALLA N13' end;
do $$ begin insert into public.academic_content (item_type, item_slug, data) values ('course', 'x', '{}'); raise notice 'FALLA N13b'; exception when others then raise notice 'OK N13b anónimo no escribe'; end $$;
insert into public.contact_messages (name, email, subject, message) values ('A', 'a@b.co', 'Hola', 'Mensaje');
do $$ begin perform * from public.contact_messages; if found then raise notice 'FALLA N14 lee mensajes'; else raise notice 'OK N14 contacto sin lectura'; end if; exception when others then raise notice 'OK N14 contacto sin lectura'; end $$;
do $$ begin perform * from public.profiles; raise notice 'FALLA N15 anónimo lee perfiles'; exception when others then raise notice 'OK N15 anónimo sin perfiles'; end $$;
reset role;

-- N16: evaluación corregida en la base
select pg_temp.como('bbbbbbbb-0000-0000-0000-000000000002'); set role authenticated;
select case when grade = 5.0 and passed then 'OK N16 nota 5.0 calculada en la base' else 'FALLA N16' end from public.submit_evaluation_attempt('desarrollo-full-stack', 'c1', '{"q1":"2","q2":"true"}');
do $$ begin insert into public.evaluation_attempts (user_id, item_slug, class_id, grade) values ('bbbbbbbb-0000-0000-0000-000000000002', 'desarrollo-full-stack', 'c1', 5); raise notice 'FALLA N17'; exception when others then raise notice 'OK N17 no inserta notas a mano'; end $$;
-- N18: otro usuario sin inscripción no rinde
reset role; select pg_temp.como('cccccccc-0000-0000-0000-000000000003'); set role authenticated;
do $$ begin perform public.submit_evaluation_attempt('desarrollo-full-stack', 'c1', '{}'); raise notice 'FALLA N18'; exception when others then raise notice 'OK N18 sin inscripción no rinde'; end $$;
select case when (select count(*) from public.enrollments) = 0 and (select count(*) from public.evaluation_attempts) = 0 then 'OK N19 no ve datos ajenos' else 'FALLA N19' end;
reset role;
-- N20: cerrar sesión quita el doble factor
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_mfa_signout();
select case when not public.is_owner_aal2() then 'OK N20 salir quita el 2FA' else 'FALLA N20' end;
-- N21: 5 códigos malos bloquean
do $$ declare i int; begin
  for i in 1..6 loop perform public.owner_mfa_verify('11111' || i); end loop;
  raise notice 'FALLA N21 sin bloqueo';
exception when others then raise notice 'OK N21 bloqueo tras 5 errores (%)', sqlerrm; end $$;
reset role;
-- N22-N25: archivos
select pg_temp.como('bbbbbbbb-0000-0000-0000-000000000002'); set role authenticated;
select public.upload_file('residence-documents', 'recibo.pdf', 'application/pdf', encode(convert_to('%PDF-1.4 prueba', 'UTF8'), 'base64')) as archivo \gset
select case when (select file_name from public.read_file(:'archivo')) = 'recibo.pdf' then 'OK N22 estudiante sube y lee su soporte' else 'FALLA N22' end;
do $$ begin perform public.upload_file('academic-resources', 'x.pdf', 'application/pdf', 'eA=='); raise notice 'FALLA N23'; exception when others then raise notice 'OK N23 estudiante no sube material'; end $$;
do $$ begin perform public.upload_file('residence-documents', 'x.exe', 'application/x-msdownload', 'eA=='); raise notice 'FALLA N23b'; exception when others then raise notice 'OK N23b tipo de archivo no permitido'; end $$;
reset role; select pg_temp.como('cccccccc-0000-0000-0000-000000000003'); set role authenticated;
select case when (select count(*) from public.read_file(:'archivo')) = 0 then 'OK N24 otro no ve el soporte' else 'FALLA N24' end;
do $$ begin perform * from public.stored_files; raise notice 'FALLA N24b'; exception when others then raise notice 'OK N24b tabla de archivos cerrada'; end $$;
reset role; select pg_temp.como(null); set role anonymous;
select case when (select count(*) from public.read_file(:'archivo')) = 0 then 'OK N25 anónimo no ve el soporte' else 'FALLA N25' end;
reset role;
