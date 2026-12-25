# NODOTECH Academia

Academia tecnológica virtual y gratuita: sitio público, inscripción única por documento, aula virtual y
panel privado de propietarios.

> Guía para los propietarios (cómo operar la plataforma, sin programar): [docs/propietarios/guia.md](docs/propietarios/guia.md)

## Arquitectura

| Parte | Tecnología |
|---|---|
| Sitio, aula y panel | TanStack Start + TanStack Router, React 19, TypeScript, Tailwind CSS v4, shadcn/ui |
| Base de datos | PostgreSQL en Neon (proyecto `nodotech-academia`) con políticas RLS y funciones `security definer` |
| Cuentas | Neon Auth (correo y contraseña); doble factor (TOTP) de propietarios y docentes guardado en la base |
| API de datos | Neon Data API (compatible con PostgREST); el navegador solo usa direcciones públicas |
| Correos | Cola `email_outbox` en la base + envío con Resend desde una función de servidor |
| Archivos | Tabla `stored_files` (hasta 4 MB por archivo), con permisos por tipo en la base |
| Alojamiento | Vercel (vista previa por rama; producción solo con autorización de los propietarios) |

- El catálogo y el material de clases propuesto están en `src/data` (TypeScript). Lo que los propietarios
  editan en el panel se guarda en `academic_content` y reemplaza lo del código.
- Toda regla importante se valida en la base: inscripción única por documento (huella HMAC permanente),
  roles, doble factor, repasos, entregas, certificados. Ocultar un botón no es la seguridad.
- Si faltan las variables de Neon, el sitio vuelve al Supabase de Lovable que tenía el repositorio.

## Desarrollo local

```sh
npm i
cp .env.example .env.local   # completar con los valores reales (nunca se suben a Git)
npm run dev
```

Comprobaciones:

```sh
npx tsc --noEmit        # tipos
npx eslint <archivos>   # estilo
npx vitest run          # pruebas unitarias
npx vite build          # build de producción (regenera src/routeTree.gen.ts)
# Base de datos (PostgreSQL 16 local que simula Neon):
PGHOST=... PGPORT=... PGUSER=postgres bash docs/neon/pruebas/ejecutar.sh
```

Pruebas reales contra la vista previa: `tests/e2e/*.cjs` (Playwright). Ver el encabezado de cada archivo.

## Base de datos

- Esquema base: `docs/neon/esquema-nodotech.sql`. Migraciones versionadas: `docs/neon/migraciones/002…013`.
  Todas son idempotentes y no borran datos; cada una trae su reversión comentada.
- Después de aplicar una migración en Neon hay que refrescar la caché de la Data API.
- `supabase/` y `drizzle/` pertenecen al sitio original de Lovable: no se tocan desde aquí.

## Variables de entorno

Ver [.env.example](.env.example). Resumen:

| Variable | Dónde | Secreta |
|---|---|---|
| `VITE_NEON_AUTH_URL`, `VITE_NEON_DATA_API_URL` | navegador | no (son direcciones) |
| `DATABASE_URL` | solo servidor (Vercel) | sí |
| `RESEND_API_KEY`, `RESEND_FROM` | solo servidor (Vercel) | la clave sí |
| `NODOTECH_ADMIN_EMAILS`, `NODOTECH_SITE_URL` | solo servidor, opcionales | no |

Nunca se usa el prefijo `VITE_` para una clave secreta: todo lo que empieza con `VITE_` llega al navegador.

## Ramas y publicación

- Trabajo en la rama `fase-0-preparacion` (vista previa de Vercel). `main` está conectada a Lovable.
- No se publica en producción sin autorización expresa de los propietarios.

---
Este repositorio nació en [Lovable](https://lovable.dev); `main` sigue sincronizada con ese editor.
