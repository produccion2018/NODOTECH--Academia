/**
 * Dibuja la imagen educativa de cada clase a partir de su ficha.
 *
 *   bun scripts/imagenes/generar.ts && bunx prettier --write src/data/classes/imagenes
 *
 * Fichas: scripts/imagenes/fichas/<archivo>.txt, una por clase, con el título exacto de la clase:
 *
 *   = Título de la clase
 *   escena: texto de la escena        (escenas en escenas.ts)
 *   Título de la diapositiva
 *   Explicación que acompaña a la imagen
 *   …líneas propias de la escena…     («## nota» agrega una nota numerada)
 *
 * Escribe public/material/<archivo>/<clase>.svg y src/data/classes/imagenes/<archivo>.ts.
 */
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { svg } from "./dibujo";
import { escenas } from "./escenas";

const raiz = join(import.meta.dir, "../..");
const fichas = join(import.meta.dir, "fichas");
const imagenes = join(raiz, "public/material");
const datos = join(raiz, "src/data/classes/imagenes");

const slug = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60)
    .replace(/-$/, "");

/** Lo que dice la imagen, en orden, para quien no la puede ver. */
function descripcion(tipo: string, extra: string, lineas: string[]) {
  const nodos = new Map<string, string>();
  for (const l of lineas) {
    const n = tipo === "red" && l.match(/^(\w+) \w+ [\d.]+,[\d.]+ (.+)$/);
    if (n) nodos.set(n[1]!, n[2]!);
  }
  const partes = lineas.flatMap((l) => {
    let t = l.trim();
    if (tipo === "red") {
      const u = t.match(/^(\w+)([>-])(\w+)(?: (.+))?$/);
      return u
        ? [
            `${nodos.get(u[1]!)} ${u[2] === ">" ? "lleva a" : "se conecta con"} ${nodos.get(u[3]!)}${u[4] ? ` (${u[4]})` : ""}`,
          ]
        : [];
    }
    if (["ventana", "documento", "telefono", "par"].includes(tipo)) {
      t = t
        .replace(/^> /, "")
        .replace(/^((?:kv|i|bar) [^=]*)=/, "$1: ")
        .replace(/^\S+ /, "");
      if (/^bar/.test(l.replace(/^> /, ""))) t = t.replace(/: (\d+)$/, " $1");
    }
    if (tipo === "hoja") t = t.replace(/(^|\| ?)[*!]/g, "$1").replace(/ ?\| ?/g, ", ");
    if (tipo === "cuadrante") t = t.replace(/ :: .*/, "");
    if (tipo === "grafico") t = t.replace(/^(cats|s) /, "").replace(/^min .*/, "");
    t = t.replace(/^> /, "").replace(/ :: /g, ": ").replace(/ ## /g, ": ");
    return t ? [t] : [];
  });
  const cabeza = [escenas[tipo]!.nombre, extra.replace(/ [|/] /g, ", ")].filter(Boolean).join(", ");
  return `${cabeza}. ${partes.join(". ")}`
    .replace(/([.?!…:])\. /g, "$1 ")
    .replace(/\s+/g, " ")
    .trim();
}

rmSync(imagenes, { recursive: true, force: true });
mkdirSync(datos, { recursive: true });
let total = 0;
const errores: string[] = [];
for (const archivo of readdirSync(fichas).filter((f) => f.endsWith(".txt"))) {
  const nombre = archivo.replace(".txt", "");
  mkdirSync(join(imagenes, nombre), { recursive: true });
  const entradas: string[] = [];
  const texto = readFileSync(join(fichas, archivo), "utf8");
  for (const bloque of texto.split(/^= /m).slice(1)) {
    const [clase = "", escena = "", titulo = "", nota = "", ...lineas] = bloque
      .trimEnd()
      .split("\n");
    const [tipo = "", ...resto] = escena.split(":");
    const extra = resto.join(":").trim();
    try {
      if (!escenas[tipo]) throw new Error(`escena desconocida «${tipo}»`);
      const { cuerpo, alto } = escenas[tipo].dibujar(lineas, extra);
      const alt = descripcion(tipo, extra, lineas);
      const ruta = `/material/${nombre}/${slug(clase)}.svg`;
      writeFileSync(join(raiz, "public", ruta), svg(alto, titulo, cuerpo));
      entradas.push(
        `  ${JSON.stringify(clase)}: {\n    src: ${JSON.stringify(ruta)},\n    title: ${JSON.stringify(titulo)},\n    note: ${JSON.stringify(nota)},\n    alt: ${JSON.stringify(alt)},\n  },`,
      );
      total++;
    } catch (e) {
      errores.push(`${nombre} › ${clase}: ${(e as Error).message}`);
    }
  }
  writeFileSync(
    join(datos, `${nombre}.ts`),
    `// Generado por scripts/imagenes/generar.ts a partir de fichas/${archivo}. No editar a mano.\nimport type { ClassImages } from "../complete";\n\nconst imagenes: ClassImages = {\n${entradas.join("\n")}\n};\n\nexport default imagenes;\n`,
  );
}
console.log(`${total} imágenes`);
if (errores.length) {
  console.error(errores.join("\n"));
  process.exit(1);
}
