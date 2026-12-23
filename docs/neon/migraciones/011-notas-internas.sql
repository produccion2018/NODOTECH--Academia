-- 011: las observaciones internas de una inscripción (admin_notes) dejan de ser legibles por la propia persona.
-- Antes, la columna estaba entre las que la API deja leer y la política deja a cada estudiante leer su fila:
-- un estudiante podía ver, consultando la API directamente, la nota interna que el panel dice que no ve.
-- Ahora la columna no se entrega por la API; los propietarios con doble factor la leen con
-- enrollment_admin_notes(). No borra ni cambia datos. Idempotente.

revoke select on public.enrollments from authenticated, anonymous;
grant select (id, user_id, item_type, item_slug, item_title, knowledge_level, availability, status,
  residence_document_path, decided_at, decided_by, decision_reason, created_at, updated_at, reference_code,
  full_name, email, phone, city, neighborhood, birth_date, document_type, document_last4, issue_date,
  issue_place, motivation, data_consent_at, data_consent_version)
  on public.enrollments to authenticated;

create or replace function public.enrollment_admin_notes()
returns table (id uuid, admin_notes text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then
    raise exception 'Solo propietarios con doble factor' using errcode = '42501';
  end if;
  return query select e.id, e.admin_notes from public.enrollments e where e.admin_notes is not null;
end;
$$;
revoke all on function public.enrollment_admin_notes() from public, anonymous;
grant execute on function public.enrollment_admin_notes() to authenticated;

-- Reversión (manual): volver a ejecutar el grant select de 002, que incluye admin_notes, y
-- drop function public.enrollment_admin_notes();
