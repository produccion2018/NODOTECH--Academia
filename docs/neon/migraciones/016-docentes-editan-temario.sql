-- 016: los docentes editan el temario de SUS carreras y cursos, como el propietario, desde Gestión académica.
-- Pedido de Mauro (26/12): «que ellos hagan lo mismo que hago yo al crear sus clases con su avatar».
-- Qué cambia:
--   · teacher_save_content: guarda SOLO el temario (data.curriculum) y sus claves de corrección. Nombre,
--     descripción, duración, horas, ficha, cursos de la carrera y «Publicado» siguen siendo del propietario
--     (se conservan tal como estaban). No crea carreras ni cursos nuevos: el área debe estar asignada.
--   · Borradores y versiones: el docente ve y guarda los de su área.
--   · El docente puede leer el contenido no publicado de su área.
-- No borra ni modifica datos existentes.

create or replace function public.teacher_save_content(_item_type text, _item_slug text, _curriculum jsonb,
                                                       _keys jsonb)
returns void language plpgsql volatile security definer set search_path = public as $$
declare _uid uuid := public.request_uid();
begin
  if not public.teacher_can(_item_slug) then
    raise exception 'Solo propietarios o docentes del área, con doble factor' using errcode = '42501';
  end if;
  if _item_type not in ('program', 'course') then raise exception 'Tipo no válido' using errcode = '22023'; end if;
  if jsonb_typeof(_curriculum) is distinct from 'object' or jsonb_typeof(_curriculum->'stages') is distinct from 'array' then
    raise exception 'El temario no es válido' using errcode = '22023';
  end if;
  insert into public.academic_content (item_type, item_slug, published, data, updated_at, updated_by)
    values (_item_type, _item_slug, null, jsonb_build_object('curriculum', _curriculum), now(), _uid)
    on conflict (item_type, item_slug) do update
      set data = public.academic_content.data || jsonb_build_object('curriculum', _curriculum),
          updated_at = now(), updated_by = _uid;
  -- Claves de corrección (las respuestas correctas quedan en la tabla privada).
  insert into public.evaluation_keys (item_slug, class_id, questions, attempts_allowed, passing_grade, updated_at)
    select _item_slug, k->>'class_id', k->'questions', coalesce((k->>'attempts_allowed')::int, 3),
           coalesce((k->>'passing_grade')::numeric, 3.0), now()
      from jsonb_array_elements(case when jsonb_typeof(_keys) = 'array' then _keys else '[]'::jsonb end) k
     where coalesce(k->>'class_id', '') <> '' and jsonb_typeof(k->'questions') = 'array'
    on conflict (item_slug, class_id) do update set questions = excluded.questions,
      attempts_allowed = excluded.attempts_allowed, passing_grade = excluded.passing_grade, updated_at = now();
  insert into public.admin_audit_log (actor_id, action, target, detail)
    values (_uid, 'docente.editar temario', _item_type || ':' || _item_slug, '{}'::jsonb);
end;
$$;
revoke all on function public.teacher_save_content(text, text, jsonb, jsonb) from public, anonymous;
grant execute on function public.teacher_save_content(text, text, jsonb, jsonb) to authenticated;

-- Lectura del contenido no publicado de su área (política aparte, solo para usuarios con sesión).
drop policy if exists "academic_content_select_teacher" on public.academic_content;
create policy "academic_content_select_teacher" on public.academic_content
  for select to authenticated using (public.teacher_can(item_slug));

-- Borradores: el docente guarda, abre y descarta los de su área.
drop policy if exists "academic_content_drafts_teacher" on public.academic_content_drafts;
create policy "academic_content_drafts_teacher" on public.academic_content_drafts
  for all to authenticated using (public.teacher_can(item_slug)) with check (public.teacher_can(item_slug));

-- Versiones anteriores: el docente ve las de su área.
drop policy if exists "academic_content_versions_teacher" on public.academic_content_versions;
create policy "academic_content_versions_teacher" on public.academic_content_versions
  for select to authenticated using (public.teacher_can(item_slug));
