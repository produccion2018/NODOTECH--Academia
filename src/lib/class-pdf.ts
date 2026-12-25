import type { jsPDF } from "jspdf";
import type {
  Activity,
  CurriculumClass,
  Presentation,
  Slide,
  SlideDiagram,
  SlideLook,
} from "@/data/curriculum-types";

import { photoCredit, photos } from "@/data/material/fotos";
import {
  hexToRgb,
  iconCircles,
  pointIcons,
  pointsInColumns,
  presenterSpace,
  columnIcons,
  comparisonInCircles,
  coverPhotoWidth,
  coverTag,
  isNumbered,
  isStatement,
  slideColors,
  slideLook,
  slideTexture,
  statementWidth,
  titleLines,
  type PointIcon,
} from "./slide-theme";
import { checkSvg, iconSvg } from "./slide-icons";

/**
 * PDF del material. Las diapositivas son las mismas que se ven en pantalla (16:9, estilo de
 * slide-theme.ts); el material de estudio, las guías y las preentregas van en hojas A4 blancas para
 * imprimir. Se arma con el contenido vigente, así que incluye lo que los propietarios hayan editado.
 * Funciona en el navegador y fuera de él: lo que cambia es de dónde salen los archivos (`PdfAssets`).
 */

type Color = [number, number, number];
type FontKey = "regular" | "bold" | "mono";
type Run = { text: string; font: FontKey; color?: Color };
type Piece = Run & { width: number };

const FONTS: Record<FontKey, { file: string; family: string; style: "normal" | "bold" }> = {
  regular: { file: "Inter-Regular.ttf", family: "Inter", style: "normal" },
  bold: { file: "Inter-Bold.ttf", family: "Inter", style: "bold" },
  mono: { file: "JetBrainsMono-Regular.ttf", family: "JetBrainsMono", style: "normal" },
};

type Theme = {
  background: Color;
  panel: Color;
  border: Color;
  text: Color;
  soft: Color;
  /** Rellenos y trazos destacados. */
  accent: Color;
  /** Texto destacado: el lima no se lee sobre blanco. */
  accentText: Color;
  code: Color;
  bar: Color;
  headFill: Color;
  headText: Color;
};

const c = hexToRgb;
const DARK: Theme = {
  background: c(slideColors.dark),
  panel: c(slideColors.darkPanel),
  border: c(slideColors.darkBorder),
  text: c(slideColors.white),
  soft: c(slideColors.darkSoft),
  accent: c(slideColors.lime),
  accentText: c(slideColors.lime),
  code: c(slideColors.lime),
  bar: c(slideColors.lime),
  headFill: c(slideColors.lime),
  headText: c(slideColors.ink),
};
const LIGHT: Theme = {
  background: c(slideColors.light),
  panel: c(slideColors.lightPanel),
  border: c(slideColors.lightBorder),
  text: c(slideColors.ink),
  soft: c(slideColors.lightSoft),
  accent: c(slideColors.ink),
  accentText: c(slideColors.ink),
  code: c(slideColors.lightCode),
  bar: c(slideColors.lightBar),
  headFill: c(slideColors.ink),
  headText: c(slideColors.white),
};

const LINE = 1.42;

export type Picture = { data: string; width: number; height: number };

export type PdfAssets = {
  /** Contenido de cada tipografía en base64. */
  fonts: Record<FontKey, string>;
  /**
   * Convierte una imagen en un JPEG, o null si no se puede leer. Con `ratio` (ancho entre alto), la
   * recorta por el centro a esa proporción.
   */
  image: (src: string, ratio?: number) => Promise<Picture | null>;
  /** Dibuja un SVG como PNG transparente. Sin esta función los puntos van numerados. */
  icon?: (svg: string) => Promise<string | null>;
};

class Writer {
  y = 0;
  /** En los bloques de código las letras van en el color del texto. */
  private plainMono = false;
  private glyphs = {} as Record<FontKey, (code: number) => boolean>;

  constructor(
    readonly doc: jsPDF,
    public theme: Theme,
    public page: { width: number; height: number; margin: number; top: number; bottom: number },
    /** Abre una página nueva y deja `y` en su comienzo. */
    public nextPage: () => void,
  ) {
    for (const key of Object.keys(FONTS) as FontKey[]) {
      this.font(key);
      const { metadata } = doc.getFont() as unknown as {
        metadata: { characterToGlyph: (code: number) => number };
      };
      this.glyphs[key] = (code) => Boolean(metadata.characterToGlyph(code));
    }
  }

  get left() {
    return this.page.margin;
  }
  get width() {
    return this.page.width - 2 * this.page.margin;
  }
  get limit() {
    return this.page.height - this.page.bottom;
  }

  font(key: FontKey) {
    this.doc.setFont(FONTS[key].family, FONTS[key].style);
  }

  /** Cambia de tipografía las letras que faltan y descarta las que no existen en ninguna. */
  private fallback(run: Run): Run[] {
    const out: Run[] = [];
    for (const char of run.text) {
      const code = char.codePointAt(0)!;
      const order: FontKey[] = run.font === "mono" ? ["mono", "regular"] : [run.font, "mono"];
      const font = order.find((key) => this.glyphs[key](code));
      if (!font) continue;
      const last = out.at(-1);
      if (last?.font === font) last.text += char;
      else out.push({ ...run, text: char, font });
    }
    return out;
  }

  /** Si ninguna palabra es más ancha que el renglón: así un título no se parte a mitad de palabra. */
  wordsFit(runs: Run[], size: number, max: number) {
    return runs.every((run) =>
      run.text.split(/\s+/).every((text) => this.measure({ ...run, text }, size) <= max),
    );
  }

  private measure(run: Run, size: number) {
    this.font(run.font);
    this.doc.setFontSize(size);
    return this.doc.getTextWidth(run.text);
  }

