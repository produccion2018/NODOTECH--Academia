import { C, W, ancho, caja, icono, linea, numero, parrafo, partir, r, texto } from "./dibujo";

/** Una escena recibe las líneas de la ficha y devuelve el dibujo con su alto. */
type Dibujo = { cuerpo: string; alto: number };
type Escena = (lineas: string[], extra: string) => Dibujo;

const M = 28;
const corta = (s: string, sep: string): [string, string] => {
  const i = s.indexOf(sep);
  return i < 0 ? [s, ""] : [s.slice(0, i).trimEnd(), s.slice(i + sep.length).trim()];
};

type Nota = { y: number; texto: string };

/** Notas numeradas a la derecha, cada una a la altura de lo que explica y sin pisarse. */
function notas(lista: Nota[], x: number, max: number, desde: number) {
  let y = desde;
  let cuerpo = "";
  lista.forEach((n, i) => {
    y = Math.max(y, n.y - 14);
    const p = parrafo(x + 34, y, n.texto, max - 34, { size: 17, fill: C.suave });
    cuerpo += numero(x + 12, y + 13, i + 1) + p.svg;
    y += p.h + 14;
  });
  return { cuerpo, fin: y };
}

function marco(x: number, y: number, w: number, h: number, titulo: string) {
  return (
    caja(x, y, w, h, { rx: 12 }) +
    linea(x, y + 36, x + w, y + 36, { sw: 1.5 }) +
    [0, 1, 2]
      .map((i) => `<circle cx="${x + 18 + i * 16}" cy="${y + 18}" r="4.500" fill="${C.linea}"/>`)
      .join("") +
    texto(x + 68, y + 24, titulo, { size: 15, mono: true, fill: C.suave })
  );
}

