-- Simulación local mínima de un proyecto Neon con Neon Auth y Data API (solo lo que usa la migración).
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'anonymous') then create role anonymous nologin; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated nologin; end if;
end $$;
create schema if not exists auth; create schema if not exists neon_auth;
create table neon_auth."user" (id uuid primary key, name text, email text);
-- Igual que pg_session_jwt sin JWK: lee los claims de request.jwt.claims.
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claims', true)::jsonb ->> 'sub', '')::uuid $$;
create function auth.jwt() returns jsonb language sql stable as $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
-- add_default_grants del Data API
grant usage on schema public to authenticated, anonymous;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