  /** Parte un texto en renglones que caben en `max`, sin cortar palabras salvo las muy largas. */
  wrap(runs: Run[], size: number, max: number, preserve = false): Piece[][] {
    const lines: Piece[][] = [[]];
    let used = 0;
    const push = (run: Run) => {
      const width = this.measure(run, size);
      lines.at(-1)!.push({ ...run, width });
      used += width;
    };
    const breakLine = () => {
      lines.push([]);
      used = 0;
    };
    for (const run of runs.flatMap((r) => this.fallback(r))) {
      for (const token of run.text.split(/(\s+)/).filter(Boolean)) {
        const width = this.measure({ ...run, text: token }, size);
        if (used + width <= max) {
          if (used > 0 || preserve || token.trim()) push({ ...run, text: token });
          continue;
        }
        if (!token.trim() && !preserve) continue;
        if (used > 0 && width <= max) {
          breakLine();
          push({ ...run, text: token });
          continue;
        }
        let part = "";
        for (const char of token) {
          if (used + this.measure({ ...run, text: part + char }, size) > max && part) {
            push({ ...run, text: part });
            breakLine();
            part = "";
          }
          part += char;
        }
        if (part) push({ ...run, text: part });
      }
    }
    return lines;
  }

  drawLine(pieces: Piece[], x: number, top: number, size: number, color: Color) {
    let cursor = x;
    for (const piece of pieces) {
      this.font(piece.font);
      this.doc.setFontSize(size);
      this.doc.setTextColor(
        ...(piece.color ??
          (piece.font === "mono" && size > 9 && !this.plainMono ? this.theme.code : color)),
      );
      this.doc.text(piece.text, cursor, top + size);
      cursor += piece.width;
    }
  }

  lineHeight(size: number) {
    return size * LINE;
  }

  /** Escribe un texto con salto de página entre renglones. */
  text(
    text: string,
    options: {
      size: number;
      color?: Color;
      bold?: boolean;
      x?: number;
      max?: number;
      gap?: number;
    },
  ) {
    const { size, color = this.theme.text, bold, gap = 0 } = options;
    const x = options.x ?? this.left;
    const max = options.max ?? this.page.width - this.page.margin - x;
    for (const paragraph of text.split("\n"))
      for (const line of this.wrap(inline(paragraph, bold), size, max)) {
        this.need(this.lineHeight(size));
        this.drawLine(line, x, this.y, size, color);
        this.y += this.lineHeight(size);
      }
    this.y += gap;
  }

  need(height: number) {
    if (this.y + height > this.limit + 0.5) this.nextPage();
  }

  bullets(items: string[], size: number, gap: number) {
    for (const item of items) {
      this.need(
        this.lineHeight(size) * Math.min(2, this.wrap(inline(item), size, this.width - 20).length),
      );
      this.doc.setFillColor(...this.theme.accent);
      this.doc.circle(this.left + 4, this.y + size * 0.72, size * 0.15, "F");
      this.text(item, { size, x: this.left + 18, gap });
    }
  }

  box(x: number, y: number, w: number, h: number, stroke = this.theme.border) {
    this.doc.setFillColor(...this.theme.panel);
    this.doc.setDrawColor(...stroke);
    this.doc.setLineWidth(0.8);
    this.doc.roundedRect(x, y, w, h, 6, 6, "FD");
  }

  code(source: string, size: number) {
    const pad = 12;
    const lines = source
      .replace(/\t/g, "  ")
      .split("\n")
      .flatMap((line) =>
        this.wrap([{ text: line, font: "mono" }], size, this.width - 2 * pad, true),
      );
    const step = size * 1.5;
    let start = 0;
    while (start < lines.length) {
      this.need(2 * pad + step * Math.min(3, lines.length - start));
      const count = Math.max(
        1,
        Math.min(lines.length - start, Math.floor((this.limit - this.y - 2 * pad) / step)),
      );
      this.box(this.left, this.y, this.width, count * step + 2 * pad);
      this.plainMono = true;
      for (let i = 0; i < count; i++)
        this.drawLine(
          lines[start + i]!,
          this.left + pad,
          this.y + pad + i * step,
          size,
          this.theme.text,
        );
      this.plainMono = false;
      this.y += count * step + 2 * pad + 10;
      start += count;
    }
  }

  /** Dibuja las celdas de una fila y devuelve su alto. Con `measureOnly` solo lo calcula. */
  row(cells: string[], widths: number[], size: number, bold: boolean, measureOnly = false) {
    const pad = 8;
    const wrapped = cells.map((cell, i) =>
      this.wrap(inline(cell, bold), size, (widths[i] ?? 60) - 2 * pad),
    );
    const step = this.lineHeight(size);
    const height = Math.max(...wrapped.map((lines) => lines.length)) * step + 2 * pad - 2;
    if (measureOnly) return height;
    if (bold) {
      this.doc.setFillColor(...this.theme.headFill);
      this.doc.rect(this.left, this.y, this.width, height, "F");
    }
    let x = this.left;
    wrapped.forEach((lines, i) => {
      lines.forEach((line, j) =>
        this.drawLine(
          line,
          x + pad,
          this.y + pad - 2 + j * step,
          size,
          bold ? this.theme.headText : this.theme.text,
        ),
      );
      x += widths[i] ?? 60;
    });
    this.y += height;
    this.doc.setDrawColor(...this.theme.border);
    this.doc.setLineWidth(0.6);
    if (!bold) this.doc.line(this.left, this.y, this.left + this.width, this.y);
    return height;
  }

