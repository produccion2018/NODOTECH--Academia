/**
 * Plantilla de los correos de NODOTECH: versión HTML sencilla (compatible con clientes de correo) y
 * versión de texto. El contenido llega de la base (email_outbox) y se escapa: nunca se interpreta HTML.
 * No incluye números de documento: la base no los pone en los correos.
 */
const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const FOOTER =
  "Correo automático de NODOTECH Academia. Si no esperabas este mensaje, puedes ignorarlo.";

export function renderEmail(subject: string, body: string, siteUrl?: string) {
  const paragraphs = body
    .split(/\n{2,}|\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#1f2937">${escape(p)}</p>`,
    )
    .join("");
  const link =
    siteUrl && /^https:\/\/[^\s"'<>]+$/.test(siteUrl)
      ? `<p style="margin:24px 0 0"><a href="${escape(siteUrl)}" style="display:inline-block;background:#0f766e;color:#ffffff;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:8px">Entrar a NODOTECH</a></p>`
      : "";
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(subject)}</title></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:#0b1530;padding:20px 28px;color:#ffffff;font-size:20px;font-weight:700;letter-spacing:0.5px">NODOTECH <span style="color:#5eead4;font-weight:400">Academia</span></td></tr>
<tr><td style="padding:28px">
<h1 style="margin:0 0 20px;font-size:20px;line-height:1.3;color:#0b1530">${escape(subject)}</h1>
${paragraphs}${link}
</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.5;color:#6b7280">${escape(FOOTER)}</td></tr>
</table></td></tr></table></body></html>`;
  const text = `${body}\n${siteUrl ? `\n${siteUrl}\n` : ""}\n--\n${FOOTER}`;
  return { html, text };
}
