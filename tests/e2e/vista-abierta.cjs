/**
 * Comprobación sin sesión de la copia abierta (proyecto nodotech-vista-previa) y de que las direcciones
 * del proyecto original y el alias de producción de la copia no muestren el sitio (una sola versión). Uso: NEW=https://... node vista-abierta.cjs
 */
// Comprueba SIN sesión de Vercel ni de NODOTECH la copia abierta y que la dirección vieja siga cerrada.
const { chromium } = require("playwright");
const NEW = process.env.NEW;
const results = [];
const check = (n, ok, x = "") => { results.push(ok); console.log(`${ok ? "OK  " : "FALLA"} ${n}${x ? " — " + x : ""}`); };
(async () => {
  const st = async (u) => { const r = await fetch(u, { redirect: "manual" }); return [r.status, r.headers.get("location") || ""]; };
  for (const u of ["https://nodotech-academia.vercel.app/", "https://nodotech-academia-produccion2018s-projects.vercel.app/", "https://nodotech-academia-l2feb1x3s-produccion2018s-projects.vercel.app/", "https://nodotech-academia-git-fase-0-pr-c1cc7c-produccion2018s-projects.vercel.app/", "https://nodotech-vista-previa.vercel.app/", "https://nodotech-vista-previa-produccion2018s-projects.vercel.app/"]) {
    const [s, l] = await st(u);
    check(`Otra dirección no muestra el sitio: ${new URL(u).host}`, s !== 200 && !(s >= 300 && s < 400 && !/vercel\.com\/(sso|login)/.test(l)), `${s} ${l.slice(0, 60)}`);
  }
  const b = await chromium.launch();
  const p = await (await b.newContext()).newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  let r = await p.goto(`${NEW}/`); await p.waitForTimeout(3000);
  check("Página pública abre sin sesión", r.status() === 200 && /NODOTECH/i.test(await p.title() + await p.locator("body").innerText()), String(r.status()));
  check("El sitio público no muestra enlaces al panel", (await p.locator('a[href*="/admin"]').count()) === 0);
  r = await p.goto(`${NEW}/cursos`); await p.waitForTimeout(2000);
  check("Catálogo abre", r.status() === 200);
  r = await p.goto(`${NEW}/admin`); await p.waitForTimeout(4000);
  const adminText = await p.locator("body").innerText();
  check("/admin abre y pide ingresar (no muestra datos)", r.status() === 200 && /contraseña/i.test(adminText) && !/Inscripciones pendientes/i.test(adminText));
  r = await p.goto(`${NEW}/admin/inscripciones`); await p.waitForTimeout(4000);
  check("Una sección del panel sin sesión pide ingresar", /contraseña/i.test(await p.locator("body").innerText()));
  r = await p.goto(`${NEW}/admin/invitacion?codigo=codigo-inventado`); await p.waitForTimeout(4000);
  const inv = await p.locator("body").innerText();
  check("Enlace de invitación abre sin cuenta de Vercel", r.status() === 200 && !/vercel\.com/.test(p.url()) && (await p.locator("[data-invitation-state]").count()) + (/invitaci/i.test(inv) ? 1 : 0) > 0, inv.slice(0, 80).replace(/\n/g, " "));
  const api = await fetch("https://ep-ancient-fire-bllrm07j.apirest.c-17.us-east-1.aws.neon.tech/neondb/rest/v1/enrollments?select=id&limit=1");
  const body = await api.text();
  check("Los datos no se leen sin sesión (inscripciones)", api.status !== 200 || body.trim() === "[]", `${api.status} ${body.slice(0, 60)}`);
  r = await p.goto(`${NEW}/revisar-material`); await p.waitForTimeout(4000);
  const rv = await p.locator("body").innerText();
  check("/revisar-material pide el ingreso de propietario o docente", (await p.locator("[data-review-login]").count()) === 1 && /contraseña/i.test(rv) && !/en revisión por los propietarios/i.test(rv), rv.slice(0, 100).replace(/\n/g, " "));
  await p.goto(`${NEW}/recorrido`); await p.waitForTimeout(2000);
  check("/recorrido no existe (vuelve al inicio)", new URL(p.url()).pathname === "/");
  if (errs.length) console.log("Errores de página:", errs.slice(0, 3).join(" | "));
  await b.close();
  console.log(`${results.filter(Boolean).length}/${results.length} OK`);
})();
