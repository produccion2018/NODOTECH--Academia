import type { Presentation, Slide, SlideLook } from "@/data/curriculum-types";
import { iconFor } from "./slide-icons";

/**
 * Estilo de todas las presentaciones de NODOTECH, según las capturas de referencia de los propietarios:
 * fondo negro con el nombre como textura, título grande en dos renglones con la palabra clave en lima,
 * texto en un recuadro de borde fino, y hojas blancas con círculos de color unidos por una línea. La pantalla (SlideDeck) y el PDF (class-pdf)
 * leen de aquí: para ajustar el estilo se cambia solo este archivo.
 *
 * Vale para las diapositivas. El sitio, el aula y el panel conservan los colores de styles.css.
 */
export const slideColors = {
  /** Fondo de las diapositivas oscuras. */
  dark: "#161617",
  /** Letras de la textura del fondo (scripts/material/fondo.ts). */
  darkTexture: "#1c1c1e",
  /** Recuadros sobre fondo oscuro. */
  darkPanel: "#222325",
  darkBorder: "#45474c",
  /** Texto secundario sobre fondo oscuro. */
  darkSoft: "#c3c6cc",
  light: "#ffffff",
  lightPanel: "#f4f4f1",
  lightBorder: "#d9d9d4",
  lightSoft: "#55585e",
  /** Texto sobre blanco y sobre lima. */
  ink: "#0a0a0b",
  white: "#ffffff",
  lime: "#e9fe7f",
  /** Barras de los gráficos sobre blanco: el lima no se distingue. */
  lightBar: "#b14fd0",
  /** `código` en línea sobre blanco. */
  lightCode: "#5b3fd1",
} as const;

/** Círculos de los íconos: fondo y color del trazo. Se usan en este orden dentro de cada diapositiva. */
export const iconCircles = [
  { fill: "#e48ef9", stroke: "#0a0a0b" },
  { fill: "#a2f5e3", stroke: "#0a0a0b" },
  { fill: "#e8fd7c", stroke: "#0a0a0b" },
  { fill: "#ffb68a", stroke: "#0a0a0b" },
  { fill: "#a9ccff", stroke: "#0a0a0b" },
  { fill: "#ffdc6b", stroke: "#0a0a0b" },
] as const;

/** Textura sutil del fondo oscuro. */
export const slideTexture = "/fotos/fondo-nodotech.jpg";

/**
 * Recuadro libre arriba a la derecha, donde el video muestra al docente mientras habla. Ninguna
 * diapositiva escribe ahí. Medidas como parte del ancho: el recuadro es cuadrado.
 */
export const presenterSpace = { size: 0.135, margin: 0.022 };

/** Parte del ancho que ocupa la fotografía de la portada, a la izquierda. */
export const coverPhotoWidth = 0.38;

const darkIds = new Set(["objetivo", "resumen", "repaso", "imagen", "ejemplo"]);

/** Aspecto de una diapositiva cuando no lo trae escrito. */
export function slideLook(slide: Slide, index: number): SlideLook {
  if (slide.look) return slide.look;
  if (slide.id === "portada") return "portada";
  if (darkIds.has(slide.id) || slide.code || slide.image) return "oscura";
  // La primera de una presentación propia abre en negro.
  if (index === 0) return "oscura";
  // Una frase sola es una pausa: funciona mejor en grande sobre negro.
  if (!slide.diagram && (slide.points?.length ?? 0) <= 1) return "oscura";
  return "clara";
}

const smallWords = new Set(
  "como cual cuando cuanto cuantos donde desde hasta para pero porque sobre entre este esta estos estas esto cada todo todos toda todas algo alguien otra otro otros otras antes despues siempre nunca tiene tienen hacer hace puede pueden debe deben vas eres estas ellos ella nada mismo misma mas menos solo sola tres cuatro cinco seis siete unos unas tambien".split(
    " ",
  ),
);
const bare = (word: string) =>
  word
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

