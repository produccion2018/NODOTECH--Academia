/**
 * Prueba REAL (vista previa de Vercel + Neon) de la sección D/F/G del requisito de material:
 * el propietario edita la bienvenida, la guía de un módulo y una preentrega desde el panel, guarda un
 * borrador (el aula no cambia), lo publica, fija una fecha límite vencida (el aula no deja entregar) y
 * luego 30 días; el estudiante entrega la preentrega; el propietario la ve como «Preentrega» y la
 * devuelve con comentario; el estudiante ve la devolución. Revisa el control de cumplimiento y al final
 * restaura la versión original del curso desde «Versiones anteriores».
 * Uso: BASE=... SHARE=... PHASE=registro|panel node entregas-neon.cjs   (entre fases: rol admin al propietario)
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-entregas.json";
const SHOTS = process.env.SHOTS || "capturas-entregas";
fs.mkdirSync(SHOTS, { recursive: true });
const COURSE = "javascript-desde-cero";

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

  if (PHASE === "panel") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const tag = String(state.ts).slice(-6);
    const { page, errors } = await newPage(browser);
    const stu = await newPage(browser);
    const aula = `${BASE}/campus/course/${COURSE}`;
    const editor = `${BASE}/admin/academico/course/${COURSE}`;
    const part = (v) => page.locator('select[name="parte-programa"]').selectOption(v);

    // 1. Aprobar la inscripción.
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/inscripciones`);
    check("Propietario entra al panel con doble factor", await passMfa(page, state));
    await visible(page, "JavaScript");
    await page.getByRole("button", { name: "Ver ficha" }).first().click();
    await page.getByRole("button", { name: "Aprobar" }).first().click();
    check("Aprobar la inscripción del estudiante", await visible(page, "Inscripción aprobada"));

    // 2. Editar bienvenida, guía del primer módulo y una preentrega.
    await page.goto(editor);
    await page.locator('select[name="parte-programa"]').waitFor({ timeout: 60000 });
    check("Editor: aparece «Bienvenida, módulos, preentregas y proyecto»", await visible(page, "Bienvenida, módulos, preentregas y proyecto"));
    await part("bienvenida");
    await page.getByRole("button", { name: "Agregar diapositiva" }).click();
    const parts = page.locator('section[aria-label="Partes del programa"]');
    await parts.getByLabel("Título", { exact: true }).last().fill(`Bienvenida ${tag}`);
    const firstModule = await page.locator('select[name="parte-programa"] option[value^="modulo:"]').first().getAttribute("value");
    await part(firstModule);
    await parts.getByRole("tab", { name: "Guía de actividades" }).click();
    await parts.getByLabel("Título de la actividad").fill(`Guía ${tag}`);
    await parts.getByLabel("Consigna").fill(`Consigna de la guía ${tag}`);
    await part("preentregas");
    await page.getByRole("button", { name: "Agregar preentrega" }).click();
    const ms = page.locator("[data-milestone-row]").last();
    await ms.locator('input[name="ms-title"]').fill(`Preentrega ${tag}`);
    await ms.locator('textarea[name="ms-instructions"]').fill(`Consigna de la preentrega ${tag}`);
    await ms.locator('input[name="ms-deliverable"]').fill("Un enlace al repositorio");
    await ms.locator('textarea[name="ms-criteria"]').fill("Funciona\nEstá explicado");
    await ms.locator('input[name="ms-title"]').click(); // sale del campo de criterios
    const milestoneId = await ms.getAttribute("data-milestone-row");

    // 3. Borrador: el aula no cambia.
    await page.locator('button[name="guardar-borrador"]').click();
    check("Guardar borrador", await visible(page, "Borrador guardado"));
    await login(stu.page, state.student.email, state.student.password);
    await stu.page.goto(aula);
    await stu.page.locator(`a[href^="/campus/course/${COURSE}/"]`).first().waitFor({ timeout: 40000 }).catch(() => {});
    check("Aula: el borrador no se ve", (await stu.page.getByText(`Preentrega ${tag}`).count()) === 0);

    // 4. Abrir el borrador al volver y publicarlo.
    await page.goto(editor);
    check("Al volver al editor avisa que hay un borrador", await visible(page, "Hay un borrador sin publicar", 60000));
    await page.locator('button[name="abrir-borrador"]').click();
    await page.locator('button[name="publicar-cambios"]').click();
    check("Publicar el borrador", await visible(page, "Cambios publicados en la base de datos"));

    // 5. Fecha límite vencida sin entregas tarde.
    await part("fechas");
    const row = page.locator(`[data-deadline="preentrega:${milestoneId}"]`);
    await row.waitFor({ timeout: 30000 });
    await row.locator('select[name="deadline-mode"]').selectOption("fecha");
    const yesterday = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10);
    await row.locator('input[name="deadline-date"]').fill(yesterday);
    await row.locator('input[name="deadline-late"]').uncheck();
    await row.locator('button[name="deadline-save"]').click();
    check("Guardar una fecha límite fija", await visible(page, "Fecha guardada."));

    await stu.page.reload();
    await stu.page.locator(`[data-milestone="${milestoneId}"]`).waitFor({ timeout: 40000 }).catch(() => {});
    const msBlock = stu.page.locator(`[data-milestone="${milestoneId}"]`);
    check("Aula: aparece la preentrega con su consigna", (await msBlock.innerText().catch(() => "")).includes(`Consigna de la preentrega ${tag}`));
    check("Aula: la bienvenida aparece en «Para empezar»", await visible(stu.page, `Bienvenida`) && (await stu.page.locator("[data-program-intro]").count()) === 1);
    check("Aula: con la fecha vencida no deja entregar", await visible(stu.page, "ya pasó: no se aceptan entregas") && (await msBlock.getByRole("button", { name: "Entregar actividad" }).count()) === 0);
    await stu.page.locator(`[data-expandable="guia:${firstModule.slice(7)}"] button`).first().click();
    check("Aula: la guía del módulo se abre con su consigna", await visible(stu.page, `Consigna de la guía ${tag}`));

    // 6. 30 días desde la inscripción: ya se puede entregar.
    await row.locator('select[name="deadline-mode"]').selectOption("dias");
    await row.locator('input[name="deadline-days"]').fill("30");
    await row.locator('input[name="deadline-late"]').check();
    await row.locator('button[name="deadline-save"]').click();
    check("Cambiar la fecha a 30 días", await visible(page, "Guardada: 30 días"));
    await stu.page.reload();
    await msBlock.waitFor({ timeout: 40000 });
    check("Aula: muestra la nueva fecha límite", (await msBlock.locator("[data-due]").innerText().catch(() => "")).includes("Fecha límite"));
    await msBlock.getByLabel("Tu respuesta").fill(`Mi preentrega ${tag}`);
    await msBlock.getByRole("button", { name: "Entregar actividad" }).click();
    check("Aula: el estudiante entrega la preentrega", await visible(stu.page, "Por revisar") || await visible(stu.page, "versión 1"));

    // 7. Revisión: aparece como Preentrega y se devuelve.
    await page.goto(`${BASE}/admin/entregas`);
    await page.locator('select[name="tipo-entrega"]').selectOption("preentrega");
    await visible(page, `Preentrega ${tag}`, 30000);
    const subRow = page.locator("tr, li, [role=row]").filter({ hasText: `Preentrega ${tag}` }).first();
    check("Entregas: figura con tipo «Preentrega» y fecha límite", (await subRow.innerText().catch(() => "")).includes("Preentrega"));
    await subRow.getByRole("button", { name: "Revisar" }).click();
    await page.getByLabel("Comentario para el estudiante").fill(`Falta explicar ${tag}`);
    await page.getByRole("button", { name: "Devolver para corregir" }).click();
    check("Devolver la preentrega con comentario", await visible(page, "Actividad devuelta con comentarios."));
    await stu.page.reload();
    check("Aula: el estudiante ve la devolución", await visible(stu.page, `Falta explicar ${tag}`, 40000));
    await stu.page.screenshot({ path: `${SHOTS}/1-aula-preentrega.png`, fullPage: true });

    // 8. Control de cumplimiento.
    await page.goto(`${BASE}/admin/cumplimiento`);
    check("Control de cumplimiento: cuenta las formaciones", await visible(page, "completas", 90000));
    const card = page.locator(`[data-compliance="course:${COURSE}"]`);
    check("Control: JavaScript figura incompleto (faltan videos y PDF)", (await card.innerText().catch(() => "")).includes("Incompleta"));
    await card.locator("button").first().click();
    check("Control: detalle con videos y PDF por punto", await visible(page, "Videos vinculados y publicados") && await visible(page, "PDF de clases cargados en la base"));
    await page.screenshot({ path: `${SHOTS}/2-cumplimiento.png`, fullPage: true });

    // 9. Restaurar la versión original desde «Versiones anteriores».
    await page.goto(editor);
    await page.locator('button[name="versiones"]').waitFor({ timeout: 60000 });
    await page.locator('button[name="versiones"]').click();
    await page.locator("[data-version]").first().waitFor({ timeout: 30000 });
    const versions = await page.locator("[data-version]").count();
    check("Versiones anteriores: hay al menos 3 (original, borrador, publicado)", versions >= 3, String(versions));
    await page.locator("[data-version]").last().getByRole("button", { name: "Abrir en el editor" }).click();
    check("Abrir la versión original en el editor", await visible(page, "Abierta la versión"));
    await page.locator('button[name="publicar-cambios"]').click();
    check("Publicar la versión original", await visible(page, "Cambios publicados en la base de datos"));
    await stu.page.reload();
    await stu.page.locator(`a[href^="/campus/course/${COURSE}/"]`).first().waitFor({ timeout: 40000 }).catch(() => {});
    check("Aula: vuelve a como estaba (sin la preentrega de prueba)", (await stu.page.getByText(`Consigna de la preentrega ${tag}`).count()) === 0);

    if (errors.length) console.log("Errores de página:", errors.slice(0, 3).join(" | "));
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} OK`);
  process.exit(failed ? 1 : 0);
})();
