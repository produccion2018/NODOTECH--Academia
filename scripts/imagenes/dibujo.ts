/** Piezas para dibujar las imágenes educativas de las clases en SVG, sin dependencias. */

export const W = 800;
export const C = {
  fondo: "#0a0a0b",
  panel: "#17181a",
  panel2: "#232529",
  linea: "#4b4e55",
  texto: "#ffffff",
  suave: "#c3c6cc",
  teal: "#c6ff3d",
  oro: "#ffd23f",
  rojo: "#f29191",
};
const SANS = "Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO = "'JetBrains Mono', Menlo, Consolas, 'DejaVu Sans Mono', monospace";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Ancho estimado de un texto, con margen para que entre con cualquier tipografía del sistema. */
export const ancho = (s: string, size: number, mono = false, bold = false) =>
  [...s].length * size * (mono ? 0.605 : bold ? 0.6 : 0.555);

export function partir(s: string, max: number, size: number, mono = false, bold = false) {
  const lines: string[] = [];
  let line = "";
  for (const word of s.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && ancho(next, size, mono, bold) > max) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

type Opts = {
  size?: number;
  fill?: string;
  bold?: boolean;
  mono?: boolean;
  anchor?: "start" | "middle" | "end";
};

export function texto(x: number, y: number, s: string, o: Opts = {}) {
  const { size = 18, fill = C.texto, bold, mono, anchor = "start" } = o;
  return `<text x="${r(x)}" y="${r(y)}" font-size="${size}" fill="${fill}"${bold ? ' font-weight="700"' : ""}${mono ? ' class="m"' : ""}${anchor === "start" ? "" : ` text-anchor="${anchor}"`} xml:space="preserve">${esc(s)}</text>`;
}

/** Texto partido en renglones. `y` es el borde superior. */
export function parrafo(x: number, y: number, s: string, max: number, o: Opts = {}) {
  const size = o.size ?? 18;
  const lines = partir(s, max, size, o.mono, o.bold);
  const step = Math.round(size * 1.35);
  return {
    svg: lines.map((l, i) => texto(x, y + size + i * step, l, o)).join(""),
    h: lines.length * step,
  };
}

export const r = (n: number) => Math.round(n * 10) / 10;

export function caja(
  x: number,
  y: number,
  w: number,
  h: number,
  o: { fill?: string; stroke?: string; rx?: number; sw?: number; dash?: boolean } = {},
) {
  const { fill = C.panel, stroke = C.linea, rx = 10, sw = 1.5, dash } = o;
  return `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="6 5"' : ""}/>`;
}

export function linea(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  o: { stroke?: string; sw?: number; dash?: boolean; flecha?: boolean } = {},
) {
  const { stroke = C.linea, sw = 2, dash, flecha } = o;
  let head = "";
  if (flecha) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p = (d: number) => `${r(x2 - 11 * Math.cos(a + d))},${r(y2 - 11 * Math.sin(a + d))}`;
    head = `<polygon points="${r(x2)},${r(y2)} ${p(0.45)} ${p(-0.45)}" fill="${stroke}"/>`;
  }
  return `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" stroke="${stroke}" stroke-width="${sw}"${dash ? ' stroke-dasharray="6 5"' : ""}/>${head}`;
}

export function numero(x: number, y: number, n: number) {
  return `<circle cx="${r(x)}" cy="${r(y)}" r="12" fill="${C.oro}"/>${texto(x, y + 5.5, String(n), { size: 15, bold: true, fill: C.fondo, anchor: "middle" })}`;
}