/** Parte el título en tres: antes, lo que va en color y después. */
export function splitTitle(title: string, highlight?: string): [string, string, string] {
  if (highlight) {
    const at = title.toLowerCase().indexOf(highlight.toLowerCase());
    if (at >= 0)
      return [
        title.slice(0, at),
        title.slice(at, at + highlight.length),
        title.slice(at + highlight.length),
      ];
  }
  const colon = title.indexOf(":");
  if (colon > 2 && colon <= 30) return ["", title.slice(0, colon), title.slice(colon)];
  let best = "";
  let bestAt = -1;
  for (const match of title.matchAll(/[^\s¿?¡!«»"“”(),.:;]+/g)) {
    const clean = bare(match[0]);
    if (clean.length < 3 || smallWords.has(clean)) continue;
    if (clean.length > bare(best).length) {
      best = match[0];
      bestAt = match.index;
    }
  }
  if (bestAt < 0) return ["", title, ""];
  return [title.slice(0, bestAt), best, title.slice(bestAt + best.length)];
}

/** Una parte del título; `strong` va en lima sobre fondo oscuro. */
export type TitlePart = { text: string; strong: boolean };

/**
 * El título en renglones. Con `split`, la palabra clave queda en un renglón y el resto en el otro,
 * salvo que alguno de los dos quede demasiado corto.
 */
export function titleLines(slide: Slide, split: boolean): TitlePart[][] {
  const [before, strong, after] = splitTitle(plainText(slide.title), slide.highlight);
  // Los signos de cierre se quedan con la palabra que cierran.
  const closing = /^[\s:,.;?!»”)]+/.exec(after)?.[0] ?? "";
  const rest = after.slice(closing.length);
  const parts = (...items: [string, boolean][]) =>
    items.filter(([text]) => text).map(([text, isStrong]) => ({ text, strong: isStrong }));
  if (split && before.trim().length >= 6)
    return [parts([before.trimEnd(), false]), parts([strong + closing, true], [rest, false])];
  if (split && rest.length >= 6) {
    return [parts([before, false], [strong + closing.trimEnd(), true]), parts([rest, false])];
  }
  return [parts([before, false], [strong, true], [after, false])];
}

/** Una frase sola sobre negro: va centrada, con el texto en un recuadro de borde fino. */
export const isStatement = (slide: Slide, look: SlideLook) =>
  look === "oscura" &&
  !slide.diagram &&
  !slide.code &&
  !slide.image &&
  (slide.points?.filter(Boolean).length ?? 0) <= 1;

/** Ancho del recuadro de una frase, como parte del ancho de la diapositiva. */
export function statementWidth(text: string) {
  const { length } = plainText(text);
  return length <= 60 ? 0.4 : length <= 150 ? 0.56 : 0.68;
}

/** Las comparaciones breves se muestran como círculos unidos por una línea; las demás, en recuadros. */
export const comparisonInCircles = (columns: { title: string; items: string[] }[]) =>
  columns.length >= 2 &&
  columns.length <= 4 &&
  columns.every(
    ({ title, items }) =>
      plainText(title).length <= 32 &&
      items.length <= 3 &&
      items.every((item) => plainText(item).length <= 90),
  );

export const plainText = (text: string) => text.replace(/\*\*|`/g, "");

/** Los pasos y las preguntas de repaso llevan número en lugar de ícono. */
export const isNumbered = (slide: Slide) => slide.id === "repaso" || slide.id === "como";

/**
 * Pocos puntos cortos van en columnas con un círculo grande; los demás, en renglones. El repaso y la
 * presentación del docente se leen mejor como lista.
 */
export function pointsInColumns(slide: Slide) {
  const points = slide.points?.filter(Boolean) ?? [];
  return (
    slide.id !== "repaso" &&
    slide.id !== "docente" &&
    points.length >= 2 &&
    points.length <= 4 &&
    points.every((point) => plainText(point).length <= 64)
  );
}

export type PointIcon = { icon: string | null; fill: string; stroke: string };

/** Sin una palabra que sugiera un ícono se usan estos, que no afirman nada del tema. */
const neutralIcons = ["ok", "idea", "estrella", "bandera", "capas", "libro", "flujo", "lista"];

/** Un círculo por punto, con su ícono o, si `numbered`, con su número. */
export function pointIcons(points: string[], numbered = false): PointIcon[] {
  const used = new Set<string>();
  const found = points.map((point) => {
    const icon = numbered ? null : iconFor(plainText(point), used);
    if (icon) used.add(icon);
    return icon;
  });
  const spare = neutralIcons.filter((icon) => !used.has(icon));
  return found.map((icon, i) => ({
    icon: icon ?? (numbered ? null : (spare.shift() ?? null)),
    ...iconCircles[i % iconCircles.length]!,
  }));
}

/**
 * Un círculo por columna de una comparación. «Sí» y «No» llevan su signo; las demás nunca reciben uno
 * de aprobación por descarte, porque parecería la opción correcta.
 */
export function columnIcons(
  columns: { title?: string; items: string[] }[],
  numbered = false,
): PointIcon[] {
  const icons = pointIcons(
    columns.map(({ title, items }) => title ?? items[0] ?? ""),
    numbered,
  );
  if (!columns.some(({ title }) => title)) return icons;
  const signs = columns.map(({ title = "" }) =>
    /^(?:no|mal|nunca|incorrecto|evita)(?![\p{L}])/iu.test(title)
      ? "no"
      : /^(?:sí|bien|correcto)(?![\p{L}])/iu.test(title)
        ? "ok"
        : null,
  );
  const taken = new Set([...icons.map(({ icon }) => icon), ...signs]);
  const spare = neutralIcons.filter((icon) => !taken.has(icon));
  return icons.map((point, i) => ({
    ...point,
    icon: signs[i] ?? (point.icon === "ok" ? (spare.shift() ?? null) : point.icon),
  }));
}

export const hexToRgb = (hex: string): [number, number, number] => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

/** Rótulo sobre el título de la portada. */
export function coverTag(presentation: Presentation, slide: Slide) {
  return presentation.tag ?? (slide.id === "portada" ? "Clase" : "");
}