  diagram(diagram: SlideDiagram, size: number) {
    if (diagram.kind === "tabla") {
      const columns = Math.max(diagram.headers.length, ...diagram.rows.map((r) => r.length), 1);
      const weights = Array.from({ length: columns }, (_, i) => {
        const cells = [diagram.headers[i] ?? "", ...diagram.rows.map((r) => r[i] ?? "")];
        return Math.min(42, Math.max(2, ...cells.map((c) => plain(c).length)));
      });
      // Ninguna columna queda más angosta que la palabra más larga de su encabezado.
      const least = weights.map((_, i) =>
        Math.max(
          40,
          ...(diagram.headers[i] ?? "")
            .split(" ")
            .map((word) => this.measure({ text: word, font: "bold" }, size) + 18),
        ),
      );
      const spare = this.width - least.reduce((a, b) => a + b, 0);
      const total = weights.reduce((a, b) => a + b, 0);
      const widths = weights.map((w, i) =>
        spare > 0 ? least[i]! + (w / total) * spare : (w / total) * this.width,
      );
      const header = () => this.row(diagram.headers, widths, size, true);
      const firstRow = diagram.rows[0] ? this.row(diagram.rows[0], widths, size, false, true) : 0;
      this.need(this.row(diagram.headers, widths, size, true, true) + firstRow);
      header();
      for (const cells of diagram.rows) {
        if (this.y + this.row(cells, widths, size, false, true) > this.limit) {
          this.nextPage();
          header();
        }
        this.row(cells, widths, size, false);
      }
      this.y += 12;
      return;
    }

    if (diagram.kind === "comparacion") {
      const perRow = Math.min(
        diagram.columns.length,
        Math.max(1, Math.floor((this.width + 12) / 172)),
      );
      const w = (this.width - 12 * (perRow - 1)) / perRow;
      const step = this.lineHeight(size);
      for (let from = 0; from < diagram.columns.length; from += perRow) {
        const group = diagram.columns.slice(from, from + perRow).map((column) => ({
          title: this.wrap(inline(column.title, true), size, w - 24),
          items: column.items.map((item) => this.wrap(inline(item), size, w - 24)),
        }));
        const height = Math.max(
          ...group.map(
            (c) =>
              24 +
              c.title.length * step +
              c.items.reduce((s, lines) => s + lines.length * step + 5, 4),
          ),
        );
        this.need(height);
        group.forEach((column, i) => {
          const x = this.left + i * (w + 12);
          this.box(x, this.y, w, height);
          this.doc.setFillColor(...c(iconCircles[(from + i) % iconCircles.length]!.fill));
          this.doc.rect(x + 12, this.y - 1.5, 34, 4, "F");
          let y = this.y + 12;
          for (const line of column.title) {
            this.drawLine(line, x + 12, y, size, this.theme.accentText);
            y += step;
          }
          y += 4;
          for (const item of column.items) {
            for (const line of item) {
              this.drawLine(line, x + 12, y, size, this.theme.text);
              y += step;
            }
            y += 5;
          }
        });
        this.y += height + 12;
      }
      return;
    }

    if (diagram.kind === "flujo") {
      const gap = 26;
      const step = this.lineHeight(size);
      let x = this.left;
      let rowHeight = 0;
      const boxes = diagram.steps.map((s) => {
        const lines = this.wrap(inline(s, true), size, size * 10.7);
        const w = Math.max(...lines.map((l) => l.reduce((sum, p) => sum + p.width, 0)), 0) + 26;
        return { lines, w, h: lines.length * step + 20 };
      });
      // Primero se reparten en filas, para que todas las cajas de una fila midan lo mismo.
      const rows: (typeof boxes)[] = [[]];
      for (const box of boxes) {
        const used = rows.at(-1)!.reduce((sum, b) => sum + b.w + gap, 0);
        if (used + box.w > this.width && rows.at(-1)!.length) rows.push([]);
        rows.at(-1)!.push(box);
      }
      rows.forEach((row, r) => {
        rowHeight = Math.max(...row.map((b) => b.h));
        this.need(rowHeight);
        x = this.left;
        row.forEach((box, i) => {
          if (i > 0 || r > 0) {
            const middle = this.y + rowHeight / 2;
            this.doc.setDrawColor(...this.theme.accent);
            this.doc.setFillColor(...this.theme.accent);
            this.doc.setLineWidth(1.4);
            this.doc.line(x + 4, middle, x + gap - 9, middle);
            this.doc.triangle(
              x + gap - 4,
              middle,
              x + gap - 11,
              middle - 4,
              x + gap - 11,
              middle + 4,
              "F",
            );
            x += gap;
          }
          const w = Math.min(box.w, this.left + this.width - x);
          this.box(x, this.y, w, rowHeight, this.theme.accent);
          const top = this.y + (rowHeight - box.lines.length * step) / 2;
          box.lines.forEach((line, j) => {
            const lineWidth = line.reduce((sum, p) => sum + p.width, 0);
            this.drawLine(line, x + (w - lineWidth) / 2, top + j * step, size, this.theme.text);
          });
          x += w;
        });
        this.y += rowHeight + 12;
      });
      return;
    }

    const max = Math.max(...diagram.items.map((item) => item.value), 1);
    for (const item of diagram.items) {
      this.need(this.lineHeight(size) + 20);
      const value = `${item.value.toLocaleString("es-CO")}${diagram.unit ? ` ${diagram.unit}` : ""}`;
      const [line = []] = this.wrap([{ text: value, font: "bold" }], size, this.width);
      const valueWidth = line.reduce((sum, p) => sum + p.width, 0);
      const top = this.y;
      this.text(item.label, { size, max: this.width - valueWidth - 16 });
      this.drawLine(line, this.left + this.width - valueWidth, top, size, this.theme.text);
      this.doc.setFillColor(...this.theme.border);
      this.doc.roundedRect(this.left, this.y + 2, this.width, 8, 4, 4, "F");
      const w = (this.width * Math.max(0, item.value)) / max;
      if (w > 8) {
        this.doc.setFillColor(...this.theme.bar);
        this.doc.roundedRect(this.left, this.y + 2, w, 8, 4, 4, "F");
      }
      this.y += 20;
    }
    this.y += 6;
  }
}

/** Fragmentos de `código` y **negrita**, igual que en pantalla (RichText). */
function inline(text: string, bold = false): Run[] {
  const base: FontKey = bold ? "bold" : "regular";
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part): Run => {
      if (part.length > 2 && part.startsWith("`") && part.endsWith("`"))
        return { text: part.slice(1, -1), font: "mono" };
      if (part.length > 4 && part.startsWith("**") && part.endsWith("**"))
        return { text: part.slice(2, -2), font: "bold" };
      return { text: part, font: base };
    });
}

const plain = (text: string) =>
  inline(text)
    .map((run) => run.text)
    .join("");

const SLIDE = { width: 960, height: 540, margin: 56, top: 40, bottom: 50 };
const SHEET = { width: 595, height: 842, margin: 52, top: 74, bottom: 56 };
/** Hasta dónde llega el espacio del docente, desde el borde de arriba y desde el derecho. */
const PRESENTER = SLIDE.width * (presenterSpace.size + presenterSpace.margin) + 8;
const PHOTO_WIDTH = SLIDE.width * coverPhotoWidth;

