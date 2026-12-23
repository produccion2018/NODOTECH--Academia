-- Pruebas de la migración 006: docentes por área.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
insert into neon_auth."user" values ('d0ce0000-0000-0000-0000-000000000001', 'Docente React', 'docente.react@ejemplo.test'),
                                    ('d0ce0000-0000-0000-0000-000000000002', 'Docente Excel', 'docente.excel@ejemplo.test')
  on conflict do nothing;
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';

-- P0-P2: el docente no se asigna a sí mismo; la propietaria asigna con doble factor.
select pg_temp.como('d0ce0000-0000-0000-0000-000000000001'); set role authenticated;
do $$ begin perform public.owner_set_teacher('docente.react@ejemplo.test', '[{"type":"course","slug":"react"}]'); raise notice 'FALLA P0'; exception when others then raise notice 'OK P0 nadie se asigna como docente'; end $$;
do $$ begin insert into public.teacher_areas (user_id, item_type, item_slug) values ('d0ce0000-0000-0000-0000-000000000001', 'course', 'react'); raise notice 'FALLA P0b'; exception when others then raise notice 'OK P0b sin escritura directa'; end $$;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
do $$ begin perform public.owner_set_teacher('no.existe@ejemplo.test', '[{"type":"course","slug":"react"}]'); raise notice 'FALLA P1'; exception when others then raise notice 'OK P1 pide que el docente cree su cuenta'; end $$;
select public.owner_set_teacher('docente.react@ejemplo.test', '[{"type":"course","slug":"react"}]');
select public.owner_set_teacher('docente.excel@ejemplo.test', '[{"type":"course","slug":"excel"}]');
select case when (select count(*) from public.owner_list_teachers()) = 2 then 'OK P2 propietaria ve 2 docentes' else 'FALLA P2' end;
reset role;

-- P3-P4: docente sin doble factor no ve nada del área; configura su doble factor.
select pg_temp.como('d0ce0000-0000-0000-0000-000000000001'); set role authenticated;
select case when (select is_teacher and not is_owner from public.staff_role()) then 'OK P3 staff_role lo reconoce como docente' else 'FALLA P3' end;
select case when (select count(*) from public.teacher_students()) = 0 then 'OK P4 sin doble factor no ve estudiantes' else 'FALLA P4' end;
select case when (select is_owner from public.owner_mfa_status()) then 'OK P4b puede configurar el doble factor' else 'FALLA P4b' end;
select count(*) from public.owner_mfa_enroll();
reset role;
update public.owner_totp set confirmed_at = now(), verified_until = now() + interval '1 hour' where user_id in ('d0ce0000-0000-0000-0000-000000000001', 'd0ce0000-0000-0000-0000-000000000002');
-- (el docente de Excel no configuró el doble factor real: se le crea la fila para la prueba)
insert into public.owner_totp (user_id, secret, confirmed_at, verified_until) values ('d0ce0000-0000-0000-0000-000000000002', '\x00', now(), now() + interval '1 hour') on conflict (user_id) do nothing;

-- P5-P11: docente de React ve solo React y no ve datos sensibles ni secciones de propietarios.
select pg_temp.como('d0ce0000-0000-0000-0000-000000000001'); set role authenticated;
select case when (select count(*) from public.teacher_students()) > 0 and not exists (select 1 from public.teacher_students() where item_slug <> 'react') then 'OK P5 ve solo estudiantes de React' else 'FALLA P5' end;
select case when not exists (select 1 from public.teacher_students() where reference_code is not null) then 'OK P5b no ve el código de solicitud' else 'FALLA P5b' end;
select case when (select count(*) from public.enrollments) = 0 then 'OK P6 no lee la tabla de inscripciones (correo, teléfono, documento)' else 'FALLA P6' end;
select case when (select count(*) from public.final_projects) > 0 and not exists (select 1 from public.final_projects where item_slug <> 'react') then 'OK P7 ve trabajos finales de React' else 'FALLA P7' end;
select case when (select count(*) from public.review_attempts) > 0 then 'OK P8 ve resultados de repasos de React' else 'FALLA P8' end;
select case when (select count(*) from public.review_sets where item_slug = 'react') > 0 then 'OK P9 ve los repasos de React' else 'FALLA P9' end;
update public.review_sets set question_count = 2 where item_slug = 'react';
select case when (select question_count from public.review_sets where item_slug = 'react' limit 1) = 2 then 'OK P9b edita repasos de su área' else 'FALLA P9b' end;
do $$ begin insert into public.review_sets (item_slug, class_id) values ('excel', 'x1'); raise notice 'FALLA P10'; exception when others then raise notice 'OK P10 no edita repasos de otra área'; end $$;
do $$ begin perform public.owner_decide_enrollment((select enrollment_id from public.teacher_students() limit 1), 'rejected', 'x'); raise notice 'FALLA P11'; exception when others then raise notice 'OK P11 no decide inscripciones'; end $$;
do $$ begin perform public.owner_list_teachers(); raise notice 'FALLA P11b'; exception when others then raise notice 'OK P11b no gestiona docentes'; end $$;
do $$ begin perform * from public.owner_dashboard(); raise notice 'FALLA P11c'; exception when others then raise notice 'OK P11c no ve el inicio de propietarios'; end $$;
select case when (select count(*) from public.email_outbox) = 0 then 'OK P11d no ve correos' else 'FALLA P11d' end;
-- P12: revisa un trabajo final de su área.
select public.owner_review_final_project((select id from public.final_projects where item_slug = 'react' order by version desc limit 1), 'en_revision', null, null);
select case when (select reviewer_id from public.final_projects where item_slug = 'react' order by version desc limit 1) = 'd0ce0000-0000-0000-0000-000000000001' then 'OK P12 docente revisa trabajos de su área' else 'FALLA P12' end;
reset role;

-- P13: el docente de Excel no ve nada de React.
select pg_temp.como('d0ce0000-0000-0000-0000-000000000002'); set role authenticated;
select case when not exists (select 1 from public.teacher_students() where item_slug = 'react') and (select count(*) from public.final_projects) = 0 then 'OK P13 otra área no ve React' else 'FALLA P13' end;
do $$ begin perform public.owner_review_final_project((select id from public.final_projects limit 1), 'aprobado', null, 5); raise notice 'FALLA P13b'; exception when others then raise notice 'OK P13b no revisa trabajos de otra área'; end $$;
reset role;

-- P14: al quitarlo, deja de ser docente.
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_remove_teacher('d0ce0000-0000-0000-0000-000000000002');
reset role;
select pg_temp.como('d0ce0000-0000-0000-0000-000000000002'); set role authenticated;
select case when not (select is_teacher from public.staff_role()) and (select count(*) from public.teacher_students()) = 0 then 'OK P14 quitado no ve nada' else 'FALLA P14' end;
reset role;
