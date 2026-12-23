import type { Concept, SlideDiagram } from "@/data/curriculum-types";

/** Los diagramas y conceptos se editan en el panel como texto simple, una idea por línea. */

export type DiagramKind = SlideDiagram["kind"];

export const diagramHints: Record<DiagramKind, string> = {
  flujo: "Un paso por línea, en orden.",
  comparacion: "Una columna por línea. Ejemplo: Ventajas: rápido; económico",
  tabla: "La primera línea son los encabezados. Separa las columnas con |",
  barras: "Una barra por línea. Ejemplo: Enero: 120",
};

const toLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

function splitOnce(line: string): [string, string] {
  const at = line.indexOf(":");
  return at < 0 ? [line, ""] : [line.slice(0, at).trim(), line.slice(at + 1).trim()];
}

export function diagramToText(diagram: SlideDiagram): string {
  switch (diagram.kind) {
    case "flujo":
      return diagram.steps.join("\n");
    case "comparacion":
      return diagram.columns.map((c) => `${c.title}: ${c.items.join("; ")}`).join("\n");
    case "tabla":
      return [diagram.headers, ...diagram.rows].map((row) => row.join(" | ")).join("\n");
    case "barras":
      return diagram.items.map((i) => `${i.label}: ${i.value}`).join("\n");
  }
}

export function textToDiagram(kind: DiagramKind, text: string, unit?: string): SlideDiagram {
  const list = toLines(text);
  switch (kind) {
    case "flujo":
      return { kind, steps: list };
    case "comparacion":
      return {
        kind,
        columns: list.map((line) => {
          const [title, items] = splitOnce(line);
          return {
            title,
            items: items
              .split(";")
              .map((i) => i.trim())
              .filter(Boolean),
          };
        }),
      };
    case "tabla": {
      const [headers = [], ...rows] = list.map((line) => line.split("|").map((c) => c.trim()));
      return { kind, headers, rows };
    }
    case "barras":
      return {
        kind,
        items: list.map((line) => {
          const at = line.lastIndexOf(":");
          const label = at < 0 ? line : line.slice(0, at).trim();
          const value =
            at < 0
              ? 0
              : Number(
                  line
                    .slice(at + 1)
                    .trim()
                    .replace(",", "."),
                );
          return { label, value: Number.isFinite(value) ? value : 0 };
        }),
        ...(unit ? { unit } : {}),
      };
  }
}

export const conceptsToText = (concepts: Concept[]) =>
  concepts.map((c) => `${c.term}: ${c.definition}`).join("\n");

export const textToConcepts = (text: string): Concept[] =>
  toLines(text).map((line) => {
    const [term, definition] = splitOnce(line);
    return { term, definition };
  });
