/**
 * Prueba REAL de la vista previa de Vercel con la base Neon (sin datos simulados).
 * Fase "registro": crea una cuenta de propietario y una de estudiante, y el estudiante envía su solicitud
 *   con un soporte de residencia en PDF.
 * (Entre fases se asigna el rol admin a la cuenta de propietario con SQL, como indica el informe.)
 * Fase "panel": doble factor del propietario, aprobación, edición desde el panel, recarga, salir y volver
 *   a entrar, otra sesión anónima (sitio público) y la sesión del estudiante (aula y evaluación).
 *
 * Uso: BASE=https://<vista-previa> SHARE=<token _vercel_share> PHASE=registro|panel node vista-previa-neon.cjs
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-prueba.json";
const SHOTS = process.env.SHOTS || "capturas";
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

(async () => {
  const browser = await chromium.launch();
  const COURSE = "javascript-desde-cero";

  if (PHASE === "registro") {
    const ts = Date.now();
    const state = {
      owner: { email: `propietario.prueba.${ts}@example.com`, password: crypto.randomBytes(12).toString("base64url") },
      student: { email: `estudiante.prueba.${ts}@example.com`, password: crypto.randomBytes(12).toString("base64url") },
      other: { email: `otra.cuenta.prueba.${ts}@example.com`, password: crypto.randomBytes(12).toString("base64url") },
      // Documento aleatorio de prueba: cada documento admite una sola inscripción para siempre.
      doc: String(1000000000 + crypto.randomInt(0, 899999999)),
    };
    const fillEnrollment = async (page, email, doc) => {
      await page.goto(`${BASE}/inscribirme?type=course&item=${COURSE}`);
      await page.getByLabel("Nombre completo").fill("Estudiante de prueba");
      await page.getByLabel("Número de documento").fill(doc);
      await page.getByLabel("Fecha de expedición").fill("2015-01-15");
      await page.locator("#e-issue").click();
      await page.getByRole("option", { name: /Cartagena/ }).first().click();
      await page.getByLabel("Fecha de nacimiento").fill("2000-01-01");
      await page.getByLabel("Teléfono").fill("3000000000");
      await page.locator("#e-email").fill(email);
      await page.getByLabel("Barrio o corregimiento").fill("Centro");
      await page.locator("#e-file").setInputFiles({ name: "soporte-prueba.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n% documento de prueba automática\n%%EOF") });
      await page.getByRole("checkbox").first().click();
      await page.getByRole("button", { name: "Enviar solicitud" }).click();
    };
    for (const who of ["owner", "student", "other"]) {
      const { page, context } = await newPage(browser);
      await page.goto(`${BASE}/auth`);
      await page.getByRole("tab", { name: "Crear cuenta" }).click();
      await page.getByLabel("Nombre completo").fill(who === "owner" ? "Propietario de prueba" : "Estudiante de prueba");
      await page.locator("#signup-email").fill(state[who].email);
      await page.locator("#signup-password").fill(state[who].password);
      await page.getByRole("button", { name: /Crear mi cuenta/ }).last().click();
      const ok = await page.waitForURL(/\/inscribirme/, { timeout: 30000 }).then(() => true, () => false);
      check(`Crear cuenta (${who === "owner" ? "propietario" : who === "student" ? "estudiante" : "otra cuenta"}) en Neon Auth`, ok, await page.locator("[role=status]").first().innerText().catch(() => page.url()));
      if (who === "student" && ok) {
        await fillEnrollment(page, state.student.email, state.doc);
        check("Solicitud de inscripción con soporte PDF guardada", await visible(page, "Solicitud enviada", 30000), await page.locator("[role=alert]").first().innerText().catch(() => ""));
        await page.screenshot({ path: `${SHOTS}/1-solicitud.png` });
        await page.goto(`${BASE}/inscribirme?type=course&item=react-fundamentos`);
        check("La misma cuenta no puede pedir otro curso (caso 1)", await visible(page, "Ya tienes una solicitud registrada", 20000));
      }
      if (who === "other" && ok) {
        const variant = `${state.doc.slice(0, 1)}.${state.doc.slice(1, 4)}.${state.doc.slice(4, 7)} ${state.doc.slice(7)}`;
        await fillEnrollment(page, state.other.email, variant);
        check("Otra cuenta con el mismo documento (con puntos y espacios) queda rechazada (casos 3 y 9)", await visible(page, "una sola inscripción", 30000), await page.locator("[role=alert]").first().innerText().catch(() => ""));
        await page.screenshot({ path: `${SHOTS}/1b-documento-repetido.png` });
      }
      await context.close();
    }
    fs.writeFileSync(STATE, JSON.stringify(state));
  }

  if (PHASE === "panel") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const stamp = new Date().toISOString().slice(11, 16);
    const edited = `JavaScript desde cero (prueba real ${stamp})`;

    // 1. Propietario: doble factor y aprobación
    let { page, context, errors } = await newPage(browser);
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin`);
    const mfaOk = await passMfa(page, state);
    if (!mfaOk) await page.screenshot({ path: `${SHOTS}/0-doble-factor.png` });
    check(
      "Propietario debe pasar el doble factor (configuración con QR)",
      mfaOk,
      await page.locator(".text-destructive, [role=alert]").first().innerText({ timeout: 2000 }).catch(() => "sin mensaje de error"),
    );
    check("Panel visible después del doble factor", await visible(page, "Panel de propietarios"));
    await page.goto(`${BASE}/admin/inscripciones`);
    check("La solicitud del estudiante aparece en el panel", await visible(page, "JavaScript"));
    await page.getByRole("button", { name: "Aprobar" }).first().click();
    check("Aprobar la inscripción", await visible(page, "Inscripción aprobada"));
    await page.getByRole("button", { name: "todas" }).click().catch(() => {});
    await page.getByRole("button", { name: "Ver ficha" }).first().click().catch(() => {});
    check("La ficha muestra el documento enmascarado", await visible(page, `****${state.doc.slice(-4)}`));
    check("La ficha no muestra el número completo", !(await page.getByText(state.doc).count()));
    await page.goto(`${BASE}/admin`);
    check("Inicio del panel con indicadores de la base", await visible(page, "Certificados emitidos") && !(await visible(page, "No se pudieron leer los indicadores", 3000)));
    await page.goto(`${BASE}/admin/correos`);
    check("El registro de correos muestra el aviso de la solicitud", await visible(page, "Recibimos tu solicitud"));
    await page.screenshot({ path: `${SHOTS}/1c-correos.png` });
    for (const [path, text] of [["/admin/repasos", "Repasos guardados"], ["/admin/trabajos", "Trabajos finales"], ["/admin/certificados", "Firmas"], ["/admin/configuracion", "Correos de propietarios"]]) {
      await page.goto(`${BASE}${path}`);
      check(`Sección ${path} carga desde la base`, await visible(page, text) && !(await page.locator(".text-destructive").count()), await page.locator(".text-destructive").first().innerText().catch(() => ""));
    }

    // 2. Editar desde el panel y guardar
    await page.goto(`${BASE}/admin/academico/course/${COURSE}`);
    const name = page.getByLabel("Nombre", { exact: true });
    await name.waitFor({ timeout: 20000 });
    state.originalTitle = state.originalTitle || (await name.inputValue());
    await name.fill(edited);
    await page.getByRole("button", { name: "Publicar cambios" }).click();
    check("Guardar desde el panel", await visible(page, "Cambios publicados en la base de datos"));
    await page.screenshot({ path: `${SHOTS}/2-panel-guardado.png` });

    // 3. Recargar
    await page.reload();
    await page.getByLabel("Nombre", { exact: true }).waitFor({ timeout: 20000 });
    check("Después de recargar sigue el cambio", (await page.getByLabel("Nombre", { exact: true }).inputValue()) === edited);

    // 4. Salir y volver a entrar (pide doble factor otra vez)
    await page.getByRole("button", { name: "Salir" }).first().click();
    await page.waitForURL((u) => new URL(u).pathname === "/", { timeout: 20000 }).catch(() => {});
    await context.close();
    ({ page, context, errors } = await newPage(browser));
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/academico/course/${COURSE}`);
    check("Al volver a entrar pide el doble factor de nuevo", await passMfa(page, state));
    await page.getByLabel("Nombre", { exact: true }).waitFor({ timeout: 20000 });
    check("En otra sesión del propietario sigue el cambio", (await page.getByLabel("Nombre", { exact: true }).inputValue()) === edited);

    // 5. Visitante sin sesión (otro dispositivo): sitio público
    const anon = await newPage(browser);
    await anon.page.goto(`${BASE}/cursos/${COURSE}`);
    check("El sitio público muestra el cambio (visitante sin sesión)", await visible(anon.page, edited));
    await anon.page.screenshot({ path: `${SHOTS}/3-sitio-publico.png` });
    await anon.page.goto(`${BASE}/admin`);
    check("El visitante sin sesión no ve el panel", !(await visible(anon.page, "Gestión académica", 5000)) || (await visible(anon.page, "Acceso solo para propietarios", 5000)));
    await anon.context.close();

    // 6. Estudiante: aula y evaluación corregida por la base
    const stu = await newPage(browser);
    await login(stu.page, state.student.email, state.student.password);
    await stu.page.goto(`${BASE}/admin`);
    check("El estudiante no entra al panel", await visible(stu.page, "Acceso solo para propietarios"));
    await stu.page.goto(`${BASE}/campus/course/${COURSE}`);
    check("El aula del estudiante muestra el cambio", await visible(stu.page, edited));
    await stu.page.screenshot({ path: `${SHOTS}/4-aula.png` });
    await stu.page.locator(`a[href*="/campus/course/${COURSE}/"]`).first().click();
    await stu.page.getByRole("tab", { name: /Práctica/ }).click().catch(() => {});
    const radios = stu.page.locator('fieldset input[type="radio"]');
    const n = await radios.count();
    for (let i = 0; i < n; i += 2) await radios.nth(i).check().catch(() => {});
    await stu.page.getByRole("button", { name: "Corregir" }).click().catch(() => {});
    check("La evaluación la corrige y guarda la base", await visible(stu.page, "Nota calculada y guardada"), await stu.page.locator("[role=alert]").first().innerText().catch(() => ""));
    await stu.page.screenshot({ path: `${SHOTS}/5-evaluacion.png` });
    await stu.page.goto(`${BASE}/campus/course/${COURSE}`);
    await visible(stu.page, "Trabajo final y certificado", 30000);
    await stu.page.screenshot({ path: `${SHOTS}/6-trabajo-final.png`, fullPage: true });
    await stu.page.getByLabel("Título del trabajo").fill("Trabajo final de prueba automática");
    await stu.page.getByLabel("Enlace al repositorio").fill("https://github.com/ejemplo/prueba");
    await stu.page.getByRole("button", { name: "Entregar trabajo final" }).click();
    check("El estudiante entrega el trabajo final", await visible(stu.page, "Trabajo final entregado"), await stu.page.locator("[role=status]").last().innerText().catch(() => ""));
    await stu.page.goto(`${BASE}/verificar?codigo=NT-NOEXISTE00`);
    check("La verificación pública consulta la base", await visible(stu.page, "No encontramos un certificado"));
    await stu.context.close();

    // 7. Dejar el nombre original
    await page.goto(`${BASE}/admin/academico/course/${COURSE}`);
    await page.getByLabel("Nombre", { exact: true }).fill(state.originalTitle);
    await page.getByRole("button", { name: "Publicar cambios" }).click();
    check("Se restauró el nombre original del curso", await visible(page, "Cambios publicados en la base de datos"));
    if (errors.length) console.log("Errores de página:", errors.slice(0, 3).join(" | "));
    await context.close();
    fs.writeFileSync(STATE, JSON.stringify(state));
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed} de ${results.length} comprobaciones OK`);
  process.exit(failed ? 1 : 0);
})();
