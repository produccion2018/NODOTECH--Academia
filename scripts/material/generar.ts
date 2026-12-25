/**
 * Genera los PDF de todo el material, sin navegador, y un manifiesto para cargarlos en la base.
 *
 *   bun scripts/material/generar.ts --out <carpeta> [--solo <slug>[,<slug>]]
 *
 * Un material compartido por varias carreras se escribe una vez y tiene una fila por cada una. Los
 * parciales no se exportan: el PDF mostraría las preguntas antes de rendirlos.
 */
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { jsPDF } from "jspdf";
import { createServer } from "vite";

const root = join(import.meta.dirname, "../..");
const argument = (name: string) => {
  const at = process.argv.indexOf(`--${name}`);
  return at < 0 ? undefined : process.argv[at + 1];
};
const out = argument("out") ?? join(root, "material-generado");
const only = argument("solo")?.split(",");

// Vite resuelve los alias y `import.meta.glob`, que fuera de él no existen.
const vite = await createServer({
  root,
  configFile: false,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false },
  resolve: { alias: { "@": join(root, "src") } },
  optimizeDeps: { noDiscovery: true, include: [] },
});
const load = <T>(path: string) => vite.ssrLoadModule(path) as Promise<T>;
const { courses, programs } =
  await load<typeof import("../../src/data/catalog")>("/src/data/catalog.ts");
const { loadClassContent } = await load<typeof import("../../src/data/classes")>(
  "/src/data/classes/index.ts",
);
const { baseCurriculum } = await load<typeof import("../../src/lib/content-overrides")>(
  "/src/lib/content-overrides.ts",
);
const { buildClassPdf, buildSheetPdf, pdfFileName } =
  await load<typeof import("../../src/lib/class-pdf")>("/src/lib/class-pdf.ts");
const { guideSheet, milestoneSheet, projectSheet, syllabusSheet } = await load<
  typeof import("../../src/data/material/sheets")
>("/src/data/material/sheets.ts");
const { diskAssets } = await load<typeof import("./recursos")>("/scripts/material/recursos.ts");

type Row = {
  type: "program" | "course";
  slug: string;
  scope: "programa" | "modulo" | "clase";
  scopeId: string;
  kind: "diapositivas" | "guia" | "ejercicio";
  title: string;
  path: string;
  bytes: number;
  sha256: string;
};

const rows: Row[] = [];
const written = new Map<string, Pick<Row, "path" | "bytes" | "sha256">>();

/** Escribe el PDF una sola vez por contenido. La fecha y el identificador se fijan para que el mismo contenido dé el mismo archivo. */
async function save(
  row: Omit<Row, "path" | "bytes" | "sha256">,
  source: unknown,
  build: () => Promise<jsPDF>,
) {
  const key = createHash("sha256")
    .update(JSON.stringify([row.kind, source]))
    .digest("hex");
  let file = written.get(key);
  if (!file) {
    const doc = await build();
    doc.setCreationDate(new Date("2026-01-01T00:00:00Z"));
    doc.setFileId(key.slice(0, 32).toUpperCase());
    const data = Buffer.from(doc.output("arraybuffer"));
    const folder = join(row.type === "program" ? "carreras" : "cursos", row.slug, row.scope);
    mkdirSync(join(out, folder), { recursive: true });
    const name = pdfFileName(`${row.kind} ${row.title}`)
      .replace(/^nodotech-/, "")
      .replace(/\.pdf$/, `-${key.slice(0, 6)}.pdf`);
    const path = join(folder, name);
    writeFileSync(join(out, path), data);
    file = { path, bytes: data.length, sha256: createHash("sha256").update(data).digest("hex") };
    written.set(key, file);
  }
  rows.push({ ...row, ...file });
}

const items = [
  ...courses.filter((c) => c.published).map((c) => ({ type: "course" as const, ...c })),
  ...programs.filter((p) => p.published).map((p) => ({ type: "program" as const, ...p })),
].filter((item) => !only || only.includes(item.slug));

for (const { type, slug, title } of items) {
  await loadClassContent(slug);
  const curriculum = baseCurriculum(type, slug);
  if (!curriculum) throw new Error(`Sin temario: ${slug}`);
  const program = { type, slug, scope: "programa" as const };

  const syllabus = syllabusSheet(title, curriculum);
  await save(
    { ...program, scopeId: "temario", kind: "guia", title: `Temario: ${title}` },
    syllabus,
    () => buildSheetPdf(syllabus, diskAssets),
  );

  for (const [scopeId, deck] of [
    ["bienvenida", curriculum.welcome],
    ["introduccion", curriculum.intro],
  ] as const)
    if (deck)
      await save({ ...program, scopeId, kind: "diapositivas", title: deck.title }, deck, () =>
        buildClassPdf(deck, undefined, diskAssets),
      );

  for (const mod of curriculum.stages.flatMap((stage) => stage.modules)) {
    const scope = { type, slug, scope: "modulo" as const, scopeId: mod.id };
    const { presentation, guide } = mod;
    if (presentation)
      await save(
        { ...scope, kind: "diapositivas", title: `Módulo: ${mod.title}` },
        presentation,
        () => buildClassPdf(presentation, undefined, diskAssets),
      );
    if (guide) {
      const sheet = guideSheet(title, mod, guide);
      await save(
        { ...scope, kind: "ejercicio", title: `Guía de actividades: ${guide.title}` },
        sheet,
        () => buildSheetPdf(sheet, diskAssets),
      );
    }
    for (const cls of mod.units.flatMap((unit) => unit.classes)) {
      const lesson = { type, slug, scope: "clase" as const, scopeId: cls.id };
      const slides = cls.presentation;
      if (slides?.slides.length)
        await save(
          { ...lesson, kind: "diapositivas", title: `${slides.tag}: ${cls.title}` },
          slides,
          () => buildClassPdf(slides, undefined, diskAssets),
        );
      const {
        id: _id,
        topics: _topics,
        script: _script,
        presentation: _presentation,
        ...study
      } = cls;
      if (cls.theory)
        await save(
          { ...lesson, kind: "guia", title: `Material de estudio: ${cls.title}` },
          study,
          () => buildClassPdf(undefined, cls, diskAssets),
        );
    }
  }

  for (const [i, item] of (curriculum.milestones ?? []).entries()) {
    const sheet = milestoneSheet(title, item, i);
    await save(
      {
        ...program,
        scopeId: item.id,
        kind: "ejercicio",
        title: `Preentrega ${i + 1}: ${item.title}`,
      },
      sheet,
      () => buildSheetPdf(sheet, diskAssets),
    );
  }
  if (curriculum.finalProject.brief) {
    const sheet = projectSheet(title, curriculum);
    await save(
      {
        ...program,
        scopeId: "proyecto-final",
        kind: "ejercicio",
        title: `Proyecto final: ${title}`,
      },
      sheet,
      () => buildSheetPdf(sheet, diskAssets),
    );
  }
  console.log(slug, rows.filter((r) => r.slug === slug && r.type === type).length, "materiales");
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "manifiesto.json"), JSON.stringify(rows, null, 1));
const total = [...written.values()].reduce((sum, file) => sum + file.bytes, 0);
console.log(
  `${rows.length} materiales, ${written.size} archivos, ${(total / 1048576).toFixed(1)} MB`,
);
await vite.close();
process.exit(0);