/** Código o terminal con notas en las líneas que importan. */
const codigo =
  (terminal: boolean): Escena =>
  (lineas, extra) => {
    const filas = lineas.map((l) => corta(l, " ## "));
    const largo = Math.max(...filas.map(([c]) => [...c].length), 20);
    const conNotas = filas.some(([, n]) => n);
    const size = Math.min(
      18,
      Math.floor((((conNotas ? 470 : 700) - 48) / (largo * 0.605)) * 2) / 2,
    );
    if (size < 13) throw new Error(`Línea de código muy larga (${largo})`);
    const w = conNotas ? Math.max(360, Math.min(478, largo * size * 0.605 + 52)) : W - 2 * M;
    const paso = 31;
    let cuerpo = "";
    const lista: Nota[] = [];
    filas.forEach(([c, n], i) => {
      const y = M + 50 + i * paso;
      if (n) {
        cuerpo += `<rect x="${M + 2}" y="${y}" width="${r(w - 4)}" height="${paso}" fill="${C.panel2}"/>`;
        cuerpo += numero(M + w, y + paso / 2, lista.length + 1);
        lista.push({ y: y + paso / 2, texto: n });
      }
      const orden = terminal && /^(\$|C:\\>) /.test(c);
      const comentario = /^\s*(\/\/|#|--|<!--)/.test(c) && !/^#[\w-]+\s*\{/.test(c);
      cuerpo += texto(M + 18, y + 21, c, {
        size,
        mono: true,
        fill: orden ? C.teal : comentario || terminal ? C.suave : C.texto,
      });
    });
    const alto = 62 + filas.length * paso;
    const lado = notas(lista, M + w + 26, W - M - (M + w + 26), M + 8);
    return {
      cuerpo:
        marco(M, M, w, alto, extra || (terminal ? "terminal" : "código")) + cuerpo + lado.cuerpo,
      alto: Math.max(M + alto, lado.fin - 8) + M,
    };
  };

/** Elementos de una pantalla o de un documento. Cada línea empieza con su tipo. */
function elementos(
  lineas: string[],
  x: number,
  y0: number,
  w: number,
  lista: Nota[] | null,
  tel = false,
) {
  let y = y0;
  let cuerpo = "";
  for (const l of lineas) {
    const [todo, nota] = corta(l, " ## ");
    const [tipo, t] = corta(todo, " ");
    const ini = y;
    if (tipo === "h") {
      const p = parrafo(x, y, t, w, { size: 22, bold: true });
      cuerpo += p.svg;
      y += p.h + 8;
    } else if (tipo === "p" || tipo === "s" || tipo === "x") {
      const p = parrafo(x, y, t, w, {
        size: tipo === "s" ? 14 : 17,
        fill: tipo === "x" ? C.rojo : tipo === "s" ? C.suave : C.texto,
      });
      cuerpo += p.svg;
      y += p.h + 9;
    } else if (tipo === "b" || tipo === "b2") {
      const an = Math.min(w, ancho(t, 17, false, true) + 36);
      cuerpo +=
        caja(
          x,
          y,
          an,
          38,
          tipo === "b"
            ? { fill: C.teal, stroke: C.teal, rx: 8 }
            : { fill: "none", stroke: C.teal, rx: 8 },
        ) +
        texto(x + an / 2, y + 25, t, {
          size: 17,
          bold: true,
          anchor: "middle",
          fill: tipo === "b" ? C.fondo : C.teal,
        });
      y += 50;
    } else if (tipo === "i") {
      const [et, val] = corta(t, "=");
      cuerpo +=
        texto(x, y + 15, et, { size: 15, fill: C.suave }) +
        caja(x, y + 22, w, 36, { fill: C.fondo, rx: 7 });
      if (val) cuerpo += texto(x + 12, y + 46, val, { size: 16 });
      y += 70;
    } else if (tipo === "img") {
      cuerpo +=
        caja(x, y, w, 84, { fill: C.panel2, rx: 8 }) +
        `<path d="M${r(x + w / 2 - 34)} ${y + 50}l20-24 14 15 9-9 24 18z" fill="${C.linea}"/>` +
        texto(x + w / 2, y + 74, t, { size: 14, fill: C.suave, anchor: "middle" });
      y += 96;
    } else if (tipo === "vid") {
      cuerpo +=
        caja(x, y, w, 96, { fill: C.panel2, rx: 8 }) +
        `<path d="M${r(x + w / 2 - 11)} ${y + 20}l26 17-26 17z" fill="${C.teal}"/>` +
        texto(x + w / 2, y + 82, t, { size: 14, fill: C.suave, anchor: "middle" });
      y += 108;
    } else if (tipo === "nav") {
      let nx = x;
      for (const item of t.split(",").map((s) => s.trim())) {
        const an = ancho(item, 15) + 18;
        if (nx + an > x + w) {
          nx = x;
          y += 28;
        }
        cuerpo += texto(nx, y + 17, item, { size: 15, fill: C.teal });
        nx += an;
      }
      y += 26;
      cuerpo += linea(x, y, x + w, y, { sw: 1 });
      y += 10;
    } else if (tipo === "yo" || tipo === "el") {
      const max = w * 0.84;
      const renglones = partir(t, max - 24, 16);
      const an = Math.min(max, Math.max(...renglones.map((s) => ancho(s, 16))) + 24);
      const alto = renglones.length * 22 + 14;
      const bx = tipo === "yo" ? x + w - an : x;
      cuerpo += caja(bx, y, an, alto, {
        fill: tipo === "yo" ? "#2f3f10" : C.panel2,
        stroke: "none",
        rx: 12,
      });
      cuerpo += parrafo(bx + 12, y + 6, t, max - 24, { size: 16 }).svg;
      y += alto + 9;
    } else if (tipo === "ok" || tipo === "no") {
      const p = parrafo(x + 28, y, t, w - 28, { size: 17 });
      cuerpo +=
        p.svg +
        `<path d="${tipo === "ok" ? `M${x + 2} ${y + 12}l6 7 12-14` : `M${x + 4} ${y + 5}l13 13m0-13l-13 13`}" fill="none" stroke="${tipo === "ok" ? C.teal : C.rojo}" stroke-width="3" stroke-linecap="round"/>`;
      y += p.h + 9;
    } else if (tipo === "kv") {
      const [k, v] = corta(t, "=");
      const p = parrafo(x + w * 0.42, y, v, w * 0.58, { size: 17 });
      const q = parrafo(x, y, k, w * 0.4, { size: 16, fill: C.suave });
      cuerpo += p.svg + q.svg;
      y += Math.max(p.h, q.h) + 6;
      cuerpo += linea(x, y, x + w, y, { sw: 1 });
      y += 8;
    } else if (tipo === "bar") {
      const [k, v] = corta(t, "=");
      cuerpo +=
        texto(x, y + 16, k, { size: 15, fill: C.suave }) +
        `<rect x="${x}" y="${y + 24}" width="${r((w * Number(v)) / 100)}" height="14" rx="4" fill="${C.teal}"/>`;
      y += 48;
    } else throw new Error(`Elemento desconocido: «${l}»`);
    if (nota && lista) {
      cuerpo += numero(x + w + (tel ? 16 : 18), (ini + y - 9) / 2, lista.length + 1);
      lista.push({ y: (ini + y - 9) / 2, texto: nota });
    }
  }
  return { cuerpo, fin: y };
}

const ventana: Escena = (lineas, extra) => {
  const w = 440;
  const lista: Nota[] = [];
  const e = elementos(lineas, M + 22, M + 52, w - 44, lista);
  const lado = notas(lista, M + w + 28, W - 2 * M - w - 28, M + 8);
  const alto = e.fin - M + 10;
  return {
    cuerpo: marco(M, M, w, alto, extra) + e.cuerpo + lado.cuerpo,
    alto: Math.max(M + alto, lado.fin - 8) + M,
  };
};

const documento: Escena = (lineas, extra) => {
  const w = 440;
  const lista: Nota[] = [];
  const e = elementos(lineas, M + 26, M + 58, w - 52, lista);
  const lado = notas(lista, M + w + 28, W - 2 * M - w - 28, M + 8);
  const alto = e.fin - M + 12;
  return {
    cuerpo:
      `<path d="M${M + 10} ${M}h${w - 40}l30 30v${r(alto - 40)}a10 10 0 0 1-10 10h-${w - 20}a10 10 0 0 1-10-10v-${r(alto - 20)}a10 10 0 0 1 10-10z" fill="${C.panel}" stroke="${C.linea}" stroke-width="1.500"/>` +
      `<path d="M${M + w - 30} ${M}v30h30" fill="${C.panel2}" stroke="${C.linea}" stroke-width="1.500"/>` +
      texto(M + 26, M + 32, extra, { size: 15, fill: C.oro, bold: true }) +
      e.cuerpo +
      lado.cuerpo,
    alto: Math.max(M + alto, lado.fin - 8) + M,
  };
};

const telefono: Escena = (lineas, extra) => {
  const x = 60;
  const w = 330;
  const lista: Nota[] = [];
  const e = elementos(lineas, x + 24, M + 60, w - 48, lista, true);
  const alto = e.fin - M + 34;
  const lado = notas(lista, x + w + 40, W - M - (x + w + 40), M + 20);
  return {
    cuerpo:
      caja(x, M, w, alto, { rx: 32, sw: 3 }) +
      `<rect x="${x + w / 2 - 30}" y="${M + 11}" width="60" height="7" rx="3.500" fill="${C.linea}"/>` +
      texto(x + w / 2, M + 42, extra, { size: 15, fill: C.oro, bold: true, anchor: "middle" }) +
      `<rect x="${x + w / 2 - 45}" y="${r(M + alto - 16)}" width="90" height="4" rx="2" fill="${C.linea}"/>` +
      e.cuerpo +
      lado.cuerpo,
    alto: Math.max(M + alto, lado.fin) + M,
  };
};

/** Dos pantallas o documentos lado a lado. Las líneas de la derecha empiezan con «>». */
const par: Escena = (lineas, extra) => {
  const [a, b] = extra.split(" | ");
  const w = (W - 2 * M - 24) / 2;
  const izq = elementos(
    lineas.filter((l) => !l.startsWith("> ")),
    M + 20,
    M + 60,
    w - 40,
    null,
  );
  const der = elementos(
    lineas.filter((l) => l.startsWith("> ")).map((l) => l.slice(2)),
    M + w + 44,
    M + 60,
    w - 40,
    null,
  );
  const alto = Math.max(izq.fin, der.fin) - M + 10;
  const cab = (x: number, t: string, color: string) =>
    caja(x, M, w, alto, { rx: 12, stroke: color }) +
    texto(x + 20, M + 32, t, { size: 18, bold: true, fill: color }) +
    linea(x, M + 46, x + w, M + 46, { sw: 1 });
  return {
    cuerpo: cab(M, a!, C.oro) + cab(M + w + 24, b!, C.teal) + izq.cuerpo + der.cuerpo,
    alto: alto + 2 * M,
  };
};

const hoja: Escena = (lineas, extra) => {
  const notasAbajo = lineas.filter((l) => l.startsWith("> ")).map((l) => l.slice(2));
  const filas = lineas
    .filter((l) => !l.startsWith("> "))
    .map((l) => l.split("|").map((c) => c.trim()));
  const cols = Math.max(...filas.map((f) => f.length));
  const pesos = Array.from({ length: cols }, (_, c) =>
    Math.max(7, ...filas.map((f) => [...(f[c] ?? "")].length)),
  );
  const total = pesos.reduce((s, n) => s + n, 0);
  const util = W - 2 * M - 40;
  const an = pesos.map((p) => (util * p) / total);
  const size = Math.min(17, ...pesos.map((p, i) => Math.floor((an[i]! - 18) / (p * 0.575))));
  if (size < 13) throw new Error("Hoja con demasiado texto");
  const alto = 34;
  let y = M;
  let cuerpo = "";
  const [celda, formula] = corta(extra, " | ");
  if (formula) {
    cuerpo +=
      caja(M, y, W - 2 * M, 38, { rx: 8 }) +
      texto(M + 14, y + 25, celda, { size: 16, bold: true, fill: C.oro }) +
      linea(M + 84, y + 8, M + 84, y + 30, { sw: 1 }) +
      texto(M + 98, y + 25, formula, {
        size: Math.min(16, Math.floor((W - 2 * M - 112) / ([...formula].length * 0.605))),
        mono: true,
        fill: C.teal,
      });
    y += 50;
  } else if (celda) {
    cuerpo += texto(M, y + 16, celda, { size: 17, bold: true, fill: C.oro });
    y += 30;
  }
  const y0 = y;
  let x = M + 40;
  for (let c = 0; c < cols; c++) {
    cuerpo += `<rect x="${r(x)}" y="${y}" width="${r(an[c]!)}" height="28" fill="${C.panel2}"/>`;
    cuerpo += texto(x + an[c]! / 2, y + 20, String.fromCharCode(65 + c), {
      size: 14,
      fill: C.suave,
      anchor: "middle",
    });
    x += an[c]!;
  }
  y += 28;
  filas.forEach((f, i) => {
    cuerpo +=
      `<rect x="${M}" y="${y}" width="40" height="${alto}" fill="${C.panel2}"/>` +
      texto(M + 20, y + 22, String(i + 1), { size: 14, fill: C.suave, anchor: "middle" });
    let cx = M + 40;
    f.forEach((v, c) => {
      const marca = v[0] === "*" ? C.oro : v[0] === "!" ? C.rojo : null;
      const val = marca ? v.slice(1) : v;
      cuerpo += `<rect x="${r(cx)}" y="${y}" width="${r(an[c]!)}" height="${alto}" fill="${marca ? "#2a2d22" : C.panel}" stroke="${marca ?? C.linea}" stroke-width="${marca ? 2 : 0.8}"/>`;
      const num = /^[-$]? ?(\d{1,3}(\.\d{3})+|\d+)([.,]\d+)? ?%?$/.test(val);
      cuerpo += texto(num ? cx + an[c]! - 9 : cx + 9, y + 23, val, {
        size,
        bold: i === 0,
        fill: marca ?? C.texto,
        anchor: num ? "end" : "start",
      });
      cx += an[c]!;
    });
    y += alto;
  });
  cuerpo += `<rect x="${M}" y="${y0}" width="${W - 2 * M}" height="${y - y0}" fill="none" stroke="${C.linea}" stroke-width="1.500"/>`;
  y += 16;
  for (const [i, n] of notasAbajo.entries()) {
    const p = parrafo(M + 34, y, n, W - 2 * M - 34, { size: 17, fill: C.suave });
    cuerpo += numero(M + 12, y + 13, i + 1) + p.svg;
    y += p.h + 10;
  }
  return { cuerpo, alto: y + 14 };
};

/** Nodos «id tipo columna,fila Etiqueta» y uniones «a>b texto» o «a-b texto». */
const red: Escena = (lineas) => {
  const nodos = new Map<
    string,
    { x: number; y: number; t: string; tipo: string; c: number; f: number }
  >();
  const uniones: { a: string; b: string; dir: boolean; t: string }[] = [];
  for (const l of lineas) {
    const n = l.match(/^(\w+) (\w+) ([\d.]+),([\d.]+) (.+)$/);
    const u = l.match(/^(\w+)([>-])(\w+)(?: (.+))?$/);
    if (n) nodos.set(n[1]!, { tipo: n[2]!, c: +n[3]!, f: +n[4]!, t: n[5]!, x: 0, y: 0 });
    else if (u) uniones.push({ a: u[1]!, dir: u[2] === ">", b: u[3]!, t: u[4] ?? "" });
    else throw new Error(`Red: «${l}»`);
  }
  const maxC = Math.max(...[...nodos.values()].map((n) => n.c), 1);
  const minF = Math.min(...[...nodos.values()].map((n) => n.f));
  for (const n of nodos.values()) n.f -= minF;
  const maxF = Math.max(...[...nodos.values()].map((n) => n.f));
  const pasoX = (W - 200) / maxC;
  const pasoY = 196;
  for (const n of nodos.values()) {
    n.x = 100 + n.c * pasoX;
    n.y = 74 + n.f * pasoY;
  }
  let cuerpo = "";
  let rotulos = "";
  for (const u of uniones) {
    const a = nodos.get(u.a);
    const b = nodos.get(u.b);
    if (!a || !b) throw new Error(`Red: nodo inexistente en ${u.a} ${u.b}`);
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    const [dx, dy] = [(b.x - a.x) / d, (b.y - a.y) / d];
    // El dibujo de abajo tiene su rótulo: una unión que baja sale por debajo de ese texto.
    const sale = dy > 0.3 ? 88 : 44;
    const llega = dy < -0.3 ? 88 : 44;
    const [x1, y1, x2, y2] = [a.x + dx * sale, a.y + dy * sale, b.x - dx * llega, b.y - dy * llega];
    cuerpo += linea(x1, y1, x2, y2, { stroke: C.suave, flecha: u.dir });
    if (u.t) {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const horizontal = Math.abs(dy) < 0.3;
      const max = horizontal ? Math.max(90, d - 100) : 210;
      const ls = partir(u.t, max, 15);
      const an = Math.max(...ls.map((s) => ancho(s, 15))) + 12;
      const y = horizontal ? my - ls.length * 19 - 10 : my - (ls.length * 19) / 2 - 3;
      rotulos += `<rect x="${r(mx - an / 2)}" y="${r(y)}" width="${r(an)}" height="${ls.length * 19 + 6}" rx="4" fill="${C.fondo}"/>`;
      ls.forEach(
        (s, i) =>
          (rotulos += texto(mx, y + 17 + i * 19, s, { size: 15, fill: C.oro, anchor: "middle" })),
      );
    }
  }
  let fin = 0;
  for (const n of nodos.values()) {
    cuerpo += caja(n.x - 38, n.y - 38, 76, 76, { rx: 18 });
    rotulos += icono(n.tipo, n.x, n.y, n.tipo === "alerta" ? C.rojo : C.teal);
    const ls = partir(n.t, Math.min(190, pasoX - 8 < 120 ? 128 : pasoX - 8), 16, false, true);
    ls.forEach(
      (s, i) =>
        (rotulos += texto(n.x, n.y + 60 + i * 20, s, { size: 16, bold: true, anchor: "middle" })),
    );
    fin = Math.max(fin, n.y + 60 + ls.length * 20);
  }
  return { cuerpo: cuerpo + rotulos, alto: Math.max(fin, 74 + maxF * pasoY + 80) + 12 };
};

const capas: Escena = (lineas) => {
  let y = M;
  let cuerpo = "";
  lineas.forEach((l, i) => {
    const [cab, d] = corta(l, " :: ");
    // Un título que empieza por un número usa ese número: las capas de red se cuentan desde abajo.
    const [, propio, t = cab] = cab.match(/^(\d) (.+)$/) ?? [];
    const nombre = parrafo(M + 60, y + 12, t, 200, { size: 19, bold: true });
    const p = parrafo(M + 280, y + 13, d, W - 2 * M - 300, { size: 17, fill: C.suave });
    const h = Math.max(nombre.h, p.h) + 22;
    cuerpo +=
      caja(M, y, W - 2 * M, h, { fill: i % 2 ? C.panel2 : C.panel }) +
      `<rect x="${M}" y="${y}" width="8" height="${h}" rx="4" fill="${C.teal}"/>` +
      numero(M + 34, y + h / 2, Number(propio ?? i + 1)) +
      nombre.svg +
      p.svg;
    y += h + 8;
  });
  return { cuerpo, alto: y - 8 + M };
};

const ciclo: Escena = (lineas, extra) => {
  const n = lineas.length;
  const [cx, cy, rx, ry] = [W / 2, 235, 270, 160];
  let cuerpo = "";
  const pts = lineas.map((l, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), a, l };
  });
  for (let i = 0; i < n; i++) {
    const paso = (2 * Math.PI) / n;
    const a1 = pts[i]!.a + paso * 0.4;
    const a2 = pts[i]!.a + paso * 0.62;
    const p = (a: number): [number, number] => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    cuerpo += linea(...p(a1), ...p(a2), { stroke: C.teal, sw: 3, flecha: true });
  }
  pts.forEach((p, i) => {
    const [t, d] = corta(p.l, " :: ");
    const w = n > 4 ? 206 : 236;
    const cab = partir(t, w - 52, 17, false, true);
    const des = d ? partir(d, w - 24, 15) : [];
    const h = cab.length * 22 + des.length * 20 + 20;
    const y = p.y - h / 2;
    cuerpo += caja(p.x - w / 2, y, w, h, { rx: 12 }) + numero(p.x - w / 2 + 20, y + 21, i + 1);
    cab.forEach(
      (s, j) => (cuerpo += texto(p.x - w / 2 + 40, y + 27 + j * 22, s, { size: 17, bold: true })),
    );
    des.forEach(
      (s, j) =>
        (cuerpo += texto(p.x - w / 2 + 14, y + 26 + cab.length * 22 + j * 20, s, {
          size: 15,
          fill: C.suave,
        })),
    );
  });
  if (extra) {
    const ls = partir(extra, 210, 18, false, true);
    ls.forEach(
      (s, i) =>
        (cuerpo += texto(cx, cy + 6 + (i - (ls.length - 1) / 2) * 24, s, {
          size: 18,
          bold: true,
          fill: C.oro,
          anchor: "middle",
        })),
    );
  }
  return { cuerpo, alto: 470 };
};

