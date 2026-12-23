/**
 * Prueba REAL (vista previa de Vercel + Neon) de lo agregado en la finalización integral:
 * recuperación de contraseña, blog administrable, archivar, nivel «curso» en la etapa, entregas de
 * actividades desde el aula y su revisión, avisos configurables y responsive en 7 anchos.
 * Todo lo que crea lo borra al final (artículo, carrera de prueba). Las cuentas @example.com quedan.
 * Uso: BASE=... SHARE=... PHASE=registro|panel node finalizacion-neon.cjs   (entre fases: rol admin al propietario)
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-finalizacion.json";
const SHOTS = process.env.SHOTS || "capturas-finalizacion";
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
    await rec.page.getByLabel("Correo electrónico").fill(state.student.email);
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
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/inscripciones`);
    check("Propietario pasa el doble factor", await passMfa(page, state));
    await visible(page, "JavaScript");
    await page.getByRole("button", { name: "Aprobar" }).first().click();
    check("Aprobar la inscripción del estudiante", await visible(page, "Inscripción aprobada"));

    // Blog: borrador → publicado → archivado → eliminado.
    const title = `Artículo de prueba automática ${tag}`;
    const slug = `articulo-de-prueba-automatica-${tag}`;
    await page.goto(`${BASE}/admin/blog`);
    await page.getByRole("button", { name: "Nuevo artículo" }).click();
    await page.getByLabel("Título").fill(title);
    await page.getByLabel("Resumen").fill("Texto de una prueba automática; se borra al terminar.");
    await page.getByLabel(/Contenido/).fill("Primer párrafo de prueba.\n\nSegundo párrafo de prueba.");
    await page.getByRole("button", { name: "Guardar borrador" }).click();
    check("Blog: guardar borrador", await visible(page, "Borrador guardado"));
    const anon = await newPage(browser);
    await anon.page.goto(`${BASE}/blog/${slug}`);
    check("Blog: el borrador no es público", await visible(anon.page, "Artículo no disponible"));
    await page.getByRole("row", { name: new RegExp(title) }).getByRole("button", { name: "Editar" }).click().catch(async () => {
      await page.locator("li, tr").filter({ hasText: title }).getByRole("button", { name: "Editar" }).first().click();
    });
    await page.getByRole("button", { name: "Publicar" }).click();
    check("Blog: publicar", await visible(page, "Artículo publicado"));
    await anon.page.goto(`${BASE}/blog`);
    check("Blog: el visitante ve el artículo publicado en /blog", await visible(anon.page, title));
    await anon.page.goto(`${BASE}/blog/${slug}`);
    check("Blog: el visitante abre el artículo y su contenido", await visible(anon.page, "Segundo párrafo de prueba"));
    await anon.page.screenshot({ path: `${SHOTS}/1-blog-publico.png` });
    await page.locator("li, tr").filter({ hasText: title }).getByRole("button", { name: "Editar" }).first().click();
    check("Blog: un artículo publicado no muestra Eliminar", (await page.getByRole("button", { name: "Eliminar", exact: true }).count()) === 0);
    await page.getByRole("button", { name: "Archivar" }).click();
    check("Blog: archivar", await visible(page, "Artículo archivado"));
    await anon.page.goto(`${BASE}/blog/${slug}`);
    check("Blog: archivado deja de ser público", await visible(anon.page, "Artículo no disponible"));
    await page.getByRole("button", { name: "Archivados" }).click();
    await page.locator("li, tr").filter({ hasText: title }).getByRole("button", { name: "Editar" }).first().click();
    await page.getByRole("button", { name: "Eliminar", exact: true }).click();
    await page.getByRole("button", { name: "Sí, eliminar para siempre" }).click();
    check("Blog: eliminar un artículo no publicado", await visible(page, "Artículo eliminado"));

    // Carrera de prueba: nivel «curso» en la etapa, publicar, archivar (desaparece) y eliminar.
    const program = `Carrera de prueba automática ${tag}`;
    const pslug = `carrera-de-prueba-automatica-${tag}`;
    await page.goto(`${BASE}/admin/academico`);
    await page.locator("select").first().selectOption("program");
    await page.getByLabel("Nombre").fill(program);
    await page.getByRole("button", { name: "Crear", exact: true }).click();
    check("Gestión académica: crear carrera en borrador", await visible(page, "Creado en borrador"));
    await page.goto(`${BASE}/admin/academico/program/${pslug}`);
    await page.getByRole("button", { name: "Curso", exact: true }).click();
    await page.getByLabel("Nombre del curso de la etapa").fill("Curso de prueba dentro de la etapa");
    await page.getByRole("button", { name: "Módulo", exact: true }).click();
    await page.locator("label").filter({ hasText: /^Curso/ }).locator("select").selectOption({ label: "Curso de prueba dentro de la etapa" });
    await page.getByRole("button", { name: "Unidad", exact: true }).click();
    await page.getByRole("button", { name: "Clase", exact: true }).click();
    await page.getByRole("button", { name: "Guardar cambios" }).click();
    check("Editor: etapa → curso → módulo → unidad → clase guardado", await visible(page, "Cambios guardados en la base de datos"));
    await page.reload();
    check("Editor: el curso de la etapa sigue después de recargar", (await page.getByLabel("Nombre del curso de la etapa").inputValue().catch(() => "")) === "Curso de prueba dentro de la etapa");
    await page.goto(`${BASE}/admin/academico`);
    const row = () => page.locator("li, tr").filter({ hasText: program }).first();
    await row().getByRole("button", { name: "Publicar" }).click();
    check("Publicar la carrera de prueba", await visible(page, `${program}: publicado`));
    await anon.page.goto(`${BASE}/programas/${pslug}`);
    check("Sitio público: la carrera muestra el curso dentro de la etapa", await visible(anon.page, "Curso: Curso de prueba dentro de la etapa"));
    await anon.page.screenshot({ path: `${SHOTS}/2-curso-en-etapa.png`, fullPage: true });
    await row().getByRole("button", { name: "Archivar" }).click();
    await page.getByRole("alertdialog").getByRole("button", { name: "Archivar" }).click();
    check("Archivar la carrera de prueba", await visible(page, `${program}: archivado`));
    await anon.page.goto(`${BASE}/programas`);
    await anon.page.waitForTimeout(3000);
    check("Sitio público: la carrera archivada no aparece en la lista", !(await anon.page.getByText(program).count()));
    await anon.page.goto(`${BASE}/inscribirme`);
    await anon.page.waitForTimeout(2000);
    check("Inscripción: la carrera archivada no se ofrece", !(await anon.page.getByText(program).count()));
    await page.getByRole("button", { name: /Archivados/ }).click();
    await row().getByRole("button", { name: "Eliminar" }).click();
    await page.getByRole("alertdialog").getByRole("button", { name: "Eliminar" }).click();
    check("Eliminar la carrera de prueba (creada en el panel y sin inscripciones)", await visible(page, `${program}: eliminado`));

    // Avisos configurables.
    await page.goto(`${BASE}/admin/configuracion`);
    check("Configuración muestra los avisos por correo", await visible(page, "Avisos por correo"));

    // Estudiante: entrega de actividad.
    const stu = await newPage(browser);
    await login(stu.page, state.student.email, state.student.password);
    await stu.page.goto(`${BASE}/campus/course/${COURSE}`);
    await stu.page.locator(`a[href*="/campus/course/${COURSE}/"]`).first().click();
    const hasForm = await visible(stu.page, "Entrega de la actividad", 30000);
    check("Aula: la clase muestra la entrega de la actividad", hasForm);
    await stu.page.getByLabel("Tu respuesta").fill("Respuesta de prueba automática a la actividad.");
    await stu.page.getByLabel(/Enlace \(opcional/).fill("https://github.com/ejemplo/actividad");
    await stu.page.getByRole("button", { name: "Entregar actividad" }).click();
    check("Aula: el estudiante entrega la actividad", await visible(stu.page, "Entrega guardada"), await stu.page.locator("[role=alert]").first().innerText().catch(() => ""));
    check("Aula: la entrega queda esperando revisión", await visible(stu.page, "esperando revisión"));
    const classUrl = stu.page.url();

    await page.goto(`${BASE}/admin/entregas`);
    check("Panel: la entrega aparece en Entregas de actividades", await visible(page, "Respuesta de prueba") || await visible(page, "Estudiante de prueba"));
    await page.locator("li, tr").filter({ hasText: "Estudiante de prueba" }).getByRole("button", { name: "Revisar" }).first().click();
    await page.getByRole("button", { name: "Devolver para corregir" }).click();
    check("Panel: devolver sin comentario se rechaza", await visible(page, "Escribe qué debe corregir"));
    await page.getByLabel("Comentario para el estudiante").fill("Bien resuelto. Prueba automática.");
    await page.getByLabel(/Nota/).fill("4.5");
    await page.getByRole("button", { name: "Aprobar" }).click();
    check("Panel: aprobar la actividad con nota", await visible(page, "Actividad aprobada"));
    await stu.page.goto(classUrl);
    check("Aula: el estudiante ve aprobada, nota y comentario", await visible(stu.page, "Nota: 4.5") && await visible(stu.page, "Bien resuelto"));
    check("Aula: una actividad aprobada ya no se puede reemplazar", (await stu.page.getByRole("button", { name: /Enviar nueva versión|Entregar actividad/ }).count()) === 0);
    await stu.page.screenshot({ path: `${SHOTS}/3-actividad-aprobada.png`, fullPage: true });
    await stu.page.goto(`${BASE}/admin/blog`);
    check("El estudiante no ve el blog del panel", !(await visible(stu.page, "Nuevo artículo", 5000)));

    // Responsive en 7 anchos.
    const pages = [
      [anon, "/blog"], [anon, "/recuperar"], [anon, "/programas"],
      [{ page }, "/admin/blog"], [{ page }, "/admin/entregas"], [{ page }, "/admin/academico"],
      [stu, classUrl.replace(BASE, "")],
    ];
    let bad = [];
    for (const w of WIDTHS) {
      for (const [ctx, path] of pages) {
        await ctx.page.setViewportSize({ width: w, height: 800 });
        await ctx.page.goto(`${BASE}${path}`);
        await ctx.page.waitForTimeout(1200);
        if (!(await noOverflow(ctx.page))) bad.push(`${path}@${w}`);
        if (w === 360 || w === 1440) await ctx.page.screenshot({ path: `${SHOTS}/r-${w}-${path.replace(/\W+/g, "_").slice(0, 40)}.png` });
      }
    }
    check(`Responsive: ${pages.length} pantallas × 7 anchos sin desborde horizontal`, bad.length === 0, bad.join(", "));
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
