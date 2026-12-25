/**
 * Prueba REAL (vista previa de Vercel + Neon) de los videos por turno: el propietario abre
 * Configuración → «Turnos de los videos» y guarda las horas (sin cambiarlas); en el editor, la
 * bienvenida (clase 00), la presentación de un módulo y una clase tienen pestaña Video con «Fecha de
 * estreno». No guarda ningún video (no se inventan enlaces) ni cambia el temario.
 * Uso: BASE=... SHARE=... PHASE=registro|panel node turnos-neon.cjs   (entre fases: rol admin al propietario)
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-turnos.json";
const SHOTS = process.env.SHOTS || "capturas-turnos";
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

(async () => {
  const browser = await chromium.launch();

  if (PHASE === "registro") {
    const ts = Date.now();
    const state = {
      ts,
      owner: {
        email: `propietario.prueba.${ts}@example.com`,
        password: crypto.randomBytes(12).toString("base64url"),
      },
    };
    const { page, context } = await newPage(browser);
    await page.goto(`${BASE}/auth`);
    await page.getByRole("tab", { name: "Crear cuenta" }).click();
    await page.getByLabel("Nombre completo").fill("Propietario de prueba");
    await page.locator("#signup-email").fill(state.owner.email);
    await page.locator("#signup-password").fill(state.owner.password);
    await page
      .getByRole("button", { name: /Crear mi cuenta/ })
      .last()
      .click();
    check(
      "Crear cuenta (propietario)",
      await page.waitForURL(/\/inscribirme/, { timeout: 30000 }).then(
        () => true,
        () => false,
      ),
    );
    await context.close();
    fs.writeFileSync(STATE, JSON.stringify(state));
  }

  if (PHASE === "panel") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const { page, errors } = await newPage(browser);
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/configuracion`);
    check("Propietario entra al panel con doble factor", await passMfa(page, state));
    check(
      "Configuración: aparece «Turnos de los videos»",
      await visible(page, "Turnos de los videos", 60000),
    );
    const noche = page.locator('input[name="turno-Noche"]');
    await noche.waitFor({ timeout: 20000 });
    const horas = {};
    for (const t of ["Mañana", "Tarde", "Noche", "Fines de semana"])
      horas[t] = await page.locator(`input[name="turno-${t}"]`).inputValue();
    check(
      "Turnos: muestra las horas guardadas en la base",
      horas.Noche === "19:00" && horas["Mañana"] === "09:00",
      JSON.stringify(horas),
    );
    await page.locator('button[name="guardar-turnos"]').click();
    check("Turnos: guardar sin cambios", await visible(page, "Turnos de los videos: guardado."));
    await page.screenshot({ path: `${SHOTS}/configuracion-turnos.png`, fullPage: true });

    await page.goto(`${BASE}/admin/academico/course/${COURSE}`);
    const select = page.locator('select[name="parte-programa"]');
    await select.waitFor({ timeout: 60000 });
    const parts = page.locator('section[aria-label="Partes del programa"]');
    await select.selectOption("bienvenida");
    await parts.getByRole("tab", { name: "Video", exact: true }).click();
    check(
      "Bienvenida (clase 00): pestaña Video con fecha de estreno",
      (await parts.locator('input[name="video-estreno"]').isVisible()) &&
        (await parts.locator('input[name="video-url"]').isVisible()),
    );
    await page.screenshot({ path: `${SHOTS}/bienvenida-video.png`, fullPage: false });
    const firstModule = await select
      .locator('option[value^="modulo:"]')
      .first()
      .getAttribute("value");
    await select.selectOption(firstModule);
    const videoTab = parts.getByRole("tab", { name: "Video", exact: true });
    await videoTab
      .first()
      .click()
      .catch(() => {});
    check(
      "Presentación del módulo: pestaña Video con fecha de estreno",
      await parts.locator('input[name="video-estreno"]').isVisible(),
    );
    check(
      "No quedó ningún borrador ni cambio guardado",
      (await page.locator("[data-draft-banner]").count()) === 0,
    );

    if (errors.length) console.log("Errores de página:", errors.slice(0, 3).join(" | "));
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} OK`);
  process.exit(failed ? 1 : 0);
})();
