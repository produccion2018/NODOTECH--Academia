#!/usr/bin/env node
/**
 * Carga en la base el material generado (PDF de bienvenida, introducción, módulos, clases, guías,
 * preentregas y proyecto final) y deja habilitadas las evaluaciones y los parciales.
 *
 * Uso (en una máquina con acceso a la base, por ejemplo un Vercel Sandbox):
 *   npm i --no-save pg
 *   DATABASE_URL=… node scripts/carga/cargar-material.mjs --dir <carpeta con manifiesto.json> [--probar] [--sin-claves]
 *
 * --probar      revisa los archivos y dice qué haría, sin escribir en la base.
 * --sin-claves  no toca las claves de corrección de evaluaciones y parciales.
 * --solo-claves solo sincroniza las claves de corrección.
 *
 * Reglas:
 * - Cada archivo se guarda una sola vez (por su huella sha256), aunque lo usen varias formaciones.
 * - Lo que un propietario subió o cambió desde el panel (source = 'panel') NUNCA se pisa.
 * - Lo generado se publica al cargarse la primera vez. Si un propietario lo despublicó, sigue
 *   despublicado al volver a cargar.
 * - No borra nada. Los archivos generados que quedan sin uso se informan al final.
 * - Al terminar comprueba, desde la base, que cada archivo esté completo, que su huella coincida y
 *   que empiece como PDF.
 *
 * DATABASE_URL es secreta: va solo en el entorno de la máquina que corre la carga, nunca en el repo.
 */
import { createHash } from "node:crypto";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const value = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const dryRun = flag("--probar");
const onlyKeys = flag("--solo-claves");
const withKeys = !flag("--sin-claves");
const dir = value("--dir") ? resolve(value("--dir")) : undefined;
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

const KINDS = new Set(["diapositivas", "presentacion", "guia", "complementario", "ejercicio"]);
const SCOPES = new Set(["programa", "modulo", "clase"]);
const MAX = 20 * 1024 * 1024;

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

/** Lee y valida el manifiesto. Un error en cualquier fila detiene todo antes de escribir. */
function readManifest() {
  if (!dir) fail("Falta --dir con la carpeta del manifiesto");
  const rows = JSON.parse(readFileSync(join(dir, "manifiesto.json"), "utf8"));
  if (!Array.isArray(rows) || rows.length === 0) fail("manifiesto.json está vacío");
  const problems = [];
  const keys = new Set();
  const files = new Map();
  rows.forEach((r, i) => {
    const where = `fila ${i + 1} (${r.type}:${r.slug} ${r.scopeId} ${r.kind})`;
    if (!["program", "course"].includes(r.type)) problems.push(`${where}: type inválido`);
    if (!/^[a-z0-9-]+$/.test(r.slug ?? "")) problems.push(`${where}: slug inválido`);
    if (!SCOPES.has(r.scope)) problems.push(`${where}: scope inválido`);
    if (!KINDS.has(r.kind)) problems.push(`${where}: kind inválido`);
    if (!r.scopeId || r.scopeId.length > 200) problems.push(`${where}: scopeId inválido`);
    if (!r.title?.trim() || r.title.length > 200) problems.push(`${where}: título inválido`);
    const key = [r.type, r.slug, r.scope, r.scopeId, r.kind].join("|");
    if (keys.has(key)) problems.push(`${where}: repetida (mismo destino y tipo)`);
    keys.add(key);
    if (files.has(r.sha256)) return;
    const path = join(dir, r.path);
    let bytes;
    try {
      if (statSync(path).size > MAX) problems.push(`${where}: el archivo pasa de 20 MB`);
      bytes = readFileSync(path);
    } catch {
      problems.push(`${where}: no existe ${r.path}`);
      return;
    }
    const sha = createHash("sha256").update(bytes).digest("hex");
    if (sha !== r.sha256) problems.push(`${where}: la huella no coincide`);
    if (bytes.length !== r.bytes) problems.push(`${where}: el tamaño no coincide`);
    if (bytes.subarray(0, 5).toString() !== "%PDF-") problems.push(`${where}: no es un PDF`);
    files.set(r.sha256, { path, name: r.path.split("/").pop(), size: bytes.length });
  });
  if (problems.length)
    fail(
      `El manifiesto tiene ${problems.length} problemas:\n- ${problems.slice(0, 40).join("\n- ")}`,
    );
  return { rows, files };
}

async function connect() {
  if (!process.env.DATABASE_URL) fail("Falta la variable DATABASE_URL");
  // PG_PATH permite usar un pg instalado fuera del proyecto (por ejemplo /tmp/pg/node_modules/pg/lib/index.js).
  const { default: pg } = await import(process.env.PG_PATH ?? "pg");
  const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  return client;
}

