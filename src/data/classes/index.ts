import type { ClassContent } from "./define";

/**
 * Contenido de las clases, un archivo por curso. Cada archivo exporta un objeto cuyas claves son
 * los títulos de las clases en course-syllabi.ts. Se descarga solo el curso que se está viendo.
 */
export type CourseContent = Record<string, ClassContent>;

const loaders: Record<string, () => Promise<{ default: CourseContent }>> = {
  "html-desde-cero": () => import("./html-desde-cero"),
  "javascript-desde-cero": () => import("./javascript-desde-cero"),
  "react-fundamentos": () => import("./react-fundamentos"),
  "sql-desde-cero": () => import("./sql-desde-cero"),
  "chatgpt-desde-cero": () => import("./chatgpt-desde-cero"),
  "automatizacion-sin-codigo": () => import("./automatizacion-sin-codigo"),
  "excel-basico": () => import("./excel-basico"),
  "visualizacion-de-datos": () => import("./visualizacion-de-datos"),
  "marketing-digital-fundamentos": () => import("./marketing-digital-fundamentos"),
  "contenido-para-redes": () => import("./contenido-para-redes"),
  "ciberseguridad-desde-cero": () => import("./ciberseguridad-desde-cero"),
  "introduccion-ux-ui": () => import("./introduccion-ux-ui"),
  "redes-fundamentos": () => import("./redes-fundamentos"),
};

const cache = new Map<string, CourseContent>();

export const coursesWithContent = Object.keys(loaders);

/** true si el curso no tiene archivo de contenido o si ya está descargado. */
export function isClassContentReady(slug: string) {
  return !(slug in loaders) || cache.has(slug);
}

export async function loadClassContent(slug: string) {
  const load = loaders[slug];
  if (load && !cache.has(slug)) cache.set(slug, (await load()).default);
  return cache.get(slug);
}

export function cachedClassContent(slug: string, classTitle: string): ClassContent | undefined {
  return cache.get(slug)?.[classTitle];
}