const embudo: Escena = (lineas) => {
  const filas = lineas.map((l) => corta(l, " :: "));
  const h = 66;
  let cuerpo = "";
  filas.forEach(([t, d], i) => {
    const w1 = 430 - (i * 270) / filas.length;
    const w2 = 430 - ((i + 1) * 270) / filas.length;
    const cx = 250;
    const y = M + i * (h + 6);
    cuerpo +=
      `<polygon points="${r(cx - w1 / 2)},${y} ${r(cx + w1 / 2)},${y} ${r(cx + w2 / 2)},${y + h} ${r(cx - w2 / 2)},${y + h}" fill="${C.teal}" fill-opacity="${r(0.95 - i * 0.13)}"/>` +
      partir(t, w2 - 16, 17, false, true)
        .map((s, j, ls) =>
          texto(cx, y + h / 2 + 6 + (j - (ls.length - 1) / 2) * 21, s, {
            size: 17,
            bold: true,
            fill: C.fondo,
            anchor: "middle",
          }),
        )
        .join("") +
      linea(cx + (w1 + w2) / 4 + 8, y + h / 2, 482, y + h / 2, { sw: 1, dash: true });
    const p = partir(d, W - M - 492, 17);
    p.forEach(
      (s, j) =>
        (cuerpo += texto(492, y + h / 2 + 6 + (j - (p.length - 1) / 2) * 22, s, {
          size: 17,
          fill: C.suave,
        })),
    );
  });
  return { cuerpo, alto: M * 2 + filas.length * (h + 6) - 6 };
};