async function loadFiles(db, files) {
  const ids = new Map();
  let created = 0;
  for (const [sha, f] of files) {
    const found = await db.query(
      "select id from public.stored_files where sha256 = $1 and bucket = 'class-materials'",
      [sha],
    );
    if (found.rows[0]) {
      ids.set(sha, found.rows[0].id);
      continue;
    }
    if (dryRun) {
      created++;
      continue;
    }
    const res = await db.query(
      `insert into public.stored_files (bucket, owner_id, file_name, mime_type, size_bytes, content, complete, sha256, folder, private)
       values ('class-materials', null, $1, 'application/pdf', $2, $3, true, $4, 'Material generado', true)
       on conflict (sha256) where bucket = 'class-materials' and sha256 is not null do nothing
       returning id`,
      [f.name.slice(0, 200), f.size, readFileSync(f.path), sha],
    );
    const id =
      res.rows[0]?.id ??
      (
        await db.query(
          "select id from public.stored_files where sha256 = $1 and bucket = 'class-materials'",
          [sha],
        )
      ).rows[0].id;
    ids.set(sha, id);
    created++;
    if (created % 25 === 0) console.log(`  ${created} archivos nuevos…`);
  }
  return { ids, created };
}

async function loadMaterials(db, rows, ids) {
  const out = { inserted: 0, updated: 0, unchanged: 0, skippedPanel: [] };
  const position = new Map();
  for (const r of rows) {
    const where = [r.type, r.slug, r.scopeId].join("|");
    const pos = position.get(where) ?? 0;
    position.set(where, pos + 1);
    const panel = await db.query(
      `select 1 from public.class_materials where item_type = $1 and item_slug = $2 and class_id = $3 and kind = $4 and source = 'panel' limit 1`,
      [r.type, r.slug, r.scopeId, r.kind],
    );
    if (panel.rowCount) {
      out.skippedPanel.push(`${r.type}:${r.slug} ${r.scopeId} (${r.kind})`);
      continue;
    }
    const current = await db.query(
      `select id, file_id, title from public.class_materials
       where item_type = $1 and item_slug = $2 and scope = $3 and class_id = $4 and kind = $5 and source = 'generado'`,
      [r.type, r.slug, r.scope, r.scopeId, r.kind],
    );
    const fileId = ids.get(r.sha256);
    const row = current.rows[0];
    if (row && row.file_id === fileId && row.title === r.title.trim()) {
      out.unchanged++;
      continue;
    }
    if (dryRun) {
      row ? out.updated++ : out.inserted++;
      continue;
    }
    if (row) {
      await db.query(
        `update public.class_materials set file_id = $2, title = $3, file_name = f.file_name, mime_type = f.mime_type,
           size_bytes = f.size_bytes, updated_at = now()
         from public.stored_files f where class_materials.id = $1 and f.id = $2`,
        [row.id, fileId, r.title.trim()],
      );
      out.updated++;
    } else {
      await db.query(
        `insert into public.class_materials (item_type, item_slug, class_id, scope, kind, title, file_id, file_name, mime_type,
           size_bytes, position, published, published_at, uploaded_by, source)
         select $1, $2, $3, $4, $5, $6, f.id, f.file_name, f.mime_type, f.size_bytes, $7, true, now(), null, 'generado'
         from public.stored_files f where f.id = $8`,
        [r.type, r.slug, r.scopeId, r.scope, r.kind, r.title.trim(), pos, fileId],
      );
      out.inserted++;
    }
  }
  return out;
}

/**
 * Claves de corrección de todas las evaluaciones de clase y de los parciales de módulo de lo
 * publicado. Usa lo guardado desde el panel si existe y, si no, el material del código. Carga los
 * módulos del sitio con Vite para que funcionen los alias y las importaciones del proyecto.
 */