/** Íconos de línea de 48 × 48 centrados en (x, y). */
const TRAZOS: Record<string, string> = {
  pc: '<rect x="4" y="7" width="40" height="26" rx="3"/><path d="M24 33v8M14 41h20"/>',
  movil: '<rect x="13" y="3" width="22" height="42" rx="4"/><path d="M21 39h6"/>',
  router:
    '<rect x="4" y="25" width="40" height="15" rx="3"/><path d="M11 33h.1M18 33h.1M13 25V11M35 25V11"/>',
  switch:
    '<rect x="3" y="16" width="42" height="17" rx="3"/><path d="M10 25h4M18 25h4M26 25h4M34 25h4"/>',
  wifi: '<path d="M5 19c11-10 27-10 38 0M12 27c7-6 17-6 24 0M18 34c4-3 8-3 12 0M24 41h.1"/>',
  servidor:
    '<rect x="8" y="5" width="32" height="16" rx="3"/><rect x="8" y="26" width="32" height="16" rx="3"/><path d="M15 13h.1M15 34h.1M22 13h11M22 34h11"/>',
  nube: '<path d="M14 38h21a9 9 0 0 0 1-18 13 13 0 0 0-25 2 8 8 0 0 0 3 16z"/>',
  bd: '<ellipse cx="24" cy="11" rx="16" ry="6"/><path d="M8 11v26c0 8 32 8 32 0V11M8 24c0 8 32 8 32 0"/>',
  persona: '<circle cx="24" cy="15" r="9"/><path d="M7 43c1-20 33-20 34 0"/>',
  candado:
    '<rect x="9" y="21" width="30" height="22" rx="4"/><path d="M15 21v-6a9 9 0 0 1 18 0v6M24 30v5"/>',
  sobre: '<rect x="4" y="10" width="40" height="28" rx="3"/><path d="M5 13l19 14 19-14"/>',
  tuerca:
    '<circle cx="24" cy="24" r="7"/><path d="M24 5v8M24 35v8M5 24h8M35 24h8M10.500 10.500l6 6M31.500 31.500l6 6M37.500 10.500l-6 6M16.500 31.500l-6 6"/>',
  doc: '<path d="M11 4h18l9 9v31H11zM29 4v9h9M17 22h14M17 29h14M17 36h9"/>',
  tienda: '<path d="M7 20v23h34V20M4 20l5-14h30l5 14zM20 43V29h9v14"/>',
  robot:
    '<rect x="8" y="15" width="32" height="25" rx="5"/><path d="M24 15V7M18 26h.1M30 26h.1M18 33h12M4 24v8M44 24v8"/>',
  escudo:
    '<path d="M24 4l17 6v13c0 11-8 18-17 21C15 41 7 34 7 23V10z"/><path d="M16 24l6 6 11-12"/>',
  alerta: '<path d="M24 6l20 36H4zM24 19v11M24 36h.1"/>',
  camara: '<rect x="4" y="13" width="28" height="23" rx="3"/><path d="M32 22l12-7v19l-12-7"/>',
  carpeta: '<path d="M4 39V9h15l5 6h20v24z"/>',
  chip: '<rect x="12" y="12" width="24" height="24" rx="3"/><path d="M19 4v8M29 4v8M19 36v8M29 36v8M4 19h8M4 29h8M36 19h8M36 29h8"/>',
  grafico: '<path d="M6 5v37h38M14 35V24M23 35V13M32 35V19"/>',
  lupa: '<circle cx="20" cy="20" r="14"/><path d="M30 30l13 13"/>',
};

export function icono(tipo: string, x: number, y: number, color = C.teal, escala = 1) {
  const trazo = TRAZOS[tipo];
  if (!trazo) throw new Error(`Ícono desconocido: ${tipo}`);
  return `<g transform="translate(${r(x - 24 * escala)} ${r(y - 24 * escala)}) scale(${escala})" fill="none" stroke="${color}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round">${trazo}</g>`;
}

export function svg(alto: number, alt: string, cuerpo: string) {
  const h = Math.ceil(alto);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(alt)}" font-family="${SANS}"><style>.m{font-family:${MONO};font-variant-ligatures:none}</style><rect width="${W}" height="${h}" fill="${C.fondo}"/>${cuerpo}</svg>\n`;
}
