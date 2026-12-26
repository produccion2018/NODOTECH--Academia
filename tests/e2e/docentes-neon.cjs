/**
 * Prueba REAL de docentes por área en la vista previa de Vercel con la base Neon.
 * Fase "registro": crea propietario, docente y dos estudiantes (uno de JavaScript, otro de React).
 * (Entre fases se asigna el rol admin al propietario con SQL.)
 * Fase "panel": el propietario asigna al docente solo JavaScript; el docente entra con su cuenta y su
 *   código, ve solo su área, no entra a secciones de propietarios ni ve datos de React aunque escriba la
 *   dirección; al final el propietario le quita el acceso.
 *
 * Uso: BASE=https://<vista-previa> SHARE=<token _vercel_share> PHASE=registro|panel node docentes-neon.cjs
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-docentes.json";
const SHOTS = process.env.SHOTS || "capturas-docentes";
fs.mkdirSync(SHOTS, { recursive: true });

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

async function newPage(browser, width = 1280) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: "domcontentloaded" });
  return { context, page };
}

async function login(page, email, password) {
  await page.goto(`${BASE}/auth`);
  await page.getByLabel("Correo electrónico").first().fill(email);
  await page.locator("#login-password").fill(password);
  await page.getByRole("button", { name: /Ingresar/ }).last().click();
  await page.waitForURL(/\/campus|\/inscribirme/, { timeout: 30000 }).catch(() => {});
}

async function passMfa(page, who) {
  if (!(await visible(page, "Verificación en dos pasos", 20000))) return false;
  const manual = page.getByText(/Clave manual:/);
  if (!who.secret) await manual.waitFor({ timeout: 20000 }).catch(() => {});
  if (await manual.count()) who.secret = (await manual.innerText()).replace(/.*Clave manual:\s*/, "").trim();
  if (who.lastCode === totp(who.secret)) await page.waitForTimeout((30 - (Math.floor(Date.now() / 1000) % 30) + 1) * 1000);
  who.lastCode = totp(who.secret);
  await page.getByLabel("Código de verificación").fill(who.lastCode);
  await page.getByRole("button", { name: "Verificar" }).click();
  return page.getByText("Verificación en dos pasos").waitFor({ state: "detached", timeout: 45000 }).then(() => true, () => false);
}