const lineWidth = (line: Piece[]) => line.reduce((sum, piece) => sum + piece.width, 0);

/** Isotipo de NODOTECH, con las mismas medidas que LogoMark. */
function logo(w: Writer, x: number, y: number, size: number, light: boolean) {
  const { doc } = w;
  const k = size / 42;
  doc.setFillColor(18, 40, 76);
  doc.roundedRect(x, y, size, size, 13 * k, 13 * k, "F");
  doc.setDrawColor(140, 152, 172);
  doc.setLineWidth(1.8 * k);
  doc.line(x + 12 * k, y + 29.5 * k, x + 30 * k, y + 11.5 * k);
  doc.setFillColor(20, 184, 166);
  doc.circle(x + 12 * k, y + 29.5 * k, 3.5 * k, "F");
  doc.circle(x + 21 * k, y + 20.5 * k, 3.5 * k, "F");
  doc.setFillColor(217, 164, 65);
  doc.circle(x + 30 * k, y + 11.5 * k, 3.5 * k, "F");
  const text = size * 0.5;
  const [line = []] = w.wrap(
    [
      { text: "NODO", font: "bold", color: light ? c(slideColors.ink) : c(slideColors.white) },
      { text: "TECH", font: "bold", color: light ? [13, 122, 112] : [45, 200, 184] },
    ],
    text,
    400,
  );
  w.drawLine(line, x + size + size * 0.25, y + size * 0.5 - text * 0.65, text, w.theme.text);
}

/** En las diapositivas el logo va abajo a la derecha, así que el número acompaña al título. */
function footer(w: Writer, left: string, right: string, slide: boolean) {
  const y = w.page.height - 30;
  const write = (text: string, max: number) => w.wrap([{ text, font: "regular" }], 9, max)[0] ?? [];
  if (slide) {
    w.drawLine(write(`${right} · ${left}`, w.width - 130), w.left, y, 9, w.theme.soft);
    return;
  }
  const line = write(right, 90);
  w.drawLine(line, w.left + w.width - lineWidth(line), y, 9, w.theme.soft);
  w.drawLine(write(left, w.width - 90), w.left, y, 9, w.theme.soft);
}

/** Imágenes y aspecto de cada página, compartidos por todo el documento. */
type Studio = {
  assets: PdfAssets;
  pages: { look: SlideLook | "hoja"; number: number }[];
  picture: (src: string, ratio?: number) => Promise<Picture | null>;
  icon: (icon: PointIcon) => Promise<string | null>;
  check: () => Promise<string | null>;
};

function createStudio(assets: PdfAssets): Studio {
  const pictures = new Map<string, Promise<Picture | null>>();
  const icons = new Map<string, Promise<string | null>>();
  return {
    assets,
    pages: [],
    picture: (src, ratio) => {
      const key = `${src}#${ratio ?? ""}`;
      if (!pictures.has(key)) pictures.set(key, assets.image(src, ratio));
      return pictures.get(key)!;
    },
    icon: async ({ icon, stroke }) => {
      if (!icon || !assets.icon) return null;
      const key = `${icon}${stroke}`;
      if (!icons.has(key)) icons.set(key, assets.icon(iconSvg(icon, stroke)));
      return icons.get(key)!;
    },
    check: async () => {
      if (!assets.icon) return null;
      if (!icons.has("marca")) icons.set("marca", assets.icon(checkSvg(slideColors.lime)));
      return icons.get("marca")!;
    },
  };
}

/** Renglones del título ya partidos para que entren en `max`. */
function titleBlock(w: Writer, slide: Slide, light: boolean, split: boolean) {
  const runs = titleLines(slide, split).map((line) =>
    line.map(({ text, strong }): Run => ({
      text,
      font: "bold",
      ...(strong && !light ? { color: c(slideColors.lime) } : {}),
    })),
  );
  return {
    lines: (size: number, max: number) => runs.flatMap((line) => w.wrap(line, size, max)),
    wordsFit: (size: number, max: number) => runs.every((line) => w.wordsFit(line, size, max)),
  };
}

async function drawCircle(
  w: Writer,
  studio: Studio,
  point: PointIcon,
  index: number,
  x: number,
  y: number,
  radius: number,
) {
  const { doc } = w;
  doc.setFillColor(...c(point.fill));
  doc.circle(x, y, radius, "F");
  const png = await studio.icon(point);
  if (png) {
    const size = radius * 1.12;
    const alias = `${point.icon}${point.stroke}`;
    doc.addImage(png, "PNG", x - size / 2, y - size / 2, size, size, alias, "FAST");
    return;
  }
  const size = radius * 0.95;
  const [line = []] = w.wrap([{ text: String(index + 1), font: "bold" }], size, 200);
  w.drawLine(line, x - lineWidth(line) / 2, y - size * 0.64, size, c(point.stroke));
}

/** Columnas con un círculo cada una, unidos por una línea fina. */
async function drawCircles(
  w: Writer,
  studio: Studio,
  columns: { title?: string; items: string[] }[],
  scale: number,
  numbered = false,
) {
  const icons = columnIcons(columns, numbered);
  const size = (columns.some((column) => column.title) ? 15.5 : 17) * scale;
  const step = w.lineHeight(size);
  const width = w.width / columns.length;
  const radius = 36 * Math.min(scale, 1.2);
  const blocks = columns.map(({ title, items }) => [
    ...(title ? [w.wrap(inline(title, true), size * 1.1, width - 28)] : []),
    ...items.map((item) => w.wrap(inline(item), size, width - 28)),
  ]);
  const gap = 7 * scale;
  const height =
    2 * radius +
    20 +
    Math.max(...blocks.map((b) => b.reduce((sum, lines) => sum + lines.length * step + gap, 0))) +
    8;
  w.need(height);
  const middle = (i: number) => w.left + (i + 0.5) * width;
  w.doc.setDrawColor(...c(w.theme === DARK ? slideColors.darkBorder : "#cecece"));
  w.doc.setLineWidth(1);
  w.doc.line(middle(0), w.y + radius, middle(columns.length - 1), w.y + radius);
  for (const [i, block] of blocks.entries()) {
    await drawCircle(w, studio, icons[i]!, i, middle(i), w.y + radius, radius);
    let y = w.y + 2 * radius + 20;
    block.forEach((lines, k) => {
      const letter = columns[i]!.title && k === 0 ? size * 1.1 : size;
      for (const line of lines) {
        w.drawLine(line, middle(i) - lineWidth(line) / 2, y, letter, w.theme.text);
        y += step;
      }
      y += gap;
    });
  }
  w.y += height;
}