const tiempo: Escena = (lineas) => {
  const paso = 66;
  let cuerpo = "";
  let y = M;
  const ys: number[] = [];
  lineas.forEach((l, i) => {
    const [t, d] = corta(l, " :: ");
    const p = parrafo(230, y + 4, d, W - M - 250, { size: 18 });
    const et = partir(t, 150, 17, false, true);
    cuerpo += p.svg;
    et.forEach(
      (s, j) =>
        (cuerpo += texto(176, y + 22 + j * 22, s, {
          size: 17,
          bold: true,
          fill: C.oro,
          anchor: "end",
        })),
    );
    ys.push(y + 16);
    y += Math.max(i === lineas.length - 1 ? 40 : paso, p.h + 24, et.length * 22 + 20);
  });
  const eje = linea(202, ys[0]!, 202, ys.at(-1)!, { sw: 3 });
  return {
    cuerpo:
      eje +
      ys
        .map(
          (v) =>
            `<circle cx="202" cy="${r(v)}" r="9" fill="${C.teal}" stroke="${C.fondo}" stroke-width="3"/>`,
        )
        .join("") +
      cuerpo,
    alto: y + 12,
  };
};

/** Árbol con sangría de dos espacios por nivel. */
const arbol: Escena = (lineas, extra) => {
  const paso = 40;
  let cuerpo = "";
  const y0 = extra ? M + 34 : M;
  if (extra) cuerpo += texto(M, M + 14, extra, { size: 17, bold: true, fill: C.oro });
  const lista: Nota[] = [];
  const ultimo: number[] = [];
  let derecha = 0;
  lineas.forEach((l, i) => {
    const nivel = (l.length - l.trimStart().length) / 2;
    const [t, n] = corta(l.trim(), " ## ");
    const x = M + nivel * 40;
    const y = y0 + i * paso;
    const w = ancho(t, 17, true) + (n ? 38 : 26);
    derecha = Math.max(derecha, x + w);
    if (nivel) {
      const px = x - 22;
      cuerpo +=
        linea(px, (ultimo[nivel - 1] ?? y) + 31, px, y + 16, { sw: 1.5 }) +
        linea(px, y + 16, x, y + 16, { sw: 1.5 });
    }
    ultimo[nivel] = y;
    cuerpo +=
      caja(x, y, w, 32, { rx: 7, stroke: n ? C.oro : C.linea, fill: C.panel }) +
      texto(x + 13, y + 22, t, { size: 17, mono: true });
    if (n) {
      cuerpo += numero(x + w, y + 16, lista.length + 1);
      lista.push({ y: y + 16, texto: n });
    }
  });
  const nx = Math.max(400, derecha + 30);
  if (lista.length && W - M - nx < 200) throw new Error("Árbol demasiado ancho");
  const lado = notas(lista, nx, W - M - nx, y0);
  return {
    cuerpo: cuerpo + lado.cuerpo,
    alto: Math.max(y0 + lineas.length * paso, lado.fin) + M - 8,
  };
};

