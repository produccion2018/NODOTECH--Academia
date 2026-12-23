import type { jsPDF } from "jspdf";
import type { CurriculumClass, Presentation, Slide, SlideDiagram } from "@/data/curriculum-types";

/**
 * PDF de una clase: las mismas diapositivas que se ven en pantalla, con fondo oscuro, y después el
 * material de estudio en hojas A4 blancas para imprimir. Se arma en el navegador con el contenido
 * vigente, así que incluye lo que los propietarios hayan editado en el panel.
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
  accent: Color;
  gold: Color;
};

const DARK: Theme = {
  background: [11, 19, 34],
  panel: [20, 32, 54],
  border: [52, 71, 106],
  text: [238, 242, 248],
  soft: [180, 192, 211],
  accent: [53, 201, 184],
  gold: [226, 187, 98],
};
const LIGHT: Theme = {
  background: [255, 255, 255],
  panel: [243, 246, 250],
  border: [205, 214, 226],
  text: [20, 32, 48],
  soft: [84, 99, 120],
  accent: [0, 118, 108],
  gold: [150, 100, 10],
};

const LINE = 1.42;

export type PdfAssets = {
  /** Contenido de cada tipografía en base64. */
  fonts: Record<FontKey, string>;
  /** Convierte la imagen de una diapositiva en un JPEG, o null si no se puede leer. */
  image: (src: string) => Promise<{ data: string; width: number; height: number } | null>;
};

