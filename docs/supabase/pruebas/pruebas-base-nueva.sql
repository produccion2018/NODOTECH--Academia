\set owner '00000000-0000-0000-0000-00000000000a'
\set alumno '00000000-0000-0000-0000-00000000000b'
create or replace function pg_temp.as_user(uid text, aal text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', uid, false);
  perform set_config('request.jwt.claims', json_build_object('sub', uid, 'aal', aal)::text, false);
end $$;
\echo '== B1 registro crea perfil y rol estudiante (espera 2 perfiles, 2 roles student)'
insert into auth.users (id, email, raw_user_meta_data) values (:'owner', 'owner@test', '{"full_name":"Propietario"}'), (:'alumno', 'alumno@test', '{"full_name":"Alumno"}');
select (select count(*) from public.profiles) as perfiles, (select count(*) from public.user_roles where role = 'student') as roles;
insert into public.user_roles (user_id, role) select id, 'admin' from auth.users where email = 'owner@test' on conflict (user_id, role) do nothing;
\echo '== B2 alumno se inscribe pendiente (espera OK) y no puede inscribirse aprobado (espera ERROR)'
select pg_temp.as_user(:'alumno', 'aal1'); set role authenticated;
insert into public.enrollments (user_id, item_type, item_slug, item_title, knowledge_level, availability) values (auth.uid(), 'course', 'javascript-desde-cero', 'JavaScript', 'Ninguno', 'Noche');
insert into public.enrollments (user_id, item_type, item_slug, item_title, knowledge_level, availability, status) values (auth.uid(), 'course', 'html-desde-cero', 'HTML', 'Ninguno', 'Noche', 'approved');
\echo '== B3 alumno sube soporte a su carpeta (espera OK) y no a la de otro (espera ERROR)'
insert into storage.objects (bucket_id, name) values ('residence-documents', :'alumno' || '/soporte.pdf');
insert into storage.objects (bucket_id, name) values ('residence-documents', :'owner' || '/soporte.pdf');
\echo '== B4 alumno no se emite certificado (espera ERROR)'
insert into public.certificates (user_id, course_slug, course_title) values (auth.uid(), 'javascript-desde-cero', 'JS');
\echo '== B5 alumno marca progreso dos veces sin duplicar (espera 1)'
insert into public.lesson_progress (user_id, course_slug, lesson_id) values (auth.uid(), 'javascript-desde-cero', 'c1') on conflict do nothing;
insert into public.lesson_progress (user_id, course_slug, lesson_id) values (auth.uid(), 'javascript-desde-cero', 'c1') on conflict do nothing;
select count(*) from public.lesson_progress;
\echo '== B6 alumno no envía evaluación sin aprobación (espera ERROR)'
select * from public.submit_evaluation_attempt('javascript-desde-cero', 'c1', '{}');
reset role;
\echo '== B7 propietario con doble factor aprueba, guarda temario y clave (espera approved)'
select pg_temp.as_user(:'owner', 'aal2'); set role authenticated;
update public.enrollments set status = 'approved', decided_at = now(), decided_by = auth.uid() where item_slug = 'javascript-desde-cero';
insert into public.academic_content (item_type, item_slug, published, data) values ('course', 'javascript-desde-cero', true, '{"title":"JavaScript desde cero"}');
insert into public.evaluation_keys (item_slug, class_id, questions) values ('javascript-desde-cero', 'c1', '[{"id":"q1","kind":"verdadero-falso","correct":true,"points":1}]');
select count(*) as soportes_visibles from storage.objects;
reset role;
select status from public.enrollments;
\echo '== B8 alumno aprobado envía evaluación y la base corrige (espera 5.0 aprobado)'
select pg_temp.as_user(:'alumno', 'aal1'); set role authenticated;
select * from public.submit_evaluation_attempt('javascript-desde-cero', 'c1', '{"q1":"true"}');
reset role;
\echo '== B9 visitante envía contacto y newsletter (espera OK) y no lee mensajes (espera 0)'
select pg_temp.as_user('', ''); set role anon;
insert into public.contact_messages (name, email, subject, message) values ('Visitante', 'v@test', 'Hola', 'Consulta');
insert into public.newsletter_subscribers (email, consent) values ('v@test', true);
select count(*) from public.contact_messages;
select count(*) as temarios_publicos from public.academic_content;
reset role;
