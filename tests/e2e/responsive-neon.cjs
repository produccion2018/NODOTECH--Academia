/**
 * Responsive REAL en la vista previa con la base Neon: 7 anchos (360, 390, 430, 768, 1024, 1366, 1440).
 * Revisa que ninguna página tenga desplazamiento horizontal y guarda capturas en 360, 768 y 1440.
 * Usa las cuentas que dejó la prueba vista-previa-neon.cjs (STATE): propietario (con doble factor) y estudiante.
 * Uso: BASE=... SHARE=... STATE=... SHOTS=... node responsive-neon.cjs
 */
const { chromium } = require("playwright");
const crypto = require("crypto");
const fs = require("fs");

const BASE = process.env.BASE.replace(/\/$/, "");
const SHARE = process.env.SHARE;
const STATE = process.env.STATE || "estado-prueba.json";
const SHOTS = process.env.SHOTS || "capturas";
const WIDTHS = [360, 390, 430, 768, 1024, 1366, 1440];
fs.mkdirSync(SHOTS, { recursive: true });
const state = JSON.parse(fs.readFileSync(STATE, "utf8"));

function totp(secretB32) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  for (const ch of secretB32.replace(/=+$/, "")) bits += alphabet.indexOf(ch).toString(2).padStart(5, "0");
  const key = Buffer.from(bits.match(/.{8}/g).map((b) => parseInt(b, 2)));
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 1000 / 30)));
  const mac = crypto.createHmac("sha1", key).update(msg).digest();
  const o = mac[19] & 15;
  const bin = ((mac[o] & 127) << 24) | (mac[o + 1] << 16) | (mac[o + 2] << 8) | mac[o + 3];
  return String(bin % 1000000).padStart(6, "0");
}

async function session(browser, account) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(`${BASE}/?_vercel_share=${SHARE}`, { waitUntil: "domcontentloaded" });
  if (account) {
    await page.goto(`${BASE}/auth`);
    await page.getByLabel("Correo electrónico").first().fill(account.email);
    await page.getByLabel("Contraseña", { exact: true }).fill(account.password);
    await page.getByRole("button", { name: /Ingresar/ }).last().click();
    await page.waitForURL(/\/campus/, { timeout: 30000 }).catch(() => {});
  }
  return { context, page };
}

const pages = {
  publico: ["/", "/programas", "/programas/desarrollo-full-stack", "/cursos", "/cursos/javascript-desde-cero", "/inscribirme", "/auth", "/verificar?codigo=NT-NOEXISTE00"],
  estudiante: ["/campus", "/campus/course/javascript-desde-cero", "/inscribirme"],
  propietario: ["/admin", "/admin/inscripciones", "/admin/academico", "/admin/estudiantes", "/admin/repasos", "/admin/trabajos", "/admin/certificados", "/admin/correos", "/admin/configuracion"],
};

(async () => {
  const browser = await chromium.launch();
  const results = [];
  for (const [who, list] of Object.entries(pages)) {
    const { context, page } = await session(browser, who === "estudiante" ? state.student : who === "propietario" ? state.owner : null);
    if (who === "propietario") {
      await page.goto(`${BASE}/admin`);
      const mfa = await page.getByText("Verificación en dos pasos").first().waitFor({ timeout: 10000 }).then(() => true, () => false);
      if (mfa && state.secret) {
        await page.getByLabel("Código de verificación").fill(totp(state.secret));
        await page.getByRole("button", { name: "Verificar" }).click();
        await page.getByText("Verificación en dos pasos").waitFor({ state: "detached", timeout: 45000 }).catch(() => {});
      }
    }
    for (const path of list) {
      await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" }).catch(() => {});
      await page.waitForTimeout(1200);
      for (const w of WIDTHS) {
        await page.setViewportSize({ width: w, height: w < 768 ? 800 : 900 });
        await page.waitForTimeout(250);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        const ok = over <= 1;
        results.push({ who, path, w, ok });
        if (!ok) console.log(`FALLA ${who} ${path} @${w}px: ${over}px de desborde horizontal`);
        if ([360, 768, 1440].includes(w)) {
          const name = `${who}${path.replace(/[/?=]/g, "_") || "_inicio"}-${w}.png`;
          await page.screenshot({ path: `${SHOTS}/${name}` });
        }
      }
    }
    await context.close();
  }
  await browser.close();
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed} de ${results.length} combinaciones (página × ancho) sin desborde horizontal`);
  process.exit(failed ? 1 : 0);
})();