class Writer {
  y = 0;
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
      this.doc.setTextColor(...(piece.color ?? color));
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
      for (let i = 0; i < count; i++)
        this.drawLine(
          lines[start + i]!,
          this.left + pad,
          this.y + pad + i * step,
          size,
          this.theme.text,
        );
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
    let x = this.left;
    wrapped.forEach((lines, i) => {
      lines.forEach((line, j) =>
        this.drawLine(
          line,
          x + pad,
          this.y + pad - 2 + j * step,
          size,
          bold ? this.theme.accent : this.theme.text,
        ),
      );
      x += widths[i] ?? 60;
    });
    this.y += height;
    this.doc.setDrawColor(...this.theme.border);
    this.doc.setLineWidth(bold ? 1 : 0.5);
    this.doc.line(this.left, this.y, this.left + this.width, this.y);
    return height;
  }

  diagram(diagram: SlideDiagram, size: number) {
    if (diagram.kind === "tabla") {
      const columns = Math.max(diagram.headers.length, ...diagram.rows.map((r) => r.length), 1);
      const weights = Array.from({ length: columns }, (_, i) => {
        const cells = [diagram.headers[i] ?? "", ...diagram.rows.map((r) => r[i] ?? "")];
        return Math.min(42, Math.max(9, ...cells.map((c) => plain(c).length)));
      });
      const total = weights.reduce((a, b) => a + b, 0);
      const widths = weights.map((w) => (w / total) * this.width);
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
          let y = this.y + 12;
          for (const line of column.title) {
            this.drawLine(line, x + 12, y, size, this.theme.accent);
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
        this.doc.setFillColor(...this.theme.accent);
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

const SLIDE = { width: 960, height: 540, margin: 56, top: 52, bottom: 44 };
const SHEET = { width: 595, height: 842, margin: 52, top: 60, bottom: 56 };

function footer(w: Writer, left: string, right: string) {
  const y = w.page.height - 30;
  w.drawLine(
    w.wrap([{ text: left, font: "regular" }], 9, w.width - 90)[0] ?? [],
    w.left,
    y,
    9,
    w.theme.soft,
  );
  const [line = []] = w.wrap([{ text: right, font: "regular" }], 9, 90);
  const width = line.reduce((sum, p) => sum + p.width, 0);
  w.drawLine(line, w.left + w.width - width, y, 9, w.theme.soft);
}

async function drawSlide(
  w: Writer,
  slide: Slide,
  position: string,
  image: PdfAssets["image"],
  scale: number,
) {
  const open = (title: string) => {
    w.doc.addPage([w.page.width, w.page.height], "landscape");
    w.doc.setFillColor(...w.theme.background);
    w.doc.rect(0, 0, w.page.width, w.page.height, "F");
    w.y = w.page.top;
    w.text(position, { size: 11, color: w.theme.accent, gap: 6 });
    const big = title === slide.title;
    for (const line of w.wrap(inline(title, true), big ? 28 : 18, w.width)) {
      w.drawLine(line, w.left, w.y, big ? 28 : 18, w.theme.text);
      w.y += (big ? 28 : 18) * 1.25;
    }
    w.y += 16;
  };
  w.nextPage = () => open(`${slide.title} (continúa)`);
  open(slide.title);

  if (slide.points?.length) w.bullets(slide.points, 16 * scale, 7 * scale);
  if (slide.points?.length && (slide.diagram || slide.code)) w.y += 6;
  if (slide.diagram) w.diagram(slide.diagram, 14 * scale);
  if (slide.image) {
    const picture = await image(slide.image);
    if (picture) {
      const noteHeight = slide.note
        ? w.wrap(inline(slide.note), 13, w.width - 14).length * w.lineHeight(13) + 18
        : 0;
      if (w.limit - w.y - noteHeight < 170) w.nextPage();
      const zoom = Math.min(
        w.width / picture.width,
        (w.limit - w.y - noteHeight) / picture.height,
        1,
      );
      w.doc.addImage(
        picture.data,
        "JPEG",
        w.left,
        w.y,
        picture.width * zoom,
        picture.height * zoom,
      );
      w.y += picture.height * zoom + 12;
    } else w.text(slide.imageAlt || `Imagen: ${slide.image}`, { size: 13, color: w.theme.soft });
  }
  if (slide.code) w.code(slide.code.source, 12.5 * scale);
  if (slide.note) {
    const size = slide.image ? 13 : 13 * scale;
    w.y += 4;
    w.need(w.lineHeight(size));
    const from = w.y;
    const page = w.doc.getNumberOfPages();
    w.text(slide.note, { size, color: w.theme.soft, x: w.left + 14 });
    w.doc.setDrawColor(...w.theme.gold);
    w.doc.setLineWidth(2);
    if (w.doc.getNumberOfPages() === page) w.doc.line(w.left + 2, from + 3, w.left + 2, w.y);
  }
}

/** Usa la letra más grande con la que la diapositiva entra en una página; si no entra, continúa en otra. */
async function fitSlide(w: Writer, slide: Slide, position: string, image: PdfAssets["image"]) {
  const before = w.doc.getNumberOfPages();
  for (const scale of [1.5, 1.25, 1]) {
    await drawSlide(w, slide, position, image, scale);
    if (scale === 1 || w.doc.getNumberOfPages() === before + 1) return;
    while (w.doc.getNumberOfPages() > before) w.doc.deletePage(w.doc.getNumberOfPages());
  }
}

function drawStudyMaterial(w: Writer, cls: CurriculumClass) {
  const heading = (text: string) => {
    w.need(70);
    w.y += 12;
    w.text(text, { size: 15, bold: true, color: w.theme.accent, gap: 6 });
  };
  const theory = (text: string) => {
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
  };

  w.nextPage();
  w.text("Material de estudio", { size: 10, color: w.theme.accent });
  w.text(cls.title, { size: 21, bold: true, gap: 6 });
  if (cls.description) w.text(cls.description, { size: 11, color: w.theme.soft, gap: 4 });
  if (cls.durationMinutes)
    w.text(`Duración estimada: ${cls.durationMinutes} minutos`, { size: 10, color: w.theme.soft });

  if (cls.concepts?.length) {
    heading("Conceptos clave");
    for (const c of cls.concepts) w.text(`**${c.term}:** ${c.definition}`, { size: 10.5, gap: 4 });
  }
  if (cls.theory) {
    heading("Explicación");
    theory(cls.theory);
  }
  if (cls.example) {
    heading("Ejemplo práctico");
    if (cls.exampleLanguage) w.code(cls.example, 8.6);
    else theory(cls.example);
  }
  if (cls.activity) {
    const { activity } = cls;
    heading(`Actividad: ${activity.title}`);
    if (activity.objective) w.text(`**Objetivo:** ${activity.objective}`, { size: 10.5, gap: 4 });
    if (activity.durationMinutes)
      w.text(`**Tiempo estimado:** ${activity.durationMinutes} min`, { size: 10.5, gap: 4 });
    theory(activity.instructions);
    const list = (title: string, items?: string[]) => {
      if (!items?.length) return;
      w.need(44);
      w.text(title, { size: 10.5, bold: true, gap: 3 });
      w.bullets(items, 10.5, 3);
      w.y += 5;
    };
    list("Qué necesitas", activity.resources);
    if (activity.deliverable)
      w.text(`**Qué entregas:** ${activity.deliverable}`, { size: 10.5, gap: 6 });
    list("Cómo se evalúa", activity.criteria);
  }
  if (cls.resources?.length) {
    heading("Recursos adicionales");
    for (const resource of cls.resources) {
      w.need(36);
      w.text(resource.title || resource.url, { size: 10.5, bold: true });
      const top = w.y;
      const page = w.doc.getNumberOfPages();
      w.text(resource.url, { size: 9, color: w.theme.accent, gap: 5 });
      if (w.doc.getNumberOfPages() === page)
        w.doc.link(w.left, top, w.width, w.y - top, { url: resource.url });
    }
  }
}

/** Arma el documento. Los archivos llegan por `assets` para poder probarlo sin navegador. */
export async function buildClassPdf(
  presentation: Presentation,
  cls: CurriculumClass | undefined,
  assets: PdfAssets,
): Promise<jsPDF> {
  const { jsPDF: PDF } = await import("jspdf");
  const doc = new PDF({
    orientation: "landscape",
    unit: "pt",
    format: [SLIDE.width, SLIDE.height],
    compress: true,
  });
  for (const key of Object.keys(FONTS) as FontKey[]) {
    const { file, family, style } = FONTS[key];
    doc.addFileToVFS(file, assets.fonts[key]);
    doc.addFont(file, family, style);
  }
  const title = cls?.title ?? presentation.title;
  doc.setProperties({
    title: `${title} · NODOTECH`,
    author: "NODOTECH",
    subject: "Material de clase",
  });
  doc.setLanguage("es-CO");

  const w = new Writer(doc, DARK, SLIDE, () => undefined);
  const total = presentation.slides.length;
  for (const [i, slide] of presentation.slides.entries())
    await fitSlide(
      w,
      slide,
      `${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
      assets.image,
    );
  const slidePages = doc.getNumberOfPages() - 1;

  if (cls && (cls.theory || cls.concepts?.length || cls.activity)) {
    w.theme = LIGHT;
    w.page = SHEET;
    w.nextPage = () => {
      doc.addPage([SHEET.width, SHEET.height], "portrait");
      w.y = SHEET.top;
    };
    drawStudyMaterial(w, cls);
  }

  // jsPDF empieza con una hoja en blanco que no se usa.
  doc.deletePage(1);
  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page);
    w.theme = page <= slidePages ? DARK : LIGHT;
    w.page = page <= slidePages ? SLIDE : SHEET;
    footer(w, `NODOTECH · ${title}`, `${page} de ${pages}`);
  }
  return doc;
}

async function toBase64(response: Response) {
  if (!response.ok) throw new Error(`No se pudo leer ${response.url}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000)
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

/** Pasa la imagen por un lienzo: así un SVG o un PNG terminan en un formato que el PDF acepta. */
async function rasterize(src: string) {
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    await img.decode();
    const width = img.naturalWidth || 800;
    const height = img.naturalHeight || 450;
    const factor = Math.min(2.5, 2000 / width);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * factor);
    canvas.height = Math.round(height * factor);
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.fillStyle = `rgb(${DARK.background.join(",")})`;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { data: canvas.toDataURL("image/jpeg", 0.92), width, height };
  } catch {
    // Una imagen de otro sitio puede no permitir la copia: el PDF lleva su descripción.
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

export async function downloadClassPdf(presentation: Presentation, cls?: CurriculumClass) {
  const [regular, bold, mono] = await Promise.all(
    (["regular", "bold", "mono"] as const).map(async (key) =>
      toBase64(await fetch(`/fonts/${FONTS[key].file}`)),
    ),
  );
  const doc = await buildClassPdf(presentation, cls, {
    fonts: { regular: regular!, bold: bold!, mono: mono! },
    image: rasterize,
  });
  doc.save(pdfFileName(cls?.title ?? presentation.title));
}