async function drawPoints(w: Writer, studio: Studio, slide: Slide, scale: number) {
  const points = slide.points?.filter(Boolean) ?? [];
  const alone = !slide.diagram && !slide.code && !slide.image;
  if (points.length === 1 || (points.length && slide.code)) {
    for (const point of points)
      w.text(point, { size: (alone ? 22 : 16) * scale, max: 780, color: w.theme.text, gap: 8 });
    return;
  }
  const numbered = isNumbered(slide);
  if (alone && pointsInColumns(slide)) {
    await drawCircles(
      w,
      studio,
      points.map((point) => ({ items: [point] })),
      scale,
      numbered,
    );
    return;
  }

  const icons = pointIcons(points, numbered);
  const check = w.theme === DARK && !numbered ? await studio.check() : null;
  const size = 15.5 * scale;
  const radius = 14 * Math.min(scale, 1.4);
  const perRow = alone && points.length >= 5 ? 2 : 1;
  const gap = 32;
  const width = (w.width - gap * (perRow - 1)) / perRow;
  for (let from = 0; from < points.length; from += perRow) {
    const row = points
      .slice(from, from + perRow)
      .map((point) => w.wrap(inline(point), size, width - 2 * radius - 16));
    const height = Math.max(
      2 * radius,
      ...row.map((lines) => lines.length * w.lineHeight(size) + 2),
    );
    w.need(height);
    for (const [i, lines] of row.entries()) {
      const x = w.left + i * (width + gap);
      const index = from + i;
      const side = radius * 1.5;
      if (check)
        w.doc.addImage(
          check,
          "PNG",
          x + radius - side / 2,
          w.y + radius - side / 2,
          side,
          side,
          "marca",
          "FAST",
        );
      else await drawCircle(w, studio, icons[index]!, index, x + radius, w.y + radius, radius);
      const text = lines.length * w.lineHeight(size);
      const top = w.y + Math.max(0, radius - (lines.length > 1 ? w.lineHeight(size) : text) / 2);
      lines.forEach((line, j) =>
        w.drawLine(line, x + 2 * radius + 16, top + j * w.lineHeight(size), size, w.theme.text),
      );
    }
    w.y += height + 11 * scale;
  }
}

/** Logo de las diapositivas, abajo a la derecha. */
const slideLogo = (w: Writer, light: boolean) =>
  logo(w, w.page.width - 40 - 92, w.page.height - 44, 24, light);

/** Frase sola: título centrado y texto en un recuadro de borde fino. */
async function drawStatement(w: Writer, studio: Studio, slide: Slide) {
  drawBackground(w, await studio.picture(slideTexture));
  slideLogo(w, false);
  const title = titleBlock(w, slide, false, true);
  const text = slide.points?.find(Boolean);
  // Centrado y con este ancho, el título no llega al espacio del docente.
  const titleWidth = w.page.width - 2 * (PRESENTER + 8);
  const boxWidth = text ? w.page.width * statementWidth(text) : 0;
  const measure = (size: number, body: number) => {
    const lines = title.lines(size, titleWidth);
    const box = text ? w.wrap(inline(text), body, boxWidth - 2 * body * 1.4) : [];
    const note = slide.note ? w.wrap(inline(slide.note), body * 0.75, 700) : [];
    const boxHeight = box.length ? box.length * w.lineHeight(body) + body * 2 : 0;
    const height =
      lines.length * size * 1.16 +
      (box.length ? 30 + boxHeight : 0) +
      (note.length ? 20 + note.length * w.lineHeight(body * 0.75) : 0);
    return { size, body, lines, box, note, boxHeight, height };
  };
  const options = [
    [56, 25],
    [50, 23],
    [44, 21],
    [38, 19],
    [32, 17],
    [28, 14.5],
    [24, 12],
  ].map(([size, body]) => measure(size!, body!));
  const chosen =
    options.find(
      (o) => o.height <= 410 && o.lines.length <= 3 && title.wordsFit(o.size, titleWidth),
    ) ?? options.at(-1)!;
  const { size, body, lines, box, note, boxHeight, height } = chosen;
  const center = (line: Piece[], y: number, letter: number, color: Color) =>
    w.drawLine(line, (w.page.width - lineWidth(line)) / 2, y, letter, color);
  let y = Math.max(36, (w.page.height - 24 - height) / 2);
  for (const line of lines) {
    center(line, y, size, w.theme.text);
    y += size * 1.16;
  }
  if (box.length) {
    y += 30;
    w.doc.setDrawColor(...c(slideColors.lime));
    w.doc.setLineWidth(1.2);
    w.doc.rect((w.page.width - boxWidth) / 2, y, boxWidth, boxHeight, "S");
    box.forEach((line, i) =>
      center(line, y + body * 0.95 + i * w.lineHeight(body), body, w.theme.text),
    );
    y += boxHeight;
  }
  y += 20;
  note.forEach((line, i) =>
    center(line, y + i * w.lineHeight(body * 0.75), body * 0.75, w.theme.soft),
  );
}

function drawBackground(w: Writer, texture: Picture | null) {
  const { doc, page } = w;
  doc.addPage([page.width, page.height], "landscape");
  doc.setFillColor(...w.theme.background);
  doc.rect(0, 0, page.width, page.height, "F");
  if (texture)
    doc.addImage(texture.data, "JPEG", 0, 0, page.width, page.height, slideTexture, "FAST");
}

