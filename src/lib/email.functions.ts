import { createServerFn } from "@tanstack/react-start";
import { renderEmail } from "@/lib/email-template";

/**
 * Envía los correos pendientes de la cola (public.email_outbox) con Resend.
 * Corre solo en el servidor. Necesita estas variables de entorno (nunca en el repositorio):
 *  - DATABASE_URL: conexión de servidor a Neon.
 *  - RESEND_API_KEY y RESEND_FROM (remitente verificado en Resend, por ejemplo "NODOTECH <avisos@dominio>").
 *  - NODOTECH_SITE_URL (opcional): dirección pública del sitio para el botón "Entrar a NODOTECH" de los correos.
 *  - NODOTECH_ADMIN_EMAILS (opcional): direcciones de propietarios separadas por coma, si no se cargaron
 *    en Configuración del panel.
 * Si falta la clave o el remitente, no se simula el envío: el correo queda "sin_configurar".
 * Cualquiera puede pedir que se procese la cola: solo envía lo que la base ya registró.
 */
export const processEmailOutbox = createServerFn({ method: "POST" }).handler(async () => {
  const databaseUrl = process.env["DATABASE_URL"];
  if (!databaseUrl)
    return { processed: 0, configured: false, reason: "Falta DATABASE_URL en el servidor" };
  const apiKey = process.env["RESEND_API_KEY"];
  const from = process.env["RESEND_FROM"];
  const { neon } = await import("@neondatabase/serverless");
  const sql = neon(databaseUrl);

  // Toma hasta 10 pendientes con un permiso de 2 minutos para que dos llamadas no envíen lo mismo.
  const rows = (await sql`
    update public.email_outbox set attempts = attempts + 1, locked_until = now() + interval '2 minutes'
     where id in (
       select id from public.email_outbox
        where status = 'pendiente' and attempts < 5 and (locked_until is null or locked_until < now())
        order by created_at limit 10 for update skip locked)
    returning id, to_address, to_admins, subject, body`) as {
    id: string;
    to_address: string | null;
    to_admins: boolean;
    subject: string;
    body: string;
  }[];
  if (!rows.length) return { processed: 0, configured: Boolean(apiKey && from) };

  let admins: string[] = [];
  if (rows.some((r) => r.to_admins)) {
    const setting =
      (await sql`select value from public.institution_settings where key = 'correos_admin'`) as {
        value: unknown;
      }[];
    const fromDb = Array.isArray(setting[0]?.value)
      ? (setting[0]!.value as unknown[]).map(String)
      : [];
    const fromEnv = (process.env["NODOTECH_ADMIN_EMAILS"] ?? "").split(",");
    admins = [...fromDb, ...fromEnv]
      .map((e) => e.trim())
      .filter((e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
  }

  let sent = 0;
  for (const row of rows) {
    const to = row.to_admins ? admins : row.to_address ? [row.to_address] : [];
    if (!apiKey || !from) {
      await sql`update public.email_outbox set status = 'sin_configurar', locked_until = null,
        last_error = 'Falta RESEND_API_KEY o RESEND_FROM en el servidor' where id = ${row.id}`;
      continue;
    }
    if (!to.length) {
      await sql`update public.email_outbox set status = 'sin_configurar', locked_until = null,
        last_error = 'No hay correos de propietarios configurados' where id = ${row.id}`;
      continue;
    }
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to,
          subject: row.subject,
          ...renderEmail(row.subject, row.body, process.env["NODOTECH_SITE_URL"]),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { id?: string; message?: string };
      if (!response.ok) throw new Error(result.message ?? `Resend respondió ${response.status}`);
      await sql`update public.email_outbox set status = 'enviado', sent_at = now(), locked_until = null,
        provider_id = ${result.id ?? null}, last_error = null where id = ${row.id}`;
      sent += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message.slice(0, 300) : "Error desconocido";
      await sql`update public.email_outbox set locked_until = null, last_error = ${message},
        status = case when attempts >= 5 then 'error' else 'pendiente' end where id = ${row.id}`;
    }
  }
  return { processed: rows.length, sent, configured: true };
});
