/**
 * Pruebas de extremo a extremo del aula y el panel con una base simulada.
 * Intercepta las llamadas a Supabase y responde desde memoria, para probar la interfaz real:
 * acceso por rol, doble factor, guardado desde el panel y su reflejo en el sitio y el aula,
 * aprobación de inscripciones, evaluación corregida por la base y responsive en 7 anchos.
 * Los permisos reales de la base se prueban aparte con docs/supabase/pruebas/ejecutar.sh.
 *
 * Uso: con el servidor de desarrollo en BASE (por defecto http://127.0.0.1:5173)
 *   node tests/e2e/flujos.cjs [carpeta-de-capturas]
 */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = process.env.BASE || "http://127.0.0.1:5173";
const SHOTS = process.argv[2];
const env = fs.readFileSync(path.join(__dirname, "../../.env"), "utf8");
const SUPA = env.match(/VITE_SUPABASE_URL="?([^"\n]+)/)[1].replace(/\/$/, "");
const STORAGE_KEY = `sb-${new URL(SUPA).hostname.split(".")[0]}-auth-token`;

const OWNER = "00000000-0000-0000-0000-00000000000a";
const STUDENT = "00000000-0000-0000-0000-00000000000b";

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
function session(uid, aal) {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: uid, aal, exp, role: "authenticated", amr: [{ method: aal === "aal2" ? "totp" : "password", timestamp: exp - 3600 }] })}.c2lnbmF0dXJh`;
  return { access_token: token, refresh_token: "r", token_type: "bearer", expires_in: 3600, expires_at: exp, user: user(uid) };
}
function user(uid) {
  return {
    id: uid, aud: "authenticated", role: "authenticated", email: uid === OWNER ? "propietario@prueba" : "alumno@prueba",
    app_metadata: {}, user_metadata: {}, created_at: "2026-12-01T00:00:00Z",
    factors: uid === OWNER ? [{ id: "f1", factor_type: "totp", status: "verified", friendly_name: "app", created_at: "", updated_at: "" }] : [],
  };
}

function newDb() {
  return {
    academic_content: [],
    enrollments: [
      { id: "e1", user_id: STUDENT, item_type: "course", item_slug: "javascript-desde-cero", item_title: "JavaScript desde cero", status: "approved", availability: "Noche", knowledge_level: "Ninguno", residence_document_path: null, created_at: "2026-12-20T00:00:00Z" },
      { id: "e2", user_id: "00000000-0000-0000-0000-00000000000c", item_type: "program", item_slug: "marketing-digital", item_title: "Marketing Digital", status: "pending", availability: "Mañana", knowledge_level: "Básico", residence_document_path: null, created_at: "2026-12-21T00:00:00Z" },
    ],
    profiles: [{ id: STUDENT, full_name: "Alumno de prueba", document_number: "0000", municipality: "Cartagena de Indias", phone: null }],
    lesson_progress: [],
    evaluation_attempts: [],
    evaluation_keys: [],
    admin_audit_log: [],
    calls: [],
  };
}

async function mockSupabase(page, db, who) {
  await page.route(`${SUPA}/**`, async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const method = req.method();
    const body = req.postData() ? JSON.parse(req.postData()) : null;
    const p = url.pathname;
    db.calls.push(`${method} ${p}`);
    const json = (data, status = 200) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(data) });
    if (p === "/auth/v1/user") return who ? json(user(who.uid)) : json({ msg: "no session" }, 401);
    if (p.startsWith("/auth/v1/")) return json({});
    if (p === "/rest/v1/rpc/has_role") return json(Boolean(who && who.admin));
    if (p === "/rest/v1/rpc/submit_evaluation_attempt") {
      const key = db.evaluation_keys.find((k) => k.item_slug === body._item_slug && k.class_id === body._class_id);
      if (!key) return json({ message: "Esta evaluación todavía no está habilitada", code: "P0002" }, 400);
      let pts = 0, max = 0;
      for (const q of key.questions) {
        if (q.kind === "abierta") continue;
        max += q.points;
        const correct = q.kind === "opcion-multiple" ? String(q.correctIndex) : String(q.correct);
        if (body._answers[q.id] === correct) pts += q.points;
      }
      const grade = max ? Math.round((pts / max) * 50) / 10 : 0;
      db.evaluation_attempts.push({ user_id: who.uid, item_slug: body._item_slug, class_id: body._class_id, grade, created_at: new Date().toISOString() });
      const used = db.evaluation_attempts.filter((a) => a.user_id === who.uid && a.class_id === body._class_id).length;
      return json([{ grade, passed: grade >= key.passing_grade, attempts_used: used, attempts_allowed: key.attempts_allowed }]);
    }
    if (p.startsWith("/storage/")) return json({ signedURL: "/x" });
    const table = p.replace("/rest/v1/", "");
    if (!(table in db)) return json([]);
    const filters = [...url.searchParams.entries()].filter(([k]) => !["select", "order", "on_conflict", "columns"].includes(k));
    const match = (row) => filters.every(([k, v]) => !v.startsWith("eq.") || String(row[k]) === v.slice(3));
    if (method === "GET" || method === "HEAD") {
      const rows = db[table].filter(match);
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": `0-${rows.length}/${rows.length}` }, body: JSON.stringify(rows) });
    }
    if (method === "POST") {
      const rows = Array.isArray(body) ? body : [body];
      for (const r of rows) {
        const keyOf = (x) => (table === "academic_content" ? `${x.item_type}:${x.item_slug}` : table === "evaluation_keys" ? `${x.item_slug}:${x.class_id}` : Math.random());
        const i = db[table].findIndex((x) => keyOf(x) === keyOf(r));
        if (i >= 0) db[table][i] = { ...db[table][i], ...r };
        else db[table].push(r);
      }
      return json(rows, 201);
    }
    if (method === "PATCH") {
      db[table].filter(match).forEach((r) => Object.assign(r, body));
      return json([], 200);
    }
    if (method === "DELETE") {
      db[table] = db[table].filter((r) => !match(r));
      return json([], 200);
    }
    return json([]);
  });
}

async function open(browser, who, width = 1280) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const db = newDb();
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await mockSupabase(page, db, who);
  if (who) await context.addInitScript(([k, v]) => localStorage.setItem(k, v), [STORAGE_KEY, JSON.stringify(session(who.uid, who.aal))]);
  return { context, page, db, errors };
}

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`${ok ? "OK  " : "FALLA"} ${name}${detail ? ` · ${detail}` : ""}`);
}
const visible = (page, text, timeout = 10000) =>
  page.getByText(text, { exact: false }).first().waitFor({ state: "visible", timeout }).then(() => true, () => false);

(async () => {
  const browser = await chromium.launch();
  const owner = { uid: OWNER, admin: true, aal: "aal2" };

  // ── Autenticación y permisos ──
  {
    const { page, context } = await open(browser, null);
    await page.goto(`${BASE}/admin`);
    check("Visitante sin sesión no entra al panel", await visible(page, "Acceso solo para propietarios"));
    await page.goto(`${BASE}/campus`);
    check("Visitante sin sesión no entra al aula", await visible(page, "Ingresa") && !(await visible(page, "Clases completadas", 1500)));
    await context.close();
  }
  {
    const { page, context } = await open(browser, { uid: STUDENT, admin: false, aal: "aal1" });
    await page.goto(`${BASE}/admin/academico`);
    check("Estudiante no entra al panel", await visible(page, "Tu cuenta no tiene rol de propietario"));
    await context.close();
  }
  {
    const { page, context } = await open(browser, { uid: OWNER, admin: true, aal: "aal1" });
    await page.goto(`${BASE}/admin`);
    check("Propietario sin doble factor ve la verificación en dos pasos", await visible(page, "Verificación en dos pasos"));
    check("…y no ve el panel todavía", !(await visible(page, "Pendientes de revisión", 1500)));
    await context.close();
  }

  // ── Persistencia: el panel guarda y el sitio y el aula lo muestran ──
  {
    const { page, context, db } = await open(browser, owner);
    await page.goto(`${BASE}/admin/academico/course/javascript-desde-cero`);
    await page.getByLabel("Nombre", { exact: true }).fill("JavaScript desde cero (editado)");
    await page.getByRole("button", { name: "Variables con let y const", exact: true }).click();
    await page.getByRole("tab", { name: "Video" }).click();
    await page.getByLabel("URL del video").fill("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    await page.getByLabel("Estado del video").selectOption("publicado");
    await page.getByRole("button", { name: "Publicar cambios" }).click();
    check("Guardar desde el panel envía el cambio a la base", await visible(page, "Cambios publicados en la base de datos"));
    const saved = db.academic_content.find((r) => r.item_slug === "javascript-desde-cero");
    check("La fila guardada tiene el nuevo nombre", saved?.data?.title === "JavaScript desde cero (editado)");
    check("Se habilita la clave de la evaluación en la base", db.evaluation_keys.some((k) => k.item_slug === "javascript-desde-cero"));
    check("Queda registrado en la auditoría", db.admin_audit_log.length > 0);

    await page.goto(`${BASE}/cursos/javascript-desde-cero`);
    check("La ficha pública muestra el cambio del panel", await visible(page, "JavaScript desde cero (editado)"));

    // El estudiante aprobado ve el cambio en el aula (misma base simulada).
    const stu = await context.browser().newContext({ viewport: { width: 1280, height: 900 } });
    const sp = await stu.newPage();
    db.calls = [];
    await mockSupabase(sp, db, { uid: STUDENT, admin: false, aal: "aal1" });
    await stu.addInitScript(([k, v]) => localStorage.setItem(k, v), [STORAGE_KEY, JSON.stringify(session(STUDENT, "aal1"))]);
    await sp.goto(`${BASE}/campus/course/javascript-desde-cero`);
    check("El aula muestra el programa con el nombre editado", await visible(sp, "JavaScript desde cero (editado)"));
    await sp.getByRole("link", { name: /Variables con let y const/ }).first().click();
    await sp.getByRole("tab", { name: /Clase/ }).first().click();
    check("El aula muestra el video cargado desde el panel", await sp.locator('iframe[src*="youtube"]').first().waitFor({ timeout: 10000 }).then(() => true, () => false));
    await sp.getByRole("tab", { name: /Práctica/ }).click();
    const radios = sp.locator('fieldset input[type="radio"]');
    const n = await radios.count();
    for (let i = 0; i < n; i += 2) await radios.nth(i).check().catch(() => {});
    await sp.getByRole("button", { name: "Corregir" }).click();
    check("La evaluación la corrige la base y queda guardada", await visible(sp, "Nota calculada y guardada"));
    check("El intento quedó en la base", db.evaluation_attempts.length === 1);
    await sp.getByRole("button", { name: /Marcar clase como completada/ }).click().catch(() => {});
    await stu.close();
    await context.close();
  }

  // ── Inscripciones ──
  {
    const { page, context, db } = await open(browser, owner);
    await page.goto(`${BASE}/admin/inscripciones`);
    await page.getByRole("button", { name: "Aprobar" }).first().click();
    check("Aprobar una inscripción actualiza la base", await visible(page, "Inscripción aprobada") && db.enrollments.find((e) => e.id === "e2").status === "approved");
    await page.goto(`${BASE}/admin/estudiantes`);
    check("La lista de estudiantes muestra perfiles y avance", await visible(page, "Alumno de prueba"));
    await context.close();
  }

  // ── Responsive ──
  const widths = [360, 390, 430, 768, 1024, 1366, 1440];
  const pages = [
    ["publico", null, ["/", "/programas", "/programas/desarrollo-full-stack", "/cursos", "/cursos/javascript-desde-cero", "/inscribirme", "/auth", "/recorrido"]],
    ["aula", { uid: STUDENT, admin: false, aal: "aal1" }, ["/campus", "/campus/course/javascript-desde-cero", "/campus/course/javascript-desde-cero/clase-1-1"]],
    ["panel", owner, ["/admin", "/admin/academico", "/admin/academico/program/desarrollo-full-stack", "/admin/inscripciones", "/admin/estudiantes"]],
  ];
  let overflow = [];
  for (const [area, who, urls] of pages) {
    for (const w of widths) {
      const { page, context, errors } = await open(browser, who, w);
      for (const u of urls) {
        await page.goto(`${BASE}${u}`, { waitUntil: "networkidle" }).catch(() => {});
        await page.waitForTimeout(300);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (wide > 1) {
          // Señala el elemento más interno que se sale de la pantalla, para poder corregirlo.
          const culprit = await page.evaluate(() => {
            const scrolls = (el) => { for (let a = el.parentElement; a; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === "auto" || o === "scroll" || o === "hidden") return true; } return false; };
            const over = [...document.querySelectorAll("body *")].filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && !scrolls(el));
            const leaf = over.find((el) => ![...el.children].some((c) => over.includes(c)));
            return leaf ? `${leaf.tagName.toLowerCase()}.${String(leaf.className).split(" ").slice(0, 4).join(".")}` : "";
          });
          overflow.push(`${w}px ${u} (+${wide}px) ${culprit}`);
        }
        if (SHOTS && (w === 360 || w === 1366)) {
          fs.mkdirSync(SHOTS, { recursive: true });
          await page.screenshot({ path: path.join(SHOTS, `${area}-${w}-${u.replace(/\W+/g, "_") || "inicio"}.png`) });
        }
      }
      if (errors.length) overflow.push(`${w}px ${area}: error de página ${errors[0]}`);
      await context.close();
    }
  }
  check(`Sin desborde horizontal en ${widths.length} anchos × ${pages.reduce((t, p) => t + p[2].length, 0)} pantallas`, overflow.length === 0, overflow.slice(0, 8).join(" | "));

  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed} de ${results.length} comprobaciones OK`);
  process.exit(failed ? 1 : 0);
})();
