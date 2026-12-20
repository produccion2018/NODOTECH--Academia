# Fase 0: preparación

Plan completo: https://claude.ai/artifact/NbCj2WnTFmjjnk69397dnr

## Qué se hizo

- Rama de trabajo `fase-0-preparacion`, creada desde `frontend-portales` (PR #1), que ya incluye `main`.
- Catálogo reemplazado por la oferta inicial de los propietarios: 8 carreras y 24 cursos (`src/data/catalog.ts`).
  - Cursos con temario de referencia del hilo anterior: `syllabusStatus: "propuesta"` (a revisar por los propietarios).
  - Cursos nuevos sin temario: `syllabusStatus: "pendiente"`, la página pública muestra "Temario en preparación".
  - La asignación de cursos a cada carrera es una propuesta y será editable desde el panel (fase 7).
- Slugs actualizados en datos de demostración, cuestionarios y pruebas.
- Proyecto de Vercel `nodotech-academia` conectado al repositorio. El build detecta Vercel solo (Nitro genera `.vercel/output`); no hizo falta cambiar `vite.config.ts`.

## Verificación

- `tsc --noEmit`: sin errores.
- `vitest run`: 41 pruebas pasan.
- `VERCEL=1 vite build`: genera `.vercel/output` con la función `__server`.

## Pendiente o con cuidado

- Los portales siguen con datos de demostración hasta las fases 5 a 8; no son datos reales.
- La vista previa todavía usa la base de Lovable Cloud para contacto y newsletter: no enviar esos formularios desde la vista previa.
- `main` no se modifica: sincroniza con Lovable.