const anidado: Escena = (lineas) => {
  const n = lineas.length;
  const cajas = lineas.map((l, i) => {
    const [t, d] = corta(l, " :: ");
    const w = 440 - i * 68;
    return { w, d, renglones: partir(t, w - 50, 17, false, true) };
  });
  const cabeza = cajas.map((c) => c.renglones.length * 21 + 19);
  const abajo = 26;
  let y = M;
  let h = cabeza.reduce((s, v) => s + v, 0) + 34 + (n - 1) * abajo;
  const alto = h;
  let cuerpo = "";
  const lista: Nota[] = [];
  cajas.forEach((c, i) => {
    const x = M + i * 34;
    cuerpo += caja(x, y, c.w, h, {
      fill: [C.panel, C.panel2, "#2b3a12", "#36481a"][i] ?? C.panel,
      stroke: i === n - 1 ? C.oro : C.linea,
    });
    c.renglones.forEach(
      (s, j) => (cuerpo += texto(x + 14, y + 26 + j * 21, s, { size: 17, bold: true })),
    );
    cuerpo += numero(x + c.w - 20, y + 20, i + 1);
    lista.push({ y: y + 20, texto: c.d });
    y += cabeza[i]!;
    h -= cabeza[i]! + abajo;
  });
  const lado = notas(lista, 500, W - M - 500, M + 4);
  return { cuerpo: cuerpo + lado.cuerpo, alto: Math.max(M + alto, lado.fin) + M };
};

