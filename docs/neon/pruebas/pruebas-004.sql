-- Pruebas de la migración 004: repaso con tiempo del servidor, completar clase, trabajo final y certificados.
\set ON_ERROR_STOP 0
create or replace function pg_temp.como(_uid text) returns void language plpgsql as $$
begin perform set_config('request.jwt.claims', json_build_object('sub', _uid, 'role', 'authenticated')::text, false); end $$;
update public.owner_totp set verified_until = now() + interval '1 hour' where user_id = 'aaaaaaaa-0000-0000-0000-000000000001';
-- Estudiante con inscripción aprobada: Juan (CE E778899, react), aprobado por la propietaria.
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_decide_enrollment((select id from public.enrollments where user_id = '88888888-0000-0000-0000-000000000008'), 'approved', null);
insert into public.review_sets (item_slug, class_id, gate_class_id, questions, question_count, eval_seconds, per_question_seconds)
  values ('react', 'c1', 'c2', '[{"id":"q1","prompt":"¿Qué es un componente?","options":["Una función que devuelve UI","Una tabla","Un estilo"],"answer":"0"},
    {"id":"q2","prompt":"¿Qué hook guarda estado?","options":["useEffect","useState"],"answer":"1"},
    {"id":"q3","prompt":"Explica qué son las props","expected":"Datos que un componente recibe de su padre"}]', 3, 120, 60);
insert into public.evaluation_keys (item_slug, class_id, questions, passing_grade) values ('react', 'c2', '[{"id":"e1","kind":"verdadero-falso","correct":true}]', 3.0);
reset role;

select pg_temp.como('88888888-0000-0000-0000-000000000008'); set role authenticated;
select case when (select count(*) from public.review_sets) = 0 then 'OK R0 no ve el banco de preguntas' else 'FALLA R0' end;
select case when (select count(*) from public.review_for_class('react', 'c2')) = 1 then 'OK R1 ve que hay repaso antes de la clase 2' else 'FALLA R1' end;
-- R2: no puede completar la clase 2 sin repaso ni evaluación.
do $$ begin perform public.complete_class('react', 'c2'); raise notice 'FALLA R2'; exception when others then raise notice 'OK R2 no completa sin repaso (%)', sqlerrm; end $$;
do $$ begin insert into public.lesson_progress (user_id, course_slug, lesson_id) values ('88888888-0000-0000-0000-000000000008', 'react', 'c2'); raise notice 'FALLA R2b'; exception when others then raise notice 'OK R2b no escribe progreso directo'; end $$;
select attempt_id as intento from public.start_review('react', 'c1') \gset
select case when (select attempt_id from public.start_review('react', 'c1')) = :'intento' then 'OK R3 retomar devuelve el mismo intento' else 'FALLA R3' end;
select questions::text as preguntas from public.begin_review(:'intento') \gset
select case when :'preguntas' not like '%"answer"%' and :'preguntas' not like '%expected%' then 'OK R4 preguntas sin respuestas' else 'FALLA R4' end;
select case when (select on_time from public.answer_review(:'intento', 'q1', '0')) then 'OK R5 respuesta a tiempo' else 'FALLA R5' end;
do $$ begin perform public.answer_review((select id from public.review_attempts limit 1), 'q1', '1'); raise notice 'FALLA R5b'; exception when others then raise notice 'OK R5b no cambia una respuesta'; end $$;
reset role;
-- Simula que pasó más de un minuto desde la última respuesta (reloj del servidor).
update public.review_attempts set last_answer_at = now() - interval '70 seconds';
select pg_temp.como('88888888-0000-0000-0000-000000000008'); set role authenticated;
select case when not (select on_time from public.answer_review(:'intento', 'q2', '1')) then 'OK R6 más de 1 minuto por pregunta no suma' else 'FALLA R6' end;
select public.answer_review(:'intento', 'q3', 'Datos que recibe');
select score, pending_review from public.finish_review(:'intento') \gset
select case when :'score' = '2.5' and :'pending_review' = 't' then 'OK R7 nota 2.5 (1 de 2) y abierta para el docente' else 'FALLA R7 ' || :'score' end;
do $$ begin perform public.answer_review((select id from public.review_attempts limit 1), 'q3', 'x'); raise notice 'FALLA R8'; exception when others then raise notice 'OK R8 intento cerrado'; end $$;
-- R9: con repaso hecho pero sin evaluación aprobada, tampoco completa.
do $$ begin perform public.complete_class('react', 'c2'); raise notice 'FALLA R9'; exception when others then raise notice 'OK R9 exige evaluación aprobada'; end $$;
select public.submit_evaluation_attempt('react', 'c2', '{"e1":"true"}');
select public.complete_class('react', 'c2');
select case when (select count(*) from public.lesson_progress where lesson_id = 'c2') = 1 then 'OK R10 completa con requisitos' else 'FALLA R10' end;

