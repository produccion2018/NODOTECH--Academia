import type { Presentation, Slide, SlideLook } from "@/data/curriculum-types";
import { iconFor } from "./slide-icons";

/**
 * Estilo de todas las presentaciones de NODOTECH: fondo negro con textura, títulos grandes en blanco,
 * palabras en verde lima y hojas blancas para explicar. La pantalla (SlideDeck) y el PDF (class-pdf)
 * leen de aquí: para ajustar el estilo se cambia solo este archivo.
 *
 * Vale para las diapositivas. El sitio, el aula y el panel conservan los colores de styles.css.
 */
export const slideColors = {
  /** Fondo de las diapositivas oscuras. */
  dark: "#0a0a0b",
  /** Recuadros sobre fondo oscuro. */
  darkPanel: "#18191b",
  darkBorder: "#3a3c40",
  /** Texto secundario sobre fondo oscuro. */
  darkSoft: "#c3c6cc",
  light: "#ffffff",
  lightPanel: "#f4f4f1",
  lightBorder: "#d9d9d4",
  lightSoft: "#55585e",
  /** Texto sobre blanco y sobre lima. */
  ink: "#0a0a0b",
  white: "#ffffff",
  lime: "#c6ff3d",
  /** `código` en línea sobre blanco. */
  lightCode: "#5b3fd1",
} as const;

/** Círculos de los íconos: fondo y color del trazo. Se usan en este orden dentro de cada diapositiva. */
export const iconCircles = [
  { fill: "#c6ff3d", stroke: "#0a0a0b" },
  { fill: "#7c5cff", stroke: "#ffffff" },
  { fill: "#ff8a4c", stroke: "#0a0a0b" },
  { fill: "#35d0e6", stroke: "#0a0a0b" },
  { fill: "#ff6fa3", stroke: "#0a0a0b" },
  { fill: "#ffd23f", stroke: "#0a0a0b" },
] as const;

/** Textura sutil del fondo oscuro. */
export const slideTexture = "/fotos/fondo-oscuro.jpg";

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

export const plainText = (text: string) => text.replace(/\*\*|`/g, "");

/** Pocos puntos cortos van en columnas con un ícono grande; los demás, en renglones. */
export function pointsInColumns(points: string[]) {
  return points.length >= 2 && points.length <= 4 && points.every((p) => plainText(p).length <= 64);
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

export const hexToRgb = (hex: string): [number, number, number] => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

/** Cuánto se funde la fotografía de la portada con el fondo, de izquierda a derecha. */
export const coverFade: [at: number, opacity: number][] = [
  [0, 1],
  [0.18, 0.86],
  [0.55, 0.28],
  [1, 0.12],
];

/** Rótulo sobre el título de la portada. */
export function coverTag(presentation: Presentation, slide: Slide) {
  return presentation.tag ?? (slide.id === "portada" ? "Clase" : "");
}
