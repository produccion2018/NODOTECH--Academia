-- 014: turno de cada estudiante para habilitar el video de la clase.
-- El estudiante elige su turno al inscribirse (enrollments.availability: Mañana, Tarde, Noche o Fines de
-- semana). Los propietarios fijan la hora de cada turno en Configuración (institution_settings 'turnos').
-- Una clase con «fecha de estreno» muestra su video desde esa fecha a la hora del turno del estudiante.
-- Solo agrega una función: no cambia ni borra datos.

-- Hora de cada turno (hora de Colombia). Se puede cambiar desde el panel.
insert into public.institution_settings (key, value)
values ('turnos', '{"Mañana": "09:00", "Tarde": "14:00", "Noche": "19:00", "Fines de semana": "09:00"}'::jsonb)
on conflict (key) do nothing;

-- Turno y hora del estudiante en una carrera o curso aprobado. Sin inscripción aprobada no devuelve nada.
create or replace function public.my_shift(_item_slug text)
returns table (turno text, hora text)
language sql stable security definer set search_path = public as $$
  select e.availability,
         coalesce((select s.value ->> e.availability from public.institution_settings s where s.key = 'turnos'),
                  case e.availability when 'Mañana' then '09:00' when 'Tarde' then '14:00' when 'Noche' then '19:00'
                                      else '09:00' end)
  from public.enrollments e
  where e.user_id = public.request_uid() and e.item_slug = _item_slug and public.is_enrollment_approved(e.status)
  limit 1
$$;
revoke all on function public.my_shift(text) from public, anonymous;
grant execute on function public.my_shift(text) to authenticated;

-- Para deshacer: drop function public.my_shift(text); (la fila 'turnos' de institution_settings puede quedar).