const cuadrante: Escena = (lineas, extra) => {
  const [ejeX, ejeY] = extra.split(" | ").map((e) => e.split(" / "));
  const [x0, y0, w, h] = [150, M, 610, 400];
  let cuerpo = caja(x0, y0, w, h, { rx: 6 });
  cuerpo +=
    linea(x0 + w / 2, y0, x0 + w / 2, y0 + h, { dash: true }) +
    linea(x0, y0 + h / 2, x0 + w, y0 + h / 2, { dash: true });
  cuerpo +=
    texto(x0, y0 + h + 28, ejeX![0]!, { size: 16, fill: C.oro }) +
    texto(x0 + w, y0 + h + 28, ejeX![1]!, { size: 16, fill: C.oro, anchor: "end" });
  const eje = (t: string, y: number) =>
    partir(t, 112, 16).forEach(
      (s, i) => (cuerpo += texto(x0 - 12, y + i * 20, s, { size: 16, fill: C.oro, anchor: "end" })),
    );
  eje(ejeY![1]!, y0 + 18);
  eje(ejeY![0]!, y0 + h - 24);
  for (const l of lineas) {
    const [t, p] = corta(l, " :: ");
    const [px, py] = p.replace("*", "").split(",").map(Number);
    const propio = p.includes("*");
    const x = x0 + px! * w;
    const y = y0 + (1 - py!) * h;
    cuerpo += `<circle cx="${r(x)}" cy="${r(y)}" r="${propio ? 13 : 9}" fill="${propio ? C.oro : C.teal}"/>`;
    const izq = px! > 0.62;
    partir(t, izq ? x - x0 - 30 : Math.min(250, x0 + w - x - 30), 16).forEach(
      (s, i) =>
        (cuerpo += texto(izq ? x - 20 : x + 20, y + 6 + i * 20, s, {
          size: 16,
          bold: propio,
          anchor: izq ? "end" : "start",
        })),
    );
  }
  return { cuerpo, alto: y0 + h + 28 + 22 };
};