async function syncKeys(db) {
  const { createServer } = await import("vite");
  const vite = await createServer({
    root,
    configFile: false,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false },
    resolve: { alias: { "@": join(root, "src") } },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const catalog = await vite.ssrLoadModule("/src/data/catalog.ts");
    const classes = await vite.ssrLoadModule("/src/data/classes/index.ts");
    const overrides = await vite.ssrLoadModule("/src/lib/content-overrides.ts");
    const path = await vite.ssrLoadModule("/src/lib/learning-path.ts");
    const saved = (
      await db.query("select item_type, item_slug, published, data from public.academic_content")
    ).rows;
    const items = [
      ...catalog.allPrograms.map((p) => ({
        type: "program",
        slug: p.slug,
        published: p.published,
      })),
      ...catalog.allCourses.map((c) => ({ type: "course", slug: c.slug, published: c.published })),
    ];
    const out = { items: 0, keys: 0 };
    for (const it of items) {
      const row = saved.find((s) => s.item_type === it.type && s.item_slug === it.slug);
      if (!(row?.published ?? it.published)) continue;
      if (!row?.data?.curriculum) await classes.loadClassContent(it.slug);
      const curriculum = row?.data?.curriculum ?? overrides.baseCurriculum(it.type, it.slug);
      const list = [
        ...(path.getLearningPath(it.type, it.slug, row?.data?.curriculum)?.classes ?? []),
        ...(curriculum?.stages ?? [])
          .flatMap((s) => s.modules)
          .filter((m) => m.exam)
          .map((m) => ({ id: `parcial:${m.id}`, evaluation: m.exam })),
      ].filter((c) => c.evaluation?.questions?.length);
      out.items++;
      for (const c of list) {
        out.keys++;
        if (dryRun) continue;
        await db.query(
          `insert into public.evaluation_keys (item_slug, class_id, questions, attempts_allowed, passing_grade, updated_at)
           values ($1, $2, $3, $4, $5, now())
           on conflict (item_slug, class_id) do update set questions = excluded.questions,
             attempts_allowed = excluded.attempts_allowed, passing_grade = excluded.passing_grade, updated_at = now()`,
          [
            it.slug,
            c.id,
            JSON.stringify(c.evaluation.questions),
            c.evaluation.attemptsAllowed,
            c.evaluation.passingGrade,
          ],
        );
      }
    }
    return out;
  } finally {
    await vite.close();
  }
}

/** Comprueba desde la base que cada archivo cargado esté entero, con la misma huella y sea un PDF. */
async function verify(db, files) {
  const bad = [];
  for (const [sha] of files) {
    const res = await db.query(
      `select id, complete, size_bytes = length(content) as size_ok, encode(sha256(content), 'hex') = sha256 as sha_ok,
              substring(content from 1 for 5) = '%PDF-'::bytea as pdf_ok
       from public.stored_files where sha256 = $1 and bucket = 'class-materials'`,
      [sha],
    );
    const r = res.rows[0];
    if (!r || !r.complete || !r.size_ok || !r.sha_ok || !r.pdf_ok) bad.push(sha);
  }
  const orphans = await db.query(
    `select count(*)::int as n from public.stored_files f where f.bucket = 'class-materials' and f.owner_id is null
       and not exists (select 1 from public.class_materials m where m.file_id = f.id)`,
  );
  return { checked: files.size, bad, orphans: orphans.rows[0].n };
}

const report = { fecha: new Date().toISOString(), probar: dryRun };
const db = dryRun && !process.env.DATABASE_URL ? null : await connect();
try {
  if (!onlyKeys) {
    const { rows, files } = readManifest();
    report.filas = rows.length;
    report.archivosDistintos = files.size;
    report.megas =
      Math.round(([...files.values()].reduce((n, f) => n + f.size, 0) / 1048576) * 10) / 10;
    console.log(
      `Manifiesto correcto: ${rows.length} filas, ${files.size} archivos (${report.megas} MB).`,
    );
    if (db) {
      const { ids, created } = await loadFiles(db, files);
      report.archivosNuevos = created;
      console.log(`Archivos: ${created} nuevos, ${files.size - created} ya estaban.`);
      if (!dryRun) {
        report.material = await loadMaterials(db, rows, ids);
        console.log(
          `Material: ${report.material.inserted} nuevos, ${report.material.updated} actualizados, ${report.material.unchanged} sin cambios, ${report.material.skippedPanel.length} respetados porque los cambió un propietario.`,
        );
        report.verificacion = await verify(db, files);
        console.log(
          `Verificación: ${report.verificacion.checked - report.verificacion.bad.length} de ${report.verificacion.checked} archivos correctos. Sin uso: ${report.verificacion.orphans}.`,
        );
      }
    }
  }
  if (withKeys && db) {
    report.claves = await syncKeys(db);
    console.log(
      `Claves de corrección: ${report.claves.keys} evaluaciones y parciales en ${report.claves.items} formaciones.`,
    );
  }
} finally {
  await db?.end();
}
const out = join(
  dir ?? tmpdir(),
  `informe-carga-${report.fecha.slice(0, 19).replace(/:/g, "-")}.json`,
);
writeFileSync(out, JSON.stringify(report, null, 2));
console.log(`Informe: ${out}`);
if (report.verificacion?.bad.length) process.exit(2);
