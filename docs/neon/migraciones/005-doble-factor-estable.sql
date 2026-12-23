-- NODOTECH · Migración 005: la clave del doble factor no cambia si la pantalla pide la configuración dos veces.
-- Antes, dos pedidos casi simultáneos (por ejemplo, al recargar o con dos pestañas) generaban dos claves y la
-- que veía el propietario podía no ser la guardada. Ahora, mientras la clave no esté confirmada y tenga menos de
-- 15 minutos, se devuelve la misma. Idempotente.
create or replace function public.owner_mfa_enroll()
returns table (secret text, otpauth_uri text)
language plpgsql volatile security definer set search_path = public, extensions as $$
declare
  _uid uuid := public.request_uid();
  _secret bytea;
  _email text;
begin
  if _uid is null or not public.has_role(_uid, 'admin') then
    raise exception 'Solo las cuentas de propietarios usan este doble factor' using errcode = '42501';
  end if;
  if exists (select 1 from public.owner_totp t where t.user_id = _uid and t.confirmed_at is not null) then
    raise exception 'El doble factor ya está configurado en esta cuenta' using errcode = '42501';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('mfa:' || _uid::text, 0));
  select t.secret into _secret from public.owner_totp t
   where t.user_id = _uid and t.confirmed_at is null and t.updated_at > now() - interval '15 minutes';
  if _secret is null then
    _secret := gen_random_bytes(20);
    insert into public.owner_totp (user_id, secret) values (_uid, _secret)
      on conflict (user_id) do update set secret = excluded.secret, failed_attempts = 0, locked_until = null, updated_at = now();
  end if;
  select u.email into _email from neon_auth."user" u where u.id = _uid;
  return query select public.base32_encode(_secret),
    'otpauth://totp/NODOTECH:' || replace(coalesce(_email, 'propietario'), '@', '%40')
      || '?secret=' || public.base32_encode(_secret) || '&issuer=NODOTECH&digits=6&period=30';
end;
$$;
revoke all on function public.owner_mfa_enroll() from public, anonymous;
grant execute on function public.owner_mfa_enroll() to authenticated;