async function drawCover(w: Writer, studio: Studio, slide: Slide, tag: string) {
  drawBackground(w, await studio.picture(slideTexture));
  const photo = slide.photo ? photos[slide.photo] : undefined;
  const ratio = PHOTO_WIDTH / w.page.height;
  const picture = photo && (await studio.picture(photo.src, ratio));
  if (photo && picture) {
    w.doc.addImage(
      picture.data,
      "JPEG",
      0,
      0,
      PHOTO_WIDTH,
      w.page.height,
      `${photo.src}#portada`,
      "FAST",
    );
    const credit = w.wrap([{ text: photoCredit(photo), font: "regular" }], 7.5, PHOTO_WIDTH - 28);
    const top = w.page.height - 12 - credit.length * 11;
    w.doc.setFillColor(...w.theme.background);
    w.doc.rect(8, top - 2, Math.max(...credit.map(lineWidth)) + 12, credit.length * 11 + 4, "F");
    credit.forEach((line, i) => w.drawLine(line, 14, top + i * 11, 7.5, w.theme.soft));
  }
  slideLogo(w, false);
  const left = picture ? PHOTO_WIDTH + 52 : w.left;
  const width = w.page.width - left - 44;
  const title = titleBlock(w, slide, false, true);
  const size =
    [52, 46, 40, 34, 28].find(
      (s) =>
        title.lines(s, width).length <= 4 &&
        title.lines(s, width).length * s <= 190 &&
        title.wordsFit(s, width),
    ) ?? 24;
  const lines = title.lines(size, width);
  const [first = "", ...rest] = (slide.points ?? []).filter(Boolean);
  // Una fotografía dentro de la presentación acompaña una lista con marcas.
  const check = slide.id === "portada" || !rest.length ? null : await studio.check();
  const indent = check ? 32 : 0;
  let body = check ? 20 : 17;
  let blocks: Piece[][][] = [];
  let height = 0;
  for (; body >= 11; body -= 1) {
    blocks = [first, ...rest]
      .filter(Boolean)
      .map((p) => w.wrap(inline(p), body, width - 20 - indent));
    height =
      26 +
      lines.length * size * 1.14 +
      18 +
      blocks.flat().length * w.lineHeight(body) +
      blocks.length * 8;
    if (height <= 350) break;
  }
  // Solo el rótulo, que es corto, queda a la altura del espacio del docente.
  w.y = Math.max(PRESENTER - 26, (w.page.height - 24 - height) / 2);
  w.drawLine(
    w.wrap([{ text: tag.toUpperCase(), font: "regular" }], 15, width)[0] ?? [],
    left,
    w.y,
    15,
    w.theme.soft,
  );
  w.y += 26;
  for (const line of lines) {
    w.drawLine(line, left, w.y, size, w.theme.text);
    w.y += size * 1.14;
  }
  w.y += 18;
  blocks.forEach((block, i) => {
    if (check) w.doc.addImage(check, "PNG", left, w.y + 2, body, body, "marca", "FAST");
    for (const line of block) {
      w.drawLine(line, left + indent, w.y, body, i && !check ? w.theme.soft : w.theme.text);
      w.y += w.lineHeight(body);
    }
    w.y += 8;
  });
}

async function drawSlide(
  w: Writer,
  studio: Studio,
  slide: Slide,
  look: SlideLook,
  scale: number,
  shift: number,
) {
  const light = look === "clara";
  const texture = light ? null : await studio.picture(slideTexture);
  const open = (size: number) => {
    drawBackground(w, texture);
    slideLogo(w, light);
    w.y = w.page.top;
    for (const line of titleBlock(w, slide, light, false).lines(
      size,
      w.page.width - w.left - PRESENTER,
    )) {
      w.drawLine(line, w.left, w.y, size, w.theme.text);
      w.y += size * 1.2;
    }
    w.y = Math.max(w.y + size * 0.6, PRESENTER);
  };
  w.nextPage = () => open(22);
  open(slide.title.length > 60 ? 30 : slide.title.length > 30 ? 38 : 46);
  w.y += shift;

  await drawPoints(w, studio, slide, scale);
  if (slide.points?.length && (slide.diagram || slide.code)) w.y += 8;
  if (slide.diagram?.kind === "comparacion" && comparisonInCircles(slide.diagram.columns))
    await drawCircles(w, studio, slide.diagram.columns, scale);
  else if (slide.diagram) w.diagram(slide.diagram, 16 * scale);
  if (slide.image) {
    const picture = await studio.picture(slide.image);
    if (picture) {
      const noteHeight = slide.note
        ? w.wrap(inline(slide.note), 13, w.width - 14).length * w.lineHeight(13) + 18
        : 0;
      if (w.limit - w.y - noteHeight < 170) w.nextPage();
      const zoom = Math.min(
        w.width / picture.width,
        (w.limit - w.y - noteHeight) / picture.height,
        1.4,
      );
      const width = picture.width * zoom;
      const x = w.left + (w.width - width) / 2;
      w.doc.addImage(
        picture.data,
        "JPEG",
        x,
        w.y,
        width,
        picture.height * zoom,
        slide.image,
        "FAST",
      );
      w.y += picture.height * zoom + 12;
    } else w.text(slide.imageAlt || `Imagen: ${slide.image}`, { size: 13, color: w.theme.soft });
  }
  if (slide.code) w.code(slide.code.source, 13 * scale);
  if (slide.note) {
    const size = slide.image ? 13 : 13 * Math.min(scale, 1.45);
    w.y += 6;
    w.need(w.lineHeight(size));
    const from = w.y;
    const page = w.doc.getNumberOfPages();
    w.text(slide.note, { size, color: w.theme.soft, x: w.left + 16 });
    w.doc.setFillColor(...c(slideColors.lime));
    if (w.doc.getNumberOfPages() === page) w.doc.rect(w.left, from + 2, 4, w.y - from - 2, "F");
  }
  return w.y;
}

