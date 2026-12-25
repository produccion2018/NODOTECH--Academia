/**
 * Prueba REAL (vista previa + Neon) del material generado y cargado con scripts/carga/cargar-material.mjs:
 * un estudiante aprobado ve en su aula los PDF de bienvenida, introducción, módulo y clase; el visor los
 * abre y la descarga trae un PDF entero. Un visitante sin inscripción no ve la sección.
 * Uso: BASE=... SHARE=... PHASE=registro|aula node material-cargado-neon.cjs (entre fases: rol admin al propietario)
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-material-cargado.json";
const SHOTS = process.env.SHOTS || "capturas-material-cargado";
fs.mkdirSync(SHOTS, { recursive: true });
const COURSE = process.env.COURSE || "html-desde-cero";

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



async function download(page, button) {
  const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), button.click()]);
  return fs.readFileSync(await dl.path());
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
        check("Solicitud de inscripción guardada", await visible(page, "Solicitud enviada", 30000));
      }
      await context.close();
    }
    fs.writeFileSync(STATE, JSON.stringify(state));
  }

  if (PHASE === "aula") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const { page } = await newPage(browser);
    const stu = await newPage(browser);
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/inscripciones`);
    check("Propietario entra al panel con doble factor", await passMfa(page, state));
    await page.getByRole("button", { name: "Ver ficha" }).first().click();
    await page.getByRole("button", { name: "Aprobar" }).first().click();
    check("Aprobar la inscripción del estudiante", await visible(page, "Inscripción aprobada"));

    await login(stu.page, state.student.email, state.student.password);
    await stu.page.goto(`${BASE}/campus/course/${COURSE}`);
    await stu.page.locator(`a[href^="/campus/course/${COURSE}/"]`).first().waitFor({ timeout: 40000 }).catch(() => {});
    const intro = stu.page.locator("[data-program-intro]");
    await intro.locator("[data-class-materials]").first().waitFor({ timeout: 40000 }).catch(() => {});
    check("Aula: «Para empezar» lista los PDF de bienvenida e introducción", (await intro.locator("[data-material]").count()) >= 2);
    const firstIntro = intro.locator("[data-material]").first();
    await firstIntro.getByRole("button", { name: "Ver" }).click();
    check("Aula: «Para empezar» incluye el temario numerado", (await intro.locator("[data-material]").count()) >= 3 && /temario/i.test(await intro.innerText().catch(() => "")));
    check("Aula: el visor abre el PDF de bienvenida", await visible(stu.page, "Hoja 1 de", 90000));
    const welcome = await download(stu.page, firstIntro.getByRole("button", { name: "Descargar" }));
    check("Aula: descargar la bienvenida trae un PDF", welcome.subarray(0, 5).toString() === "%PDF-" && welcome.length > 10000, String(welcome.length));
    const mod = stu.page.locator("[data-module-start] [data-material]").first();
    await mod.waitFor({ timeout: 30000 }).catch(() => {});
    check("Aula: cada módulo muestra el PDF de su presentación", (await mod.count()) === 1 && (await stu.page.locator("[data-module-start]").count()) >= 1);
    await stu.page.screenshot({ path: `${SHOTS}/1-aula.png`, fullPage: true });

    const href = await stu.page.locator(`a[href^="/campus/course/${COURSE}/"]`).first().getAttribute("href");
    await stu.page.goto(`${BASE}${href}`);
    const cls = stu.page.locator("[data-class-materials] [data-material]");
    await cls.first().waitFor({ timeout: 40000 }).catch(() => {});
    check("Clase: diapositivas y guía de estudio en PDF", (await cls.count()) >= 2, String(await cls.count()));
    await cls.first().getByRole("button", { name: "Ver" }).click();
    check("Clase: el visor abre las diapositivas", await visible(stu.page, "Hoja 1 de", 90000));
    const slides = await download(stu.page, cls.first().getByRole("button", { name: "Descargar" }));
    check("Clase: la descarga es un PDF entero", slides.subarray(0, 5).toString() === "%PDF-" && slides.subarray(-8).toString().includes("EOF"));
    await stu.page.screenshot({ path: `${SHOTS}/2-clase.png`, fullPage: true });

    const anon = await newPage(browser);
    await anon.page.goto(`${BASE}/campus/course/${COURSE}`);
    await anon.page.waitForTimeout(8000);
    check("Sin iniciar sesión no se ven los PDF", (await anon.page.locator("[data-material]").count()) === 0);
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} OK`);
  process.exit(failed ? 1 : 0);
})();