(async () => {
  const browser = await chromium.launch();

  if (PHASE === "registro") {
    const ts = Date.now();
    const pw = () => crypto.randomBytes(12).toString("base64url");
    const state = {
      owner: { email: `propietario.prueba.${ts}@example.com`, password: pw(), name: "Propietario de prueba" },
      teacher: { email: `docente.prueba.${ts}@example.com`, password: pw(), name: "Docente de prueba" },
      js: { email: `estudiante.js.${ts}@example.com`, password: pw(), name: `Alumna JS ${ts % 10000}`, course: "javascript-desde-cero" },
      react: { email: `estudiante.react.${ts}@example.com`, password: pw(), name: `Alumno React ${ts % 10000}`, course: "react-fundamentos" },
    };
    for (const who of ["owner", "teacher", "js", "react"]) {
      const { page, context } = await newPage(browser);
      await page.goto(`${BASE}/auth`);
      await page.getByRole("tab", { name: "Crear cuenta" }).click();
      await page.getByLabel("Nombre completo").fill(state[who].name);
      await page.locator("#signup-email").fill(state[who].email);
      await page.locator("#signup-password").fill(state[who].password);
      if (who === "owner") {
        // Ojito: muestra y vuelve a ocultar la contraseña.
        await page.getByRole("button", { name: "Mostrar contraseña" }).click();
        const shown = (await page.locator("#signup-password").getAttribute("type")) === "text";
        await page.getByRole("button", { name: "Ocultar contraseña" }).click();
        const hidden = (await page.locator("#signup-password").getAttribute("type")) === "password";
        check("El ojito muestra y oculta la contraseña", shown && hidden);
      }
      await page.getByRole("button", { name: /Crear mi cuenta/ }).last().click();
      const ok = await page.waitForURL(/\/inscribirme/, { timeout: 30000 }).then(() => true, () => false);
      check(`Crear cuenta (${who})`, ok);
      if ((who === "js" || who === "react") && ok) {
        const s = state[who];
        await page.goto(`${BASE}/inscribirme?type=course&item=${s.course}`);
        await page.getByLabel("Nombre completo").fill(s.name);
        await page.getByLabel("Número de documento").fill(String(1000000000 + crypto.randomInt(0, 899999999)));
        await page.getByLabel("Fecha de expedición").fill("2015-01-15");
        await page.locator("#e-issue").click();
        await page.getByRole("option", { name: /Cartagena/ }).first().click();
        await page.getByLabel("Fecha de nacimiento").fill("2000-01-01");
        await page.getByLabel("Teléfono").fill("3000000000");
        await page.locator("#e-email").fill(s.email);
        await page.getByLabel("Barrio o corregimiento").fill("Centro");
        await page.locator("#e-file").setInputFiles({ name: "soporte-prueba.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n% prueba\n%%EOF") });
        await page.getByRole("checkbox").first().click();
        await page.getByRole("button", { name: "Enviar solicitud" }).click();
        check(`Solicitud de ${who === "js" ? "JavaScript" : "React"} guardada`, await visible(page, "Solicitud enviada", 30000));
      }
      await context.close();
    }
    fs.writeFileSync(STATE, JSON.stringify(state));
  }

  if (PHASE === "panel") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));

    // 1. Propietario asigna al docente solo JavaScript.
    const own = await newPage(browser);
    await login(own.page, state.owner.email, state.owner.password);
    await own.page.goto(`${BASE}/admin`);
    check("Propietario pasa el doble factor", await passMfa(own.page, state.owner));
    // Pedido de Mauro (23/12): el sitio público no muestra ningún acceso al panel.
    check("El sitio público no muestra acceso al panel al propietario", await (async () => {
      await own.page.goto(`${BASE}/`);
      await own.page.waitForTimeout(3000);
      return (await own.page.locator('a[href^="/admin"]').count()) === 0;
    })());
    await own.page.goto(`${BASE}/admin/docentes`);
    check("Sección Docentes carga", await visible(own.page, "Docentes con acceso"));
    await own.page.locator("#docente-correo").fill("no.existe.prueba@example.com");
    await own.page.getByLabel("Curso · JavaScript desde cero").check();
    await own.page.getByRole("button", { name: "Guardar docente" }).click();
    check("Correo sin cuenta: avisa que el docente debe crearla primero", await visible(own.page, "Todavía no hay una cuenta con ese correo"));
    await own.page.locator("#docente-correo").fill(state.teacher.email);
    await own.page.getByRole("button", { name: "Guardar docente" }).click();
    check("Asignar docente a JavaScript", await visible(own.page, "El docente ya puede entrar"));
    await own.page.reload();
    check("El docente aparece en la lista después de recargar", await visible(own.page, state.teacher.email));
    await own.page.screenshot({ path: `${SHOTS}/1-docentes.png`, fullPage: true });

    // 2. Docente entra con su cuenta.
    const tea = await newPage(browser);
    await login(tea.page, state.teacher.email, state.teacher.password);
    await tea.page.goto(`${BASE}/`);
    check("El sitio público no muestra acceso al panel al docente", (await tea.page.locator('a[href^="/admin"]').count()) === 0);
    await tea.page.goto(`${BASE}/admin`);
    check("El docente configura y pasa su propio doble factor", await passMfa(tea.page, state.teacher));
    check("Dice Panel docente", await visible(tea.page, "Panel docente"));
    check("Resumen muestra su área (JavaScript)", await visible(tea.page, "Curso · JavaScript"));
    const nav = await tea.page.locator("nav").last().innerText().catch(() => "");
    check("El menú del docente no tiene secciones de propietarios", !/Inscripciones|Certificados|Correos|Configuración|Gestión académica|Docentes\b/.test(nav), nav.replace(/\n/g, " | "));
    await tea.page.screenshot({ path: `${SHOTS}/2-resumen-docente.png`, fullPage: true });

    await tea.page.goto(`${BASE}/admin/estudiantes`);
    check("Ve a la estudiante de su área", await visible(tea.page, state.js.name));
    check("No ve al estudiante de otra área", !(await visible(tea.page, state.react.name, 4000)));
    await tea.page.screenshot({ path: `${SHOTS}/3-estudiantes-docente.png`, fullPage: true });

    await tea.page.goto(`${BASE}/admin/repasos`);
    await visible(tea.page, "Repasos antes de cada clase");
    const opts = await tea.page.locator("#programa-repaso option").allInnerTexts();
    check("Repasos: solo puede elegir su área", opts.length === 1 && /JavaScript/.test(opts[0] ?? ""), opts.join(" | "));

    for (const path of ["/admin/inscripciones", "/admin/docentes", "/admin/correos", "/admin/configuracion", "/admin/certificados"]) {
      await tea.page.goto(`${BASE}${path}`);
      check(`Escribiendo la dirección ${path} no entra`, await visible(tea.page, "Sección solo para propietarios"));
    }
    // Gestión académica: solo sus cursos (desde el 26/12 el docente edita las clases de su área).
    await tea.page.goto(`${BASE}/admin/academico/course/react-fundamentos`);
    check("Gestión académica: un curso de otra área no se abre", await visible(tea.page, "no es de tu área"));

    // 3. Estudiante no entra al panel.
    const stu = await newPage(browser);
    await login(stu.page, state.js.email, state.js.password);
    await stu.page.goto(`${BASE}/admin`);
    check("Una estudiante no entra al panel", await visible(stu.page, "Acceso solo para propietarios y docentes"));
    await stu.page.goto(`${BASE}/`);
    check("Una estudiante no ve el botón Panel", !(await stu.page.getByRole("link", { name: "Panel", exact: true }).first().waitFor({ timeout: 5000 }).then(() => true, () => false)));

    // 4. Propietario quita el acceso y el docente ya no entra.
    await own.page.goto(`${BASE}/admin/docentes`);
    await visible(own.page, state.teacher.email);
    await own.page.getByRole("button", { name: "Quitar acceso" }).first().click();
    check("Quitar acceso al docente", await visible(own.page, "ya no tiene acceso de docente"));
    const tea2 = await newPage(browser);
    await login(tea2.page, state.teacher.email, state.teacher.password);
    await tea2.page.goto(`${BASE}/admin`);
    check("Sin acceso, el docente ya no entra al panel", await visible(tea2.page, "Acceso solo para propietarios y docentes"));

    // 5. Celular: el menú público no muestra acceso al panel.
    const mob = await newPage(browser, 390);
    await login(mob.page, state.owner.email, state.owner.password);
    await mob.page.goto(`${BASE}/`);
    await mob.page.getByRole("button", { name: "Abrir menú" }).click();
    await mob.page.waitForTimeout(1500);
    check("En celular el menú público no muestra acceso al panel", (await mob.page.locator('#menu-movil a[href^="/admin"]').count()) === 0);
    await mob.page.screenshot({ path: `${SHOTS}/4-menu-celular.png` });

    fs.writeFileSync(STATE, JSON.stringify(state));
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} OK`);
  process.exit(failed ? 1 : 0);
})();