/** Usa la letra más grande con la que la diapositiva entra en una página; si no entra, continúa en otra. */
async function fitSlide(w: Writer, studio: Studio, slide: Slide, index: number, tag: string) {
  const look = slideLook(slide, index);
  w.theme = look === "clara" ? LIGHT : DARK;
  const before = w.doc.getNumberOfPages();
  if (look === "portada") await drawCover(w, studio, slide, tag);
  else if (isStatement(slide, look)) await drawStatement(w, studio, slide);
  else {
    // Un ejemplo corto va con letra más grande, mientras ningún renglón se parta.
    const longest = Math.max(
      0,
      ...(slide.code?.source.split("\n") ?? []).map(({ length }) => length),
    );
    const large = slide.code && !slide.diagram ? [2.1, 1.9, 1.7] : [];
    const scales = [
      ...large.filter((scale) => longest * 0.6 * 13 * scale <= w.width - 26),
      ...[1.5, 1.32, 1.16, 1, 0.9],
    ];
    for (const scale of scales) {
      const end = await drawSlide(w, studio, slide, look, scale, 0);
      const fits = w.doc.getNumberOfPages() === before + 1;
      if (!fits && scale === scales.at(-1)) break;
      // Lo que sobra abajo se reparte, para que la hoja no quede cargada arriba.
      const shift = fits && !slide.image ? Math.min((w.limit - end) * 0.4, 90) : 0;
      if (fits && shift < 8) break;
      while (w.doc.getNumberOfPages() > before) w.doc.deletePage(w.doc.getNumberOfPages());
      if (fits) {
        await drawSlide(w, studio, slide, look, scale, shift);
        break;
      }
    }
  }
  for (let page = before; page < w.doc.getNumberOfPages(); page++)
    studio.pages.push({ look, number: index + 1 });
}

/** Título de sección en una hoja, con la barra lima que identifica el material. */
function heading(w: Writer, text: string) {
  w.need(74);
  w.y += 14;
  w.doc.setFillColor(...c(slideColors.lime));
  w.doc.rect(w.left, w.y + 3, 5, 17, "F");
  w.text(text, { size: 15, bold: true, x: w.left + 14, gap: 7 });
}

/** Párrafos, subtítulos con «## » y listas con «- », igual que TheoryText. */
function theory(w: Writer, text: string) {
  for (const block of text.split(/\n\s*\n/).map((b) => b.trim())) {
    if (!block) continue;
    if (block.startsWith("## ")) {
      w.need(56);
      w.y += 6;
      w.text(block.slice(3), { size: 12.5, bold: true, gap: 3 });
    } else if (block.split("\n").every((row) => row.startsWith("- "))) {
      w.bullets(
        block.split("\n").map((row) => row.slice(2)),
        10.5,
        3,
      );
      w.y += 5;
    } else w.text(block, { size: 10.5, gap: 8 });
  }
}

function sheetList(w: Writer, title: string, items?: string[]) {
  if (!items?.length) return;
  w.need(44);
  w.text(title, { size: 10.5, bold: true, gap: 3 });
  w.bullets(items, 10.5, 3);
  w.y += 5;
}

function sheetTitle(w: Writer, kind: string, title: string, context?: string) {
  w.nextPage();
  w.text(kind.toUpperCase(), { size: 9.5, bold: true, color: w.theme.soft, gap: 2 });
  w.text(title, { size: 22, bold: true, gap: 4 });
  if (context) w.text(context, { size: 11, color: w.theme.soft, gap: 4 });
}

function drawActivity(w: Writer, activity: Partial<Activity>) {
  if (activity.objective) w.text(`**Objetivo:** ${activity.objective}`, { size: 10.5, gap: 4 });
  if (activity.durationMinutes)
    w.text(`**Tiempo estimado:** ${activity.durationMinutes} min`, { size: 10.5, gap: 4 });
  if (activity.instructions) theory(w, activity.instructions);
  sheetList(w, "Qué necesitas", activity.resources);
  if (activity.deliverable)
    w.text(`**Qué entregas:** ${activity.deliverable}`, { size: 10.5, gap: 6 });
  sheetList(w, "Cómo se evalúa", activity.criteria);
}

function drawStudyMaterial(w: Writer, cls: CurriculumClass) {
  sheetTitle(w, "Material de estudio", cls.title, cls.description);
  if (cls.durationMinutes)
    w.text(`Duración estimada: ${cls.durationMinutes} minutos`, { size: 10, color: w.theme.soft });

  if (cls.concepts?.length) {
    heading(w, "Conceptos clave");
    for (const concept of cls.concepts)
      w.text(`**${concept.term}:** ${concept.definition}`, { size: 10.5, gap: 4 });
  }
  if (cls.theory) {
    heading(w, "Explicación");
    theory(w, cls.theory);
  }
  if (cls.example) {
    heading(w, "Ejemplo práctico");
    if (cls.exampleLanguage) w.code(cls.example, 8.6);
    else theory(w, cls.example);
  }
  if (cls.activity) {
    heading(w, `Actividad: ${cls.activity.title}`);
    drawActivity(w, cls.activity);
  }
  if (cls.resources?.length) {
    heading(w, "Recursos adicionales");
    for (const resource of cls.resources) {
      w.need(36);
      w.text(resource.title || resource.url, { size: 10.5, bold: true });
      const top = w.y;
      const page = w.doc.getNumberOfPages();
      w.text(resource.url, { size: 9, color: w.theme.code, gap: 5 });
      if (w.doc.getNumberOfPages() === page)
        w.doc.link(w.left, top, w.width, w.y - top, { url: resource.url });
    }
  }
}

/** Hoja suelta: guía de actividades, preentrega o proyecto final. */
export type PdfSheet = {
  /** Qué documento es: «Guía de actividades», «Preentrega 1», «Proyecto final». */
  kind: string;
  title: string;
  /** Carrera o curso, y módulo. */
  context?: string;
  activity?: Partial<Activity>;
  /** Apartados propios del documento. */
  sections?: { title: string; text?: string; items?: string[] }[];
};

function drawSheet(w: Writer, sheet: PdfSheet) {
  sheetTitle(w, sheet.kind, sheet.title, sheet.context);
  if (sheet.activity) {
    heading(w, "Qué vas a hacer");
    drawActivity(w, sheet.activity);
  }
  for (const section of sheet.sections ?? []) {
    heading(w, section.title);
    if (section.text) theory(w, section.text);
    if (section.items?.length) w.bullets(section.items, 10.5, 4);
  }
}

