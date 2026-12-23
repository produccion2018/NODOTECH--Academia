/**
 * Prueba REAL (vista previa de Vercel + Neon) de lo agregado con el prompt de las 15:23 del 23/12:
 * pedir documentación con detalle y su estado, observación interna, actividad reciente del inicio,
 * biblioteca (subir, carpeta, solo estudiantes, editar, elegir desde una clase sin guardar), acceso a
 * material solo para estudiantes aprobados, ficha académica editable visible en el editor y responsive.
 * No borra nada de lo que crea en la biblioteca (no existe borrado): quedan en la carpeta «Prueba automática».
 * Uso: BASE=... SHARE=... PHASE=registro|panel node finalizacion-neon.cjs   (entre fases: rol admin al propietario)
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-biblioteca.json";
const SHOTS = process.env.SHOTS || "capturas-biblioteca";
fs.mkdirSync(SHOTS, { recursive: true });
const COURSE = "javascript-desde-cero";
const WIDTHS = [360, 390, 430, 768, 1024, 1366, 1440];

const results = [];
const check = (name, ok, extra = "") => {
  results.push({ name, ok });
  console.log(`${ok ? "OK  " : "FALLA"} ${name}${!ok && extra ? ` · ${extra}` : ""}`);
};
const visible = (page, text, timeout = 20000) =>
  page.getByText(text, { exact: false }).first().waitFor({ timeout }).then(() => true, () => false);

function totp(secretB32, offset = 0) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (const ch of secretB32.replace(/=+$/, "")) bits += alphabet.indexOf(ch).toString(2).padStart(5, "0");
  const key = Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2)));
  const step = Math.floor(Date.now() / 1000 / 30) + offset;
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(step));
  const mac = crypto.createHmac("sha1", key).update(msg).digest();
  const o = mac[19] & 15;
  const bin = ((mac[o] & 127) << 24) | (mac[o + 1] << 16) | (mac[o + 2] << 8) | mac[o + 3];
  return String(bin % 1000000).padStart(6, "0");
}

async function newPage(browser) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  // Registro de las respuestas del doble factor, para diagnosticar sin exponer la clave.
  page.on("response", async (r) => {
    if (!/rpc\/owner_mfa/.test(r.url())) return;
    const body = await r.text().catch(() => "");
    console.log(`  · ${r.url().replace(/.*rpc\//, "")} ${r.status()} ${body.replace(/"secret":"[A-Z2-7]+"/, '"secret":"…"').replace(/otpauth[^"]*/, "…").slice(0, 120)}`);
  });
  // El enlace de acceso de Vercel deja una cookie que permite abrir la vista previa protegida.
  await page.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: "domcontentloaded" });
  return { context, page, errors };
}

async function login(page, email, password) {
  await page.goto(`${BASE}/auth`);
  await page.getByLabel("Correo electrónico").first().fill(email);
  await page.getByLabel("Contraseña", { exact: true }).fill(password);
  await page.getByRole("button", { name: /Ingresar/ }).last().click();
  await page.waitForURL(/\/campus/, { timeout: 30000 }).catch(() => {});
}

async function passMfa(page, state) {
  if (!(await visible(page, "Verificación en dos pasos", 20000))) return false;
  const manual = page.getByText(/Clave manual:/);
  // La primera vez la clave aparece cuando la base termina de generarla.
  if (!state.secret) await manual.waitFor({ timeout: 20000 }).catch(() => {});
  if (await manual.count()) state.secret = (await manual.innerText()).replace(/.*Clave manual:\s*/, "").trim();
  // Un código no se puede reutilizar: espera al siguiente intervalo de 30 s si hace falta.
  if (state.lastCode === totp(state.secret)) await page.waitForTimeout((30 - (Math.floor(Date.now() / 1000) % 30) + 1) * 1000);
  state.lastCode = totp(state.secret);
  await page.getByLabel("Código de verificación").fill(state.lastCode);
  await page.getByRole("button", { name: "Verificar" }).click();
  return page.getByText("Verificación en dos pasos").waitFor({ state: "detached", timeout: 45000 }).then(() => true, () => false);
}


async function noOverflow(page) {
  return page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
}

(async () => {
  const browser = await chromium.launch();

  if (PHASE === "registro") {
    const ts = Date.now();
    const state = {
      ts,
      owner: { email: `propietario.prueba.${ts}@example.com`, password: crypto.randomBytes(12).toString("base64url") },
      student: { email: `estudiante.prueba.${ts}@example.com`, password: crypto.randomBytes(12).toString("base64url") },
      doc: String(1000000000 + crypto.randomInt(0, 899999999)),
    };
    for (const who of ["owner", "student"]) {
      const { page, context } = await newPage(browser);
      await page.goto(`${BASE}/auth`);
      await page.getByRole("tab", { name: "Crear cuenta" }).click();
      await page.getByLabel("Nombre completo").fill(who === "owner" ? "Propietario de prueba" : "Estudiante de prueba");
      await page.locator("#signup-email").fill(state[who].email);
      await page.locator("#signup-password").fill(state[who].password);
      await page.getByRole("button", { name: /Crear mi cuenta/ }).last().click();
      const ok = await page.waitForURL(/\/inscribirme/, { timeout: 30000 }).then(() => true, () => false);
      check(`Crear cuenta (${who === "owner" ? "propietario" : "estudiante"})`, ok);
      if (who === "student" && ok) {
        await page.goto(`${BASE}/inscribirme?type=course&item=${COURSE}`);
        await page.getByLabel("Nombre completo").fill("Estudiante de prueba");
        await page.getByLabel("Número de documento").fill(state.doc);
        await page.getByLabel("Fecha de expedición").fill("2015-01-15");
        await page.locator("#e-issue").click();
        await page.getByRole("option", { name: /Cartagena/ }).first().click();
        await page.getByLabel("Fecha de nacimiento").fill("2000-01-01");
        await page.getByLabel("Teléfono").fill("3000000000");
        await page.locator("#e-email").fill(state.student.email);
        await page.getByLabel("Barrio o corregimiento").fill("Centro");
        await page.locator("#e-file").setInputFiles({ name: "soporte-prueba.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n% prueba automática\n%%EOF") });
        await page.getByRole("checkbox").first().click();
        await page.getByRole("button", { name: "Enviar solicitud" }).click();
        check("Solicitud de inscripción guardada", await visible(page, "Solicitud enviada", 30000), await page.locator("[role=alert]").first().innerText().catch(() => ""));
      }
      await context.close();
    }
    // Recuperación de contraseña: pide el código real para una cuenta existente.
    const rec = await newPage(browser);
    await rec.page.goto(`${BASE}/recuperar`);
    await rec.page.locator("#recover-email").fill(state.student.email);
    await rec.page.getByRole("button", { name: "Enviar código" }).click();
    const sent = await visible(rec.page, "Escribe el código", 30000) || (await rec.page.locator("#recover-code").count()) > 0;
    check("Recuperar contraseña: se pide el código al servicio de ingreso y pasa al paso del código", sent, await rec.page.locator("[role=alert]").first().innerText().catch(() => ""));
    await rec.page.screenshot({ path: `${SHOTS}/0-recuperar.png` });
    check("Recuperar contraseña sin errores de página", rec.errors.length === 0, rec.errors[0]);
    await rec.context.close();
    fs.writeFileSync(STATE, JSON.stringify(state));
  }

  if (PHASE === "panel") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const tag = String(state.ts).slice(-6);
    const { page, context, errors } = await newPage(browser);
    const anon = await newPage(browser);
    const stu = await newPage(browser);
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/inscripciones`);
    check("Propietario pasa el doble factor", await passMfa(page, state));
    await visible(page, "JavaScript");
    await page.getByRole("button", { name: "Ver ficha" }).first().click();
    const askDocs = page.getByRole("button", { name: "Pedir documentación" });
    check("Pedir documentación exige escribir qué falta", await askDocs.isDisabled());
    await page.getByLabel(/Motivo o detalle/).fill("Falta una foto legible del soporte de residencia. Prueba automática.");
    await askDocs.click();
    check("Pedir documentación cambia el estado", await visible(page, "Documentación pendiente"));
    await page.getByLabel(/Observaciones internas/).fill(`Nota interna de prueba ${tag}`);
    await page.getByRole("button", { name: "Guardar observación" }).click();
    check("Guardar observación interna", await visible(page, "Observación guardada"));
    const inReview = page.getByRole("button", { name: "Marcar en revisión" });
    check("Con documentación pendiente se ofrece «Marcar en revisión»", (await inReview.count()) > 0);
    await inReview.first().click();
    check("Marcar en revisión", await visible(page, "Estado actualizado: Pendiente"));
    await page.reload();
    await visible(page, "JavaScript");
    await page.getByRole("button", { name: "Ver ficha" }).first().click();
    check("La observación interna sigue después de recargar (leída con la función protegida)",
      (await page.getByLabel(/Observaciones internas/).inputValue().catch(() => "")) === `Nota interna de prueba ${tag}`);

    await page.goto(`${BASE}/admin`);
    check("Inicio: actividad reciente con lo hecho", await visible(page, "Actividad reciente") && await visible(page, "Documentación solicitada"));
    await page.screenshot({ path: `${SHOTS}/1-inicio-actividad.png`, fullPage: true });

    // Biblioteca.
    const folder = `Prueba automática ${tag}`;
    await page.goto(`${BASE}/admin/biblioteca`);
    check("Biblioteca: la sección existe en el panel", await visible(page, "Subir archivos"));
    await page.locator("#lib-folder").fill(folder);
    await page.getByLabel("Solo para estudiantes aprobados").first().check();
    await page.locator("#lib-upload").setInputFiles({ name: `privado-${tag}.pdf`, mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n% privado\n%%EOF") });
    check("Biblioteca: subir un PDF solo para estudiantes", await visible(page, "1 archivo(s) subido(s)", 30000), await page.locator("[role=status]").first().innerText().catch(() => ""));
    await page.getByLabel("Solo para estudiantes aprobados").first().uncheck();
    await page.locator("#lib-upload").setInputFiles({
      name: `guia-${tag}.docx`,
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      buffer: Buffer.from("PK prueba automática"),
    });
    check("Biblioteca: subir un documento Word", await visible(page, `guia-${tag}.docx`, 30000));
    const rowOf = (name) => page.locator("li, tr").filter({ hasText: name }).first();
    check("Biblioteca: el PDF queda en su carpeta y marcado solo estudiantes",
      (await rowOf(`privado-${tag}.pdf`).innerText()).includes("Solo estudiantes aprobados") && (await rowOf(`privado-${tag}.pdf`).innerText()).includes(folder));
    await rowOf(`privado-${tag}.pdf`).getByRole("button", { name: "Copiar enlace" }).click();
    await page.locator("[role=status]").filter({ hasText: "Enlace" }).first().waitFor({ timeout: 10000 }).catch(() => {});
    const linkText = await page.locator("[role=status]").filter({ hasText: "Enlace" }).first().innerText().catch(() => "");
    const fileId = (linkText.match(/archivo\/([0-9a-f-]{36})/) || [])[1];
    check("Biblioteca: copiar enlace del archivo", Boolean(fileId), linkText);
    await rowOf(`guia-${tag}.docx`).getByRole("button", { name: "Editar" }).click();
    await page.locator("#lib-edit-name").fill(`Guía de estudio ${tag}.docx`);
    await page.getByRole("button", { name: "Guardar", exact: true }).click();
    check("Biblioteca: renombrar un archivo", await visible(page, "Cambios guardados") && await visible(page, `Guía de estudio ${tag}.docx`));
    await page.locator("#lib-filter").selectOption(folder);
    check("Biblioteca: filtrar por carpeta", (await page.getByText(`Guía de estudio ${tag}.docx`).count()) > 0);
    await page.screenshot({ path: `${SHOTS}/2-biblioteca.png`, fullPage: true });

    // Acceso al material solo para estudiantes.
    const opens = async (ctx) => {
      await ctx.page.goto(`${BASE}/archivo/${fileId}`);
      await ctx.page.waitForTimeout(8000);
      return (await ctx.page.getByText("no tienes permiso").count()) === 0 && (await ctx.page.getByRole("alert").count()) === 0;
    };
    check("Material solo estudiantes: un visitante no lo abre", !(await opens(anon)));
    await login(stu.page, state.student.email, state.student.password);
    check("Material solo estudiantes: sin inscripción aprobada no lo abre", !(await opens(stu)));
    await page.goto(`${BASE}/admin/inscripciones`);
    await visible(page, "JavaScript");
    await page.getByRole("button", { name: "Aprobar" }).first().click();
    check("Aprobar la inscripción del estudiante", await visible(page, "Inscripción aprobada"));
    check("Material solo estudiantes: con inscripción aprobada lo abre", await opens(stu));

    // Desde una clase: elegir de la biblioteca (sin guardar: no cambia el temario).
    await page.goto(`${BASE}/admin/academico/program/desarrollo-full-stack`);
    await visible(page, "Ficha académica", 40000);
    check("Editor de carrera: ficha académica editable (perfiles, requisitos, criterios)",
      await visible(page, "Perfil de egreso") && (await page.getByLabel("Perfil de ingreso").inputValue()).length > 20);
    await page.locator("ul li button[aria-current]").first().click();
    await page.getByRole("tab", { name: "Recursos" }).click();
    await page.getByRole("button", { name: "Elegir de la biblioteca" }).click();
    await page.locator("#library-pick option", { hasText: `Guía de estudio ${tag}.docx` }).waitFor({ state: "attached", timeout: 20000 }).catch(() => {});
    const optionValue = await page.locator("#library-pick option", { hasText: `Guía de estudio ${tag}.docx` }).getAttribute("value").catch(() => null);
    if (optionValue) await page.locator("#library-pick").selectOption(optionValue);
    check("Clase: elegir un archivo de la biblioteca lo agrega a los recursos",
      Boolean(optionValue) && (await page.locator(`input[value="Guía de estudio ${tag}.docx"]`).count()) > 0);
    await page.screenshot({ path: `${SHOTS}/3-clase-biblioteca.png`, fullPage: true });

    // Responsive.
    const pages = [[{ page }, "/admin/biblioteca"], [{ page }, "/admin"], [{ page }, "/admin/inscripciones"], [anon, "/programas/desarrollo-full-stack"]];
    const bad = [];
    for (const w of WIDTHS) {
      for (const [ctx, path] of pages) {
        await ctx.page.setViewportSize({ width: w, height: 800 });
        await ctx.page.goto(`${BASE}${path}`);
        await ctx.page.waitForTimeout(1500);
        if (!(await noOverflow(ctx.page))) bad.push(`${path}@${w}`);
        if (w === 360) await ctx.page.screenshot({ path: `${SHOTS}/r-${w}-${path.replace(/\W+/g, "_").slice(0, 40)}.png` });
      }
    }
    check(`Responsive: ${pages.length} pantallas × 7 anchos sin desborde horizontal`, bad.length === 0, bad.join(", "));
    const allErrors = [...errors, ...stu.errors, ...anon.errors];
    check("Sin errores de página", allErrors.length === 0, allErrors.slice(0, 3).join(" | "));
    await stu.context.close();
    await anon.context.close();
    await context.close();
  }

  // Fase extra: acceso al material solo para estudiantes con la inscripción ya aprobada (después de «panel»).
  if (PHASE === "acceso") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const tag = String(state.ts).slice(-6);
    const { page, context, errors } = await newPage(browser);
    const anon = await newPage(browser);
    const stu = await newPage(browser);
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/biblioteca`);
    check("Propietario pasa el doble factor", await passMfa(page, state));
    await visible(page, `privado-${tag}.pdf`);
    await page.locator("li, tr").filter({ hasText: `privado-${tag}.pdf` }).first().getByRole("button", { name: "Copiar enlace" }).click();
    await page.locator("[role=status]").filter({ hasText: "Enlace" }).first().waitFor({ timeout: 10000 }).catch(() => {});
    const linkText = await page.locator("[role=status]").filter({ hasText: "Enlace" }).first().innerText().catch(() => "");
    const fileId = (linkText.match(/archivo\/([0-9a-f-]{36})/) || [])[1];
    check("Biblioteca: copiar enlace del archivo", Boolean(fileId), linkText);
    const opens = async (ctx) => {
      await ctx.page.goto(`${BASE}/archivo/${fileId}`);
      await ctx.page.waitForTimeout(8000);
      return (await ctx.page.getByText("no tienes permiso").count()) === 0 && (await ctx.page.getByRole("alert").count()) === 0;
    };
    check("Material solo estudiantes: un visitante no lo abre", !(await opens(anon)));
    await login(stu.page, state.student.email, state.student.password);
    check("Material solo estudiantes: el estudiante con inscripción aprobada lo abre", await opens(stu));
    const allErrors = [...errors, ...stu.errors, ...anon.errors];
    check("Sin errores de página", allErrors.length === 0, allErrors.slice(0, 3).join(" | "));
    await stu.context.close();
    await anon.context.close();
    await context.close();
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed} de ${results.length} comprobaciones OK`);
  process.exit(failed ? 1 : 0);
})();