/** Gráfico con ejes. extra: «lineas|barras|puntos | eje x | eje y». */
const grafico: Escena = (lineas, extra) => {
  const [tipo, ejeX, ejeY] = extra.split(" | ");
  const cats =
    lineas
      .find((l) => l.startsWith("cats "))
      ?.slice(5)
      .split(",")
      .map((s) => s.trim()) ?? [];
  const minimo = Number(lineas.find((l) => l.startsWith("min "))?.slice(4) ?? 0);
  const pie = lineas.filter((l) => l.startsWith("> ")).map((l) => l.slice(2));
  const series = lineas
    .filter((l) => l.startsWith("s "))
    .map((l) => {
      const [n, v] = corta(l.slice(2), " :: ");
      return { n, v: v.split(",").map((s) => s.trim()) };
    });
  const [x0, y0, w, h] = [90, M + 26, 670, 270];
  let cuerpo = texto(M, M + 12, ejeY!, { size: 15, fill: C.oro });
  cuerpo += linea(x0, y0, x0, y0 + h) + linea(x0, y0 + h, x0 + w, y0 + h);
  const color = [C.teal, C.oro, C.rojo];
  const nums = series.flatMap((s) =>
    s.v.map((v) => Number(tipo === "puntos" ? v.split(" ")[1] : v)),
  );
  const max = minimo + (Math.max(...nums) - minimo) * 1.08;
  const yDe = (v: number) => y0 + h - ((v - minimo) / (max - minimo)) * h;
  const bruto = (max - minimo) / 4;
  const pot = 10 ** Math.floor(Math.log10(bruto));
  const paso = [1, 2, 2.5, 5, 10].map((k) => k * pot).find((k) => k >= bruto)!;
  for (let v = minimo; v <= max; v += paso)
    cuerpo +=
      (v > minimo ? linea(x0, yDe(v), x0 + w, yDe(v), { sw: 0.6 }) : "") +
      texto(x0 - 10, yDe(v) + 5, String(r(v)).replace(".", ","), {
        size: 14,
        fill: C.suave,
        anchor: "end",
      });
  const n = cats.length || Math.max(...series.map((s) => s.v.length));
  if (tipo === "puntos") {
    const maxX = Math.max(...series.flatMap((s) => s.v.map((v) => Number(v.split(" ")[0])))) * 1.06;
    series.forEach((s, i) =>
      s.v.forEach((v) => {
        const [a, b] = v.split(" ").map(Number);
        cuerpo += `<circle cx="${r(x0 + (a! / maxX) * w)}" cy="${r(yDe(b!))}" r="7" fill="${color[i]}"/>`;
      }),
    );
  } else {
    const sep = w / n;
    cats.forEach((c, i) =>
      partir(c, sep - 4, 14).forEach(
        (s, j) =>
          (cuerpo += texto(x0 + sep * (i + 0.5), y0 + h + 20 + j * 17, s, {
            size: 14,
            fill: C.suave,
            anchor: "middle",
          })),
      ),
    );
    series.forEach((s, i) => {
      if (tipo === "barras") {
        const ab = Math.min(70, (sep * 0.7) / series.length);
        s.v.forEach((v, j) => {
          const x = x0 + sep * (j + 0.5) - (ab * series.length) / 2 + i * ab;
          cuerpo += `<rect x="${r(x)}" y="${r(yDe(Number(v)))}" width="${r(ab - 4)}" height="${r(y0 + h - yDe(Number(v)))}" rx="3" fill="${color[i]}"/>`;
          cuerpo += texto(x + ab / 2 - 2, yDe(Number(v)) - 6, v.replace(".", ","), {
            size: 14,
            bold: true,
            anchor: "middle",
          });
        });
      } else {
        const pts = s.v.map((v, j) => `${r(x0 + sep * (j + 0.5))},${r(yDe(Number(v)))}`);
        cuerpo += `<polyline points="${pts.join(" ")}" fill="none" stroke="${color[i]}" stroke-width="3.500" stroke-linejoin="round"/>`;
        cuerpo += pts
          .map(
            (p) =>
              `<circle cx="${p.split(",")[0]}" cy="${p.split(",")[1]}" r="5" fill="${color[i]}"/>`,
          )
          .join("");
      }
    });
  }
  const filasCat =
    tipo === "puntos" ? 0 : Math.max(0, ...cats.map((c) => partir(c, w / n - 4, 14).length));
  let y = y0 + h + 14 + filasCat * 17;
  cuerpo += texto(x0 + w, y + 14, ejeX!, { size: 15, fill: C.oro, anchor: "end" });
  if (series.length > 1 || tipo === "puntos") {
    let x = x0;
    series.forEach((s, i) => {
      cuerpo +=
        `<rect x="${r(x)}" y="${y + 2}" width="14" height="14" rx="3" fill="${color[i]}"/>` +
        texto(x + 21, y + 15, s.n, { size: 15 });
      x += ancho(s.n, 15) + 44;
    });
  }
  y += 34;
  pie.forEach((t, i) => {
    const p = parrafo(M + 34, y, t, W - 2 * M - 34, { size: 17, fill: C.suave });
    cuerpo += numero(M + 12, y + 13, i + 1) + p.svg;
    y += p.h + 10;
  });
  return { cuerpo, alto: y + 14 };
};