-- Trabajo final y certificado
do $$ begin perform public.request_certificate(); raise notice 'FALLA T0'; exception when others then raise notice 'OK T0 sin trabajo aprobado no pide certificado'; end $$;
do $$ begin perform public.submit_final_project('Mi app', null, null, null, null); raise notice 'FALLA T1'; exception when others then raise notice 'OK T1 exige archivo o enlace'; end $$;
select public.submit_final_project('Mi app de tareas', 'Lista con React', 'https://github.com/ejemplo/tareas', null, null) as trabajo \gset
do $$ begin perform public.submit_final_project('Otra', null, 'https://x.test', null, null); raise notice 'FALLA T2'; exception when others then raise notice 'OK T2 no entrega dos veces'; end $$;
do $$ begin perform public.owner_review_final_project((select id from public.final_projects limit 1), 'aprobado', null, 5); raise notice 'FALLA T3'; exception when others then raise notice 'OK T3 estudiante no se aprueba'; end $$;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_review_final_project(:'trabajo', 'devuelto', 'Falta el README', 2.5);
reset role;
select pg_temp.como('88888888-0000-0000-0000-000000000008'); set role authenticated;
select public.submit_final_project('Mi app de tareas v2', 'Con README', 'https://github.com/ejemplo/tareas', null, null) as trabajo2 \gset
select case when (select max(version) from public.final_projects) = 2 then 'OK T4 nueva versión tras devolución' else 'FALLA T4' end;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_review_final_project(:'trabajo2', 'aprobado', 'Muy bien', 4.5);
do $$ begin perform public.owner_issue_certificate((select id from public.enrollments where user_id = '88888888-0000-0000-0000-000000000008'), 40, '1 mes'); raise notice 'FALLA C1'; exception when others then raise notice 'OK C1 sin firmas no emite'; end $$;
insert into public.certificate_signers (full_name, role_title) values ('Firmante de prueba', 'Responsable académico de prueba');
reset role;
select pg_temp.como('88888888-0000-0000-0000-000000000008'); set role authenticated;
select public.request_certificate();
do $$ begin insert into public.certificates (user_id, course_slug, course_title) values ('88888888-0000-0000-0000-000000000008', 'react', 'x'); raise notice 'FALLA C2'; exception when others then raise notice 'OK C2 estudiante no se emite certificado'; end $$;
reset role;
select pg_temp.como('aaaaaaaa-0000-0000-0000-000000000001'); set role authenticated;
select public.owner_issue_certificate((select id from public.enrollments where user_id = '88888888-0000-0000-0000-000000000008'), 40, '1 mes') as codigo \gset
select case when (select status from public.certificate_requests limit 1) = 'emitido' then 'OK C3 certificado emitido y solicitud cerrada' else 'FALLA C3' end;
do $$ begin perform public.owner_issue_certificate((select id from public.enrollments where user_id = '88888888-0000-0000-0000-000000000008'), 40, '1 mes'); raise notice 'FALLA C4'; exception when others then raise notice 'OK C4 no duplica certificado'; end $$;
select (public.owner_dashboard() ->> 'certificados_emitidos') as emitidos \gset
select case when :'emitidos' = '1' then 'OK C5 indicadores del panel' else 'FALLA C5' end;
reset role;
select pg_temp.como(null::text); set role anonymous;
select case when (select holder_name from public.verify_certificate(lower(:'codigo'))) = 'Persona de prueba' and (select status from public.verify_certificate(:'codigo')) = 'emitido' then 'OK C6 verificación pública' else 'FALLA C6' end;
select case when (select signers::text from public.verify_certificate(:'codigo')) not like '%signature_file_id%' then 'OK C6b verificación sin archivos de firma' else 'FALLA C6b' end;
do $$ begin perform public.owner_dashboard(); raise notice 'FALLA C7'; exception when others then raise notice 'OK C7 anónimo no ve indicadores'; end $$;
reset role;
-- M1: pedir la configuración del doble factor dos veces devuelve la misma clave (migración 005).
insert into neon_auth."user" values ('66666666-0000-0000-0000-000000000006', 'Otra propietaria', 'otra@ejemplo.test');
insert into public.user_roles (user_id, role) values ('66666666-0000-0000-0000-000000000006', 'admin');
select pg_temp.como('66666666-0000-0000-0000-000000000006'); set role authenticated;
select secret as s1 from public.owner_mfa_enroll() \gset
select case when (select secret from public.owner_mfa_enroll()) = :'s1' then 'OK M1 la clave no cambia al pedirla dos veces' else 'FALLA M1' end;
reset role;
