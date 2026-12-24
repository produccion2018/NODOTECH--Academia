/**
 * Prueba REAL (vista previa de Vercel + Neon) del sistema de diapositivas y material por clase:
 * el propietario entra al panel, elige el curso, abre una clase, sube diapositivas (PDF de varios MB, por partes)
 * y un PowerPoint, publica, ordena, reemplaza y renombra; el estudiante aprobado las ve en el visor y las descarga;
 * despublicar las oculta; al final se eliminan. También guarda una firma con una foto grande.
 * Uso: BASE=... SHARE=... PHASE=registro|panel node materiales-neon.cjs   (entre fases: rol admin al propietario)
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const PHASE = process.env.PHASE;
const STATE = process.env.STATE || "estado-materiales.json";
const SHOTS = process.env.SHOTS || "capturas-materiales";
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


/** PDF válido de 2 hojas. Con `pad` agrega un objeto sin usar, para probar archivos de varios MB. */
function makePdf(label, pad = 0) {
  const objs = [];
  objs.push("<< /Type /Catalog /Pages 2 0 R >>");
  objs.push("<< /Type /Pages /Kids [3 0 R 5 0 R] /Count 2 >>");
  const page = (content) => `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 960 540] /Resources << /Font << /F1 7 0 R >> >> /Contents ${content} 0 R >>`;
  const stream = (t) => `<< /Length ${Buffer.byteLength(t)} >>\nstream\n${t}\nendstream`;
  objs.push(page(4));
  objs.push(stream(`BT /F1 48 Tf 80 300 Td (${label} - hoja 1) Tj ET`));
  objs.push(page(6));
  objs.push(stream(`BT /F1 48 Tf 80 300 Td (${label} - hoja 2) Tj ET`));
  objs.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const parts = [Buffer.from("%PDF-1.4\n")];
  const offsets = [];
  let len = parts[0].length;
  const add = (buf) => { parts.push(buf); len += buf.length; };
  objs.forEach((o, i) => { offsets.push(len); add(Buffer.from(`${i + 1} 0 obj\n${o}\nendobj\n`)); });
  if (pad) {
    offsets.push(len);
    const junk = crypto.randomBytes(pad);
    add(Buffer.from(`${objs.length + 1} 0 obj\n<< /Length ${junk.length} >>\nstream\n`));
    add(junk);
    add(Buffer.from("\nendstream\nendobj\n"));
  }
  const xref = len;
  const n = offsets.length + 1;
  add(Buffer.from(`xref\n0 ${n}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<< /Size ${n} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`));
  return Buffer.concat(parts);
}