export const escenas: Record<string, { dibujar: Escena; nombre: string }> = {
  codigo: { dibujar: codigo(false), nombre: "Código comentado" },
  terminal: { dibujar: codigo(true), nombre: "Terminal comentada" },
  ventana: { dibujar: ventana, nombre: "Pantalla comentada" },
  documento: { dibujar: documento, nombre: "Documento comentado" },
  telefono: { dibujar: telefono, nombre: "Pantalla de celular comentada" },
  par: { dibujar: par, nombre: "Dos versiones lado a lado" },
  hoja: { dibujar: hoja, nombre: "Hoja de cálculo" },
  red: { dibujar: red, nombre: "Esquema de conexiones" },
  capas: { dibujar: capas, nombre: "Capas" },
  ciclo: { dibujar: ciclo, nombre: "Ciclo" },
  embudo: { dibujar: embudo, nombre: "Embudo" },
  tiempo: { dibujar: tiempo, nombre: "Línea de tiempo" },
  arbol: { dibujar: arbol, nombre: "Árbol" },
  anidado: { dibujar: anidado, nombre: "Cajas una dentro de otra" },
  cuadrante: { dibujar: cuadrante, nombre: "Mapa de posiciones" },
  grafico: { dibujar: grafico, nombre: "Gráfico" },
};
