-- 009: carreras y cursos despublicados o archivados desde el panel.
-- 1) El sitio público necesita saber qué ocultar, pero la política de academic_content no le deja leer lo
--    no publicado. Esta función devuelve solo tipo y slug (sin contenido) de lo despublicado o archivado.
-- 2) La base rechaza inscripciones en algo despublicado o archivado, aunque alguien salte la pantalla.
--    Se rechaza antes de registrar el documento: un intento rechazado no consume el documento.
-- Idempotente. No borra datos. Reversión: ver el bloque comentado al final.

create or replace function public.hidden_catalog_items()
returns table (item_type text, item_slug text)
language sql stable security definer set search_path = public as $$
  select c.item_type, c.item_slug from public.academic_content c
  where c.published = false or coalesce((c.data ->> 'archived')::boolean, false);
$$;
revoke all on function public.hidden_catalog_items() from public;
grant execute on function public.hidden_catalog_items() to anonymous, authenticated;

create or replace function public.enrollments_item_open()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (
    select 1 from public.academic_content c
    where c.item_type = new.item_type and c.item_slug = new.item_slug
      and (c.published = false or coalesce((c.data ->> 'archived')::boolean, false))
  ) then
    raise exception 'Esta carrera o curso no recibe inscripciones en este momento.' using errcode = 'P0001', hint = 'oferta_cerrada';
  end if;
  return new;
end;
$$;
drop trigger if exists enrollments_item_open on public.enrollments;
create trigger enrollments_item_open before insert on public.enrollments
  for each row execute function public.enrollments_item_open();

-- Reversión (manual):
-- drop trigger if exists enrollments_item_open on public.enrollments;
-- drop function if exists public.enrollments_item_open();
-- drop function if exists public.hidden_catalog_items();
