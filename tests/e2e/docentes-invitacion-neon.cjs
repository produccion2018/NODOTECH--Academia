/**
 * Prueba REAL (vista previa de Vercel + Neon) de las invitaciones a docentes: el propietario crea una
 * invitación con un área; el docente abre el enlace, crea su cuenta con ese correo, configura su doble
 * factor, completa su perfil (presentación, foto y audio), guarda un video en borrador en una clase de su
 * área y lo quita; no ve las secciones de propietarios; el enlace ya usado no sirve otra vez.
 * Uso: BASE=... SHARE=... PHASE=registro|panel node docentes-invitacion-neon.cjs (entre fases: rol admin al propietario)
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-invitacion.json";
const SHOTS = process.env.SHOTS || "capturas-invitacion";
fs.mkdirSync(SHOTS, { recursive: true });
const COURSE = process.env.COURSE || "html-desde-cero";

const results = [];
const check = (name, ok, extra = "") => {
  results.push({ name, ok });
  console.log(`${ok ? "OK  " : "FALLA"} ${name}${!ok && extra ? ` · ${extra}` : ""}`);
};
const visible = (page, text, timeout = 20000) =>
  page
    .getByText(text, { exact: false })
    .first()
    .waitFor({ timeout })
    .then(
      () => true,
      () => false,
    );

function totp(secretB32, offset = 0) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (const ch of secretB32.replace(/=+$/, ""))
    bits += alphabet.indexOf(ch).toString(2).padStart(5, "0");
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
    console.log(
      `  · ${r.url().replace(/.*rpc\//, "")} ${r.status()} ${body
        .replace(/"secret":"[A-Z2-7]+"/, '"secret":"…"')
        .replace(/otpauth[^"]*/, "…")
        .slice(0, 120)}`,
    );
  });
  // El enlace de acceso de Vercel deja una cookie que permite abrir la vista previa protegida.
  await page.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: "domcontentloaded" });
  return { context, page, errors };
}

async function login(page, email, password) {
  await page.goto(`${BASE}/auth`);
  await page.getByLabel("Correo electrónico").first().fill(email);
  await page.getByLabel("Contraseña", { exact: true }).fill(password);
  await page
    .getByRole("button", { name: /Ingresar/ })
    .last()
    .click();
  await page.waitForURL(/\/campus/, { timeout: 30000 }).catch(() => {});
}

async function passMfa(page, state) {
  if (!(await visible(page, "Verificación en dos pasos", 20000))) return false;
  const manual = page.getByText(/Clave manual:/);
  // La primera vez la clave aparece cuando la base termina de generarla.
  if (!state.secret) await manual.waitFor({ timeout: 20000 }).catch(() => {});
  if (await manual.count())
    state.secret = (await manual.innerText()).replace(/.*Clave manual:\s*/, "").trim();
  // Un código no se puede reutilizar: espera al siguiente intervalo de 30 s si hace falta.
  if (state.lastCode === totp(state.secret))
    await page.waitForTimeout((30 - (Math.floor(Date.now() / 1000) % 30) + 1) * 1000);
  state.lastCode = totp(state.secret);
  await page.getByLabel("Código de verificación").fill(state.lastCode);
  await page.getByRole("button", { name: "Verificar" }).click();
  return page
    .getByText("Verificación en dos pasos")
    .waitFor({ state: "detached", timeout: 45000 })
    .then(
      () => true,
      () => false,
    );
}


/** PNG de 1×1 y WAV de 0,1 s en silencio, generados aquí (no son material real). */
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
function wav() {
  const samples = 800, data = Buffer.alloc(samples * 2), h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8); h.write("fmt ", 12);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(8000, 24);
  h.writeUInt32LE(16000, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
}

(async () => {
  const browser = await chromium.launch();

  if (PHASE === "registro") {
    const ts = Date.now();
    const state = {
      ts,
      owner: { email: `propietario.prueba.${ts}@example.com`, password: crypto.randomBytes(12).toString("base64url") },
      teacher: { email: `docente.prueba.${ts}@example.com`, password: crypto.randomBytes(12).toString("base64url") },
    };
    const { page, context } = await newPage(browser);
    await page.goto(`${BASE}/auth`);
    await page.getByRole("tab", { name: "Crear cuenta" }).click();
    await page.getByLabel("Nombre completo").fill("Propietario de prueba");
    await page.locator("#signup-email").fill(state.owner.email);
    await page.locator("#signup-password").fill(state.owner.password);
    await page.getByRole("button", { name: /Crear mi cuenta/ }).last().click();
    check("Crear cuenta (propietario)", await page.waitForURL(/\/inscribirme/, { timeout: 30000 }).then(() => true, () => false));
    await context.close();
    fs.writeFileSync(STATE, JSON.stringify(state));
  }

  if (PHASE === "panel") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const owner = await newPage(browser);
    const page = owner.page;
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/docentes`);
    check("Propietario entra al panel con doble factor", await passMfa(page, state));
    check("Docentes: aparece «Invitar a un docente»", await visible(page, "Invitar a un docente", 60000));
    await page.locator('input[name="invitar-nombre"]').fill("Docente de prueba");
    await page.locator('input[name="invitar-correo"]').fill(state.teacher.email);
    await page.locator(`input[name="invitar-area"][value="course:${COURSE}"]`).check();
    await page.locator('button[name="crear-invitacion"]').click();
    const linkBox = page.locator("[data-invitation-link] [data-link]");
    const gotLink = await linkBox.waitFor({ timeout: 30000 }).then(() => true, () => false);
    const link = gotLink ? (await linkBox.innerText()).trim() : "";
    check("Se crea el enlace de invitación", /\/admin\/invitacion\?codigo=/.test(link), link.slice(0, 60));
    check("Botón de WhatsApp con el enlace", (await page.locator('a[href^="https://wa.me/?text="]').count()) === 1);
    const mailto = (await page.locator("a[data-mailto]").getAttribute("href").catch(() => "")) || "";
    check("Botón de correo con el destinatario y el enlace", mailto.startsWith(`mailto:${encodeURIComponent(state.teacher.email)}`) && mailto.includes(encodeURIComponent("/admin/invitacion?codigo=")));
    check("La invitación figura como pendiente", await page.locator('[data-invitation-status="pendiente"]').first().isVisible().catch(() => false));
    await page.screenshot({ path: `${SHOTS}/invitacion-creada.png`, fullPage: true });

    // El docente abre el enlace en otro navegador.
    const t = await newPage(browser);
    const tp = t.page;
    const shareJoin = link.includes("?") ? "&" : "?";
    await tp.goto(`${link}${shareJoin}_vercel_share=${SHARE}`);
    check("Docente: el enlace muestra su nombre y su área", await visible(tp, "Docente de prueba", 30000) && (await tp.locator('[data-invitation-state="pendiente"]').count()) === 1);
    await tp.locator('input[name="password"]').fill(state.teacher.password);
    await tp.locator('button[name="enviar-invitacion"]').click();
    const landed = await tp.waitForURL(/\/admin(\?|$)/, { timeout: 45000 }).then(() => true, () => false);
    check("Docente: crea su cuenta, acepta y entra al panel", landed, tp.url());
    const tstate = { secret: null, lastCode: null };
    check("Docente: configura su doble factor", await passMfa(tp, tstate));
    check("Docente: ve «Material y videos» y «Mi perfil docente»", await visible(tp, "Material y videos", 30000) && await visible(tp, "Mi perfil docente"));
    check("Docente: no ve Inscripciones ni Configuración", (await tp.getByRole("link", { name: "Inscripciones" }).count()) === 0 && (await tp.getByRole("link", { name: "Configuración" }).count()) === 0);

    // Perfil.
    await tp.goto(`${BASE}/admin/perfil`);
    await tp.locator('textarea[name="perfil-presentacion"]').waitFor({ timeout: 60000 });
    await tp.locator('textarea[name="perfil-presentacion"]').fill(`Presentación de prueba ${state.ts}`);
    await tp.locator('input[name="perfil-foto"]').setInputFiles({ name: "foto-prueba.png", mimeType: "image/png", buffer: PNG });
    check("Perfil: sube la foto", await visible(tp, "Foto subido", 60000));
    await tp.locator('input[name="perfil-audio"]').setInputFiles({ name: "voz-prueba.wav", mimeType: "audio/wav", buffer: wav() });
    check("Perfil: sube el audio", await visible(tp, "Audio subido", 60000));
    await tp.locator('button[name="guardar-perfil"]').click();
    check("Perfil: guardar", await visible(tp, "Perfil guardado.", 30000));
    await tp.reload();
    await tp.locator('textarea[name="perfil-presentacion"]').waitFor({ timeout: 60000 });
    await tp.waitForTimeout(3000);
    check("Perfil: al volver sigue la presentación, la foto y el audio",
      (await tp.locator('textarea[name="perfil-presentacion"]').inputValue()).includes(String(state.ts))
      && await tp.locator("[data-photo]").waitFor({ timeout: 30000 }).then(() => true, () => false)
      && await tp.locator("[data-audio]").waitFor({ timeout: 30000 }).then(() => true, () => false));
    await tp.screenshot({ path: `${SHOTS}/perfil-docente.png`, fullPage: true });

    // Material y videos: solo su curso; un video en borrador que luego se quita.
    await tp.goto(`${BASE}/admin/material`);
    const areaSel = tp.locator('select[name="material-area"]');
    await areaSel.waitFor({ timeout: 60000 });
    check("Material: solo aparece su curso", (await areaSel.locator("option").count()) === 1 && (await areaSel.inputValue()) === `course:${COURSE}`);
    const part = tp.locator('[data-part="bienvenida"]');
    await part.locator("summary").click();
    await part.locator('input[name="clase-video-url"]').fill("https://www.youtube.com/watch?v=prueba-borrador");
    await part.locator('button[name="guardar-video"]').click();
    check("Material: guarda el video (en borrador) de la clase 00", await visible(tp, "Video guardado.", 30000) && await visible(tp, "Video en borrador", 10000));
    check("Material: ve el cargador de PDF de esa clase", await part.getByText("Material de esta clase").isVisible());
    await part.getByRole("button", { name: "Quitar video" }).click();
    check("Material: quita el video de prueba", await visible(tp, "Video quitado.", 30000));

    // Gestión académica: edita las clases de su curso como el propietario (solo el temario).
    await tp.goto(`${BASE}/admin/academico`);
    check("Gestión académica: ve solo su curso", await tp.locator("[data-teacher-items] li").first().waitFor({ timeout: 60000 }).then(() => true, () => false) && (await tp.locator("[data-teacher-items] li").count()) === 1);
    await tp.getByRole("link", { name: "Editar clases" }).click();
    await tp.locator("[data-teacher-note]").waitFor({ timeout: 60000 }).catch(() => {});
    check("Editor: no ve «Publicado» ni el nombre (son del propietario)", (await tp.getByLabel("Publicado").count()) === 0 && (await tp.getByLabel("Nombre", { exact: true }).count()) === 0);
    const firstClass = tp.locator("li button[aria-current]").first();
    await firstClass.click();
    await tp.getByRole("region", { name: "Clase seleccionada" }).getByRole("tab", { name: "Video" }).click();
    const testVideo = `https://www.youtube.com/watch?v=prueba-docente-${state.ts}`;
    await tp.getByRole("region", { name: "Clase seleccionada" }).locator('input[name="video-url"]').fill(testVideo);
    await tp.getByRole("button", { name: "Publicar cambios" }).click();
    check("Editor: el docente publica el cambio de su clase", await visible(tp, "Cambios publicados en la base de datos", 30000));
    await tp.reload();
    await tp.locator("li button[aria-current]").first().waitFor({ timeout: 60000 });
    await tp.locator("li button[aria-current]").first().click();
    await tp.getByRole("region", { name: "Clase seleccionada" }).getByRole("tab", { name: "Video" }).click();
    check("Editor: al volver sigue el cambio guardado", (await tp.getByRole("region", { name: "Clase seleccionada" }).locator('input[name="video-url"]').inputValue()) === testVideo);
    await tp.goto(`${BASE}/admin/academico/course/react-fundamentos`);
    check("Editor: un curso de otra área no se abre", await visible(tp, "no es de tu área", 30000));

    // El mismo enlace no sirve otra vez; el propietario la ve aceptada.
    const again = await newPage(browser);
    await again.page.goto(`${link}${shareJoin}_vercel_share=${SHARE}`);
    check("El enlace usado ya no sirve", await again.page.locator('[data-invitation-state="aceptada"]').waitFor({ timeout: 30000 }).then(() => true, () => false));
    await page.reload();
    check("Propietario: la invitación figura como aceptada", await page.locator('[data-invitation-status="aceptada"]').first().waitFor({ timeout: 60000 }).then(() => true, () => false));
    check("Propietario: el docente figura con su área", await visible(page, "Docentes con acceso") && await visible(page, state.teacher.email, 30000));

    const errs = [...owner.errors, ...t.errors];
    if (errs.length) console.log("Errores de página:", errs.slice(0, 3).join(" | "));
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} OK`);
  process.exit(failed ? 1 : 0);
})();