async function createDocument(assets: PdfAssets, title: string, landscape: boolean) {
  const { jsPDF: PDF } = await import("jspdf");
  const page = landscape ? SLIDE : SHEET;
  const doc = new PDF({
    orientation: landscape ? "landscape" : "portrait",
    unit: "pt",
    format: [page.width, page.height],
    compress: true,
  });
  for (const key of Object.keys(FONTS) as FontKey[]) {
    const { file, family, style } = FONTS[key];
    doc.addFileToVFS(file, assets.fonts[key]);
    doc.addFont(file, family, style);
  }
  doc.setProperties({
    title: `${title} · NODOTECH`,
    author: "NODOTECH",
    subject: "Material de clase",
  });
  doc.setLanguage("es-CO");
  return doc;
}

function openSheets(w: Writer) {
  w.theme = LIGHT;
  w.page = SHEET;
  w.nextPage = () => {
    w.doc.addPage([SHEET.width, SHEET.height], "portrait");
    logo(w, SHEET.margin, 30, 24, true);
    w.y = SHEET.top;
  };
}

/** Quita la hoja en blanco con la que empieza jsPDF y numera las demás. */
function finish(w: Writer, studio: Studio, title: string, totalSlides: number) {
  const { doc } = w;
  doc.deletePage(1);
  const pages = doc.getNumberOfPages();
  const sheets = pages - studio.pages.length;
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page);
    const slide = studio.pages[page - 1];
    w.theme = slide && slide.look !== "clara" ? DARK : LIGHT;
    w.page = slide ? SLIDE : SHEET;
    if (slide?.look === "portada") continue;
    footer(
      w,
      `NODOTECH · ${title}`,
      slide
        ? `${slide.number} de ${totalSlides}`
        : `Hoja ${page - studio.pages.length} de ${sheets}`,
      Boolean(slide),
    );
  }
  return doc;
}

/**
 * Arma el PDF de una clase. Con `presentation`, las diapositivas; con `cls`, el material de estudio;
 * con los dos, las diapositivas primero. Los archivos llegan por `assets`.
 */
export async function buildClassPdf(
  presentation: Presentation | undefined,
  cls: CurriculumClass | undefined,
  assets: PdfAssets,
): Promise<jsPDF> {
  const title = cls?.title ?? presentation?.title ?? "";
  const doc = await createDocument(assets, title, Boolean(presentation));
  const w = new Writer(doc, DARK, SLIDE, () => undefined);
  const studio = createStudio(assets);
  for (const [i, slide] of (presentation?.slides ?? []).entries())
    await fitSlide(w, studio, slide, i, coverTag(presentation!, slide));

  if (cls && (cls.theory || cls.concepts?.length || cls.activity)) {
    openSheets(w);
    drawStudyMaterial(w, cls);
  }
  return finish(w, studio, title, presentation?.slides.length ?? 0);
}

/** Arma el PDF de una guía de actividades, una preentrega o un proyecto final. */
export async function buildSheetPdf(sheet: PdfSheet, assets: PdfAssets): Promise<jsPDF> {
  const doc = await createDocument(assets, `${sheet.kind}: ${sheet.title}`, false);
  const w = new Writer(doc, LIGHT, SHEET, () => undefined);
  openSheets(w);
  drawSheet(w, sheet);
  return finish(w, createStudio(assets), sheet.title, 0);
}

async function toBase64(response: Response) {
  if (!response.ok) throw new Error(`No se pudo leer ${response.url}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000)
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

async function loadImage(src: string) {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = src;
  await img.decode();
  return img;
}

function paint(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  return { canvas, context: canvas.getContext("2d") };
}

/** Pasa la imagen por un lienzo: así un SVG o un PNG terminan en un formato que el PDF acepta. */
async function rasterize(src: string, ratio?: number): Promise<Picture | null> {
  try {
    const img = await loadImage(src);
    const width = img.naturalWidth || 800;
    const height = img.naturalHeight || 450;
    const factor = src.endsWith(".svg") ? Math.min(2, 1600 / width) : Math.min(1, 1600 / width);
    // Sin proporción pedida se usa la imagen entera.
    const cutWidth = Math.min(width, height * (ratio ?? width / height));
    const cutHeight = cutWidth / (ratio ?? width / height);
    const { canvas, context } = paint(cutWidth * factor, cutHeight * factor);
    if (!context) return null;
    context.fillStyle = slideColors.dark;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(
      img,
      ((cutWidth - width) / 2) * factor,
      ((cutHeight - height) / 2) * factor,
      width * factor,
      height * factor,
    );
    return { data: canvas.toDataURL("image/jpeg", 0.85), width: cutWidth, height: cutHeight };
  } catch {
    // Una imagen de otro sitio puede no permitir la copia: el PDF lleva su descripción.
    return null;
  }
}

async function rasterizeIcon(svg: string) {
  try {
    const img = await loadImage(`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`);
    const { canvas, context } = paint(96, 96);
    context?.drawImage(img, 0, 0, 96, 96);
    return context ? canvas.toDataURL("image/png") : null;
  } catch {
    return null;
  }
}

export const pdfFileName = (title: string) =>
  `nodotech-${title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70)}.pdf`;

/** Tipografías e imágenes leídas desde el navegador. */
export async function browserAssets(): Promise<PdfAssets> {
  const [regular, bold, mono] = await Promise.all(
    (["regular", "bold", "mono"] as const).map(async (key) =>
      toBase64(await fetch(`/fonts/${FONTS[key].file}`)),
    ),
  );
  return {
    fonts: { regular: regular!, bold: bold!, mono: mono! },
    image: rasterize,
    icon: rasterizeIcon,
  };
}

/** Descarga las diapositivas, el material de estudio o los dos en un solo archivo. */
export async function downloadClassPdf(presentation?: Presentation, cls?: CurriculumClass) {
  const doc = await buildClassPdf(presentation, cls, await browserAssets());
  const title = cls?.title ?? presentation?.title ?? "clase";
  doc.save(pdfFileName(presentation ? title : `guia de estudio ${title}`));
}

export async function downloadSheetPdf(sheet: PdfSheet) {
  const doc = await buildSheetPdf(sheet, await browserAssets());
  doc.save(pdfFileName(`${sheet.kind} ${sheet.title}`));
}
