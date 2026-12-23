-- NODOTECH · Migración 003: envío de correos desde la cola (email_outbox).
-- El servidor de la vista previa (función de servidor con DATABASE_URL y RESEND_API_KEY) toma los pendientes,
-- los envía con Resend y deja el resultado. Si falta la clave, quedan como 'sin_configurar' y se ven en el panel.
-- La base es el registro oficial: la solicitud existe aunque el correo falle. Idempotente.

alter table public.email_outbox add column if not exists locked_until timestamptz;

-- Correos administrativos editables desde Configuración (lista de direcciones). Sin valor inventado:
-- mientras no se configure, el servidor usa la variable NODOTECH_ADMIN_EMAILS si existe.
insert into public.institution_settings (key, value) values ('correos_admin', '[]'::jsonb) on conflict (key) do nothing;

-- El propietario con doble factor puede volver a poner en cola un correo con error.
create or replace function public.owner_retry_email(_id uuid)
returns void language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.is_owner_aal2() then raise exception 'Solo propietarios con doble factor' using errcode = '42501'; end if;
  update public.email_outbox set status = 'pendiente', attempts = 0, locked_until = null, last_error = null
   where id = _id and status in ('error', 'sin_configurar');
end;
$$;
revoke all on function public.owner_retry_email(uuid) from public, anonymous;
grant execute on function public.owner_retry_email(uuid) to authenticated;