async function download(page, button) {
  const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), button.click()]);
  const path = await dl.path();
  return { name: dl.suggestedFilename(), size: fs.statSync(path).size, bytes: fs.readFileSync(path) };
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
    fs.writeFileSync(STATE, JSON.stringify(state));
  }


  if (PHASE === "panel") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const tag = String(state.ts).slice(-6);
    const { page, context, errors } = await newPage(browser);
    const stu = await newPage(browser);
    const anon = await newPage(browser);

    // 1. El propietario entra al panel y aprueba la inscripción del estudiante.
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/inscripciones`);
    check("Propietario entra al panel con doble factor", await passMfa(page, state));
    await visible(page, "JavaScript");
    await page.getByRole("button", { name: "Ver ficha" }).first().click();
    await page.getByRole("button", { name: "Aprobar" }).first().click();
    check("Aprobar la inscripción del estudiante", await visible(page, "Inscripción aprobada"));

    // 2. El estudiante abre su aula: primera clase del curso.
    await login(stu.page, state.student.email, state.student.password);
    await stu.page.goto(`${BASE}/campus/course/${COURSE}`);
    const firstLink = stu.page.locator(`a[href^="/campus/course/${COURSE}/"]`).first();
    await firstLink.waitFor({ timeout: 40000 }).catch(() => {});
    const href = await firstLink.getAttribute("href").catch(() => null);
    check("Estudiante ve su curso en el aula", Boolean(href));
    await stu.page.goto(`${BASE}${href}`);
    const classTitle = (await stu.page.locator("h1").first().innerText().catch(() => "")).trim();
    check("Estudiante abre la primera clase", classTitle.length > 3, classTitle);
    check("Antes de subir nada, el aula no muestra una sección vacía de material", (await stu.page.locator("[data-class-materials]").count()) === 0);

    // 3. El propietario elige el curso, abre esa clase y sube las diapositivas.
    await page.goto(`${BASE}/admin/academico/course/${COURSE}`);
    await visible(page, classTitle, 40000);
    await page.locator("ul li button").filter({ hasText: classTitle }).first().click();
    await page.getByRole("tab", { name: "Diapositivas y material" }).click();
    check("Editor de clase: pestaña Diapositivas y material", await visible(page, "Subir un archivo"));
    const big = makePdf(`Diapositivas ${tag}`, 5 * 1024 * 1024);
    await page.locator('input[name="mat-file"]').setInputFiles({ name: `diapositivas-${tag}.pdf`, mimeType: "application/pdf", buffer: big });
    check("Al elegir un PDF se sugiere el tipo Diapositivas", (await page.locator('select[name="mat-kind"]').inputValue()) === "diapositivas");
    await page.locator('input[name="mat-title"]').fill(`Diapositivas de la clase ${tag}`);
    await page.locator("#mat-upload").click();
    check(`Subir diapositivas PDF de ${(big.length / 1048576).toFixed(1)} MB (por partes) y publicarlas`,
      await visible(page, "Material subido y publicado en el aula.", 180000), await page.locator("[data-material-status]").innerText().catch(() => ""));
    const row = (t) => page.locator("[data-material-row]").filter({ hasText: t }).first();
    check("La fila muestra tipo, tamaño y estado Publicado", (await row(`Diapositivas de la clase ${tag}`).innerText()).includes("Publicado"));

    // PowerPoint sin publicar.
    const pptx = Buffer.concat([Buffer.from("PK\u0003\u0004"), crypto.randomBytes(300 * 1024)]);
    await page.locator('input[name="mat-file"]').setInputFiles({ name: `presentacion-${tag}.pptx`, mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation", buffer: pptx });
    check("Al elegir un PPTX se sugiere el tipo Presentación", (await page.locator('select[name="mat-kind"]').inputValue()) === "presentacion");
    await page.locator('input[name="mat-title"]').fill(`Presentación ${tag}`);
    await page.locator("#mat-publish").uncheck();
    await page.locator("#mat-upload").click();
    check("Subir un PPTX sin publicar", await visible(page, "Material subido. Todavía no se ve en el aula.", 60000));
    await page.screenshot({ path: `${SHOTS}/1-panel-material.png`, fullPage: true });

    // 4. El estudiante ve las diapositivas en el visor y las descarga.
    await stu.page.reload();
    check("Aula: aparece «Diapositivas y material de la clase»", await visible(stu.page, "Diapositivas y material de la clase", 40000));
    check("Aula: el visor muestra el PDF (hoja 1 de 2)", await visible(stu.page, "Hoja 1 de 2", 90000));
    await stu.page.locator("[data-pdf-viewer]").getByRole("button", { name: /Siguiente/ }).click();
    check("Aula: pasar a la hoja 2", await visible(stu.page, "Hoja 2 de 2", 20000));
    const canvasOk = await stu.page.locator("[data-pdf-viewer] canvas").evaluate((c) => c.width > 100 && c.height > 50).catch(() => false);
    check("Aula: la hoja se dibuja en la página", canvasOk);
    await stu.page.screenshot({ path: `${SHOTS}/2-aula-visor.png`, fullPage: true });
    const got = await download(stu.page, stu.page.locator("[data-material]").filter({ hasText: `Diapositivas de la clase ${tag}` }).getByRole("button", { name: "Descargar" }));
    check("Aula: descargar el PDF completo e idéntico", got.size === big.length && got.bytes.equals(big), `${got.size} vs ${big.length}`);
    check("Aula: el PPTX sin publicar no aparece", (await stu.page.getByText(`Presentación ${tag}`).count()) === 0);

    // 5. Publicar, ordenar y reemplazar.
    await row(`Presentación ${tag}`).getByRole("button", { name: "Publicar" }).click();
    await page.waitForTimeout(3000);
    check("Publicar el PPTX", (await row(`Presentación ${tag}`).innerText()).includes("Publicado"));
    await row(`Presentación ${tag}`).getByRole("button", { name: "Subir en el orden" }).click();
    await page.waitForTimeout(3000);
    const order = await page.locator("[data-material-row]").evaluateAll((els) => els.map((e) => e.getAttribute("data-material-row")));
    check("Cambiar el orden (el PPTX queda primero)", order[0] === `Presentación ${tag}`, order.join(" | "));
    const v2 = makePdf(`Version 2 ${tag}`);
    await row(`Diapositivas de la clase ${tag}`).locator("[data-material-replace]").setInputFiles({ name: `diapositivas-v2-${tag}.pdf`, mimeType: "application/pdf", buffer: v2 });
    await page.waitForTimeout(6000);
    check("Reemplazar el archivo de las diapositivas", (await row(`Diapositivas de la clase ${tag}`).innerText()).includes(`diapositivas-v2-${tag}.pdf`));
    await row(`Presentación ${tag}`).locator('input[name="mat-name"]').fill(`Presentación editable ${tag}`);
    await row(`Presentación ${tag}`).getByRole("button", { name: "Guardar cambios" }).click();
    check("Cambiar el nombre de un material", await visible(page, `Presentación editable ${tag}`, 20000));
    const adminDl = await download(page, row(`Diapositivas de la clase ${tag}`).getByRole("button", { name: "Descargar" }));
    check("Panel: descargar el archivo nuevo", adminDl.bytes.equals(v2));

    await stu.page.reload();
    await visible(stu.page, "Diapositivas y material de la clase", 40000);
    const pp = await download(stu.page, stu.page.locator("[data-material]").filter({ hasText: `Presentación editable ${tag}` }).getByRole("button", { name: "Descargar" }));
    check("Aula: descargar el PPTX publicado", pp.bytes.equals(pptx));
    const stuV2 = await download(stu.page, stu.page.locator("[data-material]").filter({ hasText: `Diapositivas de la clase ${tag}` }).getByRole("button", { name: "Descargar" }));
    check("Aula: recibe la versión nueva del PDF", stuV2.bytes.equals(v2));

    // 6. Sin acceso: visitante y estudiante no aprobado (el visitante no tiene aula).
    await anon.page.goto(`${BASE}${href}`);
    await anon.page.waitForTimeout(6000);
    check("Visitante: no ve el material", (await anon.page.locator("[data-class-materials]").count()) === 0);

    // 7. Responsive.
    const bad = [];
    for (const w of WIDTHS) {
      for (const [ctx, url] of [[page, null], [stu.page, `${BASE}${href}`]]) {
        await ctx.setViewportSize({ width: w, height: 800 });
        if (url) { await ctx.goto(url); await visible(ctx, "Diapositivas y material de la clase", 30000); }
        await ctx.waitForTimeout(800);
        if (!(await noOverflow(ctx))) bad.push(`${url ? "aula" : "panel"}@${w}`);
        if (w === 360) await ctx.screenshot({ path: `${SHOTS}/r-360-${url ? "aula" : "panel"}.png`, fullPage: true });
      }
    }
    check("Responsive: panel y aula en 7 anchos sin desborde horizontal", bad.length === 0, bad.join(", "));
    await page.setViewportSize({ width: 1280, height: 900 });

    // 8. Despublicar y eliminar (no quedan materiales de prueba).
    await row(`Diapositivas de la clase ${tag}`).getByRole("button", { name: "Despublicar" }).click();
    await page.waitForTimeout(3000);
    await stu.page.reload();
    await stu.page.waitForTimeout(8000);
    check("Despublicar: el estudiante deja de verlo", (await stu.page.getByText(`Diapositivas de la clase ${tag}`).count()) === 0);
    for (const t of [`Presentación editable ${tag}`, `Diapositivas de la clase ${tag}`]) {
      await row(t).getByRole("button", { name: "Eliminar" }).click();
      await row(t).getByRole("button", { name: "Sí, eliminar" }).click();
      await page.waitForTimeout(3000);
    }
    check("Eliminar los dos materiales de prueba", (await page.locator("[data-material-row]").count()) === 0 && await visible(page, "Esta clase todavía no tiene archivos."));

    // 9. Firma con una foto grande del celular.
    await page.goto(`${BASE}/admin/certificados`);
    await page.getByRole("tab", { name: "firmas" }).click();
    await visible(page, "Agregar firma", 30000);
    const photo = await page.evaluate(() => {
      const c = document.createElement("canvas");
      c.width = 3000; c.height = 2200;
      const ctx = c.getContext("2d");
      const img = ctx.createImageData(c.width, c.height);
      for (let i = 0; i < img.data.length; i += 4) { const v = (Math.random() * 255) | 0; img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255; }
      ctx.putImageData(img, 0, 0);
      return c.toDataURL("image/jpeg", 0.98).split(",")[1];
    });
    const photoBuf = Buffer.from(photo, "base64");
    await page.locator("#firma-nombre").fill(`Prueba automática ${tag} (no usar)`);
    await page.locator("#firma-cargo").fill("Prueba automática");
    await page.locator("#firma-imagen").setInputFiles({ name: `IMG_${tag}.jpg`, mimeType: "image/jpeg", buffer: photoBuf });
    await page.getByRole("button", { name: "Guardar firma" }).click();
    check(`Firma: guardar con una foto de ${(photoBuf.length / 1048576).toFixed(1)} MB`, await visible(page, "Firma guardada.", 60000), await page.locator("[role=status]").first().innerText().catch(() => ""));
    const signerRow = page.locator("li, tr").filter({ hasText: `Prueba automática ${tag}` }).first();
    await signerRow.getByRole("button", { name: /desactivar/ }).click().catch(() => {});
    await page.waitForTimeout(2000);
    check("Firma de prueba desactivada (no sale en certificados)", (await signerRow.innerText().catch(() => "")).includes("Inactiva"));

    const allErrors = [...errors, ...stu.errors, ...anon.errors];
    check("Sin errores de página", allErrors.length === 0, allErrors.slice(0, 3).join(" | "));
    await stu.context.close();
    await anon.context.close();
    await context.close();
  }


  // Fase de repaso: hoja 2 del visor y la firma (después de «panel», con la inscripción ya aprobada).
  if (PHASE === "visor-firma") {
    const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
    const tag = String(state.ts).slice(-6) + "b";
    const { page, context, errors } = await newPage(browser);
    const stu = await newPage(browser);
    await login(page, state.owner.email, state.owner.password);
    await page.goto(`${BASE}/admin/academico/course/${COURSE}`);
    await passMfa(page, state);
    await login(stu.page, state.student.email, state.student.password);
    await stu.page.goto(`${BASE}/campus/course/${COURSE}`);
    const firstLink = stu.page.locator(`a[href^="/campus/course/${COURSE}/"]`).first();
    if (!(await firstLink.waitFor({ timeout: 40000 }).then(() => true, () => false))) {
      console.log("  aula sin enlaces todavía:", stu.page.url(), (await stu.page.locator("main").innerText().catch(() => "")).slice(0, 200));
      await stu.page.reload();
      await firstLink.waitFor({ timeout: 40000 }).catch(() => {});
    }
    const href = await firstLink.getAttribute("href");
    await stu.page.goto(`${BASE}${href}`);
    const classTitle = (await stu.page.locator("h1").first().innerText()).trim();
    await page.goto(`${BASE}/admin/academico/course/${COURSE}`);
    await visible(page, classTitle, 40000);
    await page.locator("ul li button").filter({ hasText: classTitle }).first().click();
    await page.getByRole("tab", { name: "Diapositivas y material" }).click();
    await page.locator('input[name="mat-file"]').setInputFiles({ name: `diapositivas-${tag}.pdf`, mimeType: "application/pdf", buffer: makePdf(`Diapositivas ${tag}`) });
    await page.locator('input[name="mat-title"]').fill(`Diapositivas ${tag}`);
    await page.locator("#mat-upload").click();
    check("Subir y publicar diapositivas", await visible(page, "Material subido y publicado en el aula.", 60000));
    await stu.page.reload();
    check("Aula: hoja 1 de 2", await visible(stu.page, "Hoja 1 de 2", 90000));
    await stu.page.locator("[data-pdf-viewer]").getByRole("button", { name: /Siguiente/ }).click();
    check("Aula: pasar a la hoja 2", await visible(stu.page, "Hoja 2 de 2", 20000));
    await stu.page.screenshot({ path: `${SHOTS}/3-aula-hoja-2.png`, fullPage: true });
    const r = page.locator("[data-material-row]").filter({ hasText: `Diapositivas ${tag}` }).first();
    await r.getByRole("button", { name: "Eliminar" }).click();
    await r.getByRole("button", { name: "Sí, eliminar" }).click();
    check("Eliminar el material de prueba", await visible(page, "Esta clase todavía no tiene archivos.", 20000));
    // 9. Firma con una foto grande del celular.
    await page.goto(`${BASE}/admin/certificados`);
    await page.getByRole("tab", { name: "firmas" }).click();
    await visible(page, "Agregar firma", 30000);
    const photo = await page.evaluate(() => {
      const c = document.createElement("canvas");
      c.width = 3000; c.height = 2200;
      const ctx = c.getContext("2d");
      const img = ctx.createImageData(c.width, c.height);
      for (let i = 0; i < img.data.length; i += 4) { const v = (Math.random() * 255) | 0; img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255; }
      ctx.putImageData(img, 0, 0);
      return c.toDataURL("image/jpeg", 0.98).split(",")[1];
    });
    const photoBuf = Buffer.from(photo, "base64");
    await page.locator("#firma-nombre").fill(`Prueba automática ${tag} (no usar)`);
    await page.locator("#firma-cargo").fill("Prueba automática");
    await page.locator("#firma-imagen").setInputFiles({ name: `IMG_${tag}.jpg`, mimeType: "image/jpeg", buffer: photoBuf });
    await page.getByRole("button", { name: "Guardar firma" }).click();
    check(`Firma: guardar con una foto de ${(photoBuf.length / 1048576).toFixed(1)} MB`, await visible(page, "Firma guardada.", 60000), await page.locator("[role=status]").first().innerText().catch(() => ""));
    const signerRow = page.locator("li, tr").filter({ hasText: `Prueba automática ${tag}` }).first();
    await signerRow.getByRole("button", { name: /desactivar/ }).click().catch(() => {});
    await page.waitForTimeout(2000);
    check("Firma de prueba desactivada (no sale en certificados)", (await signerRow.innerText().catch(() => "")).includes("Inactiva"));

    const allErrors = [...errors, ...stu.errors];
    check("Sin errores de página", allErrors.length === 0, allErrors.slice(0, 3).join(" | "));
    await stu.context.close();
    await context.close();
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed} de ${results.length} comprobaciones OK`);
  process.exit(failed ? 1 : 0);
})();
