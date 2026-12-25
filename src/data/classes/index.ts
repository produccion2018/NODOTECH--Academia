import { getCourse } from "@/data/catalog";
import { getProgramCurriculum } from "@/data/curricula";
import type { CurriculumClass } from "@/data/curriculum-types";
import { isMaterialReady, loadMaterial } from "@/data/material";
import {
  completeClass,
  type ClassCores,
  type ClassImages,
  type ClassRhythms,
  type CourseGuides,
} from "./complete";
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

/** Clases que no pertenecen a un curso publicado y que comparten las carreras. */
const libraryLoaders: Record<string, () => Promise<{ default: CourseContent }>> = {
  "carrera-frontend": () => import("./carrera-frontend"),
  "carrera-programacion": () => import("./carrera-programacion"),
  "carrera-git": () => import("./carrera-git"),
  "carrera-react": () => import("./carrera-react"),
  "carrera-backend": () => import("./carrera-backend"),
  "carrera-seguridad-web": () => import("./carrera-seguridad-web"),
  "carrera-despliegue": () => import("./carrera-despliegue"),
  "carrera-ia": () => import("./carrera-ia"),
  "carrera-marketing": () => import("./carrera-marketing"),
  "carrera-redes-sociales": () => import("./carrera-redes-sociales"),
  "carrera-datos": () => import("./carrera-datos"),
  "carrera-ciberseguridad": () => import("./carrera-ciberseguridad"),
  "carrera-ux": () => import("./carrera-ux"),
};

/** Guion docente, errores comunes, buenas prácticas, repaso y ficha de actividad de cada clase. */
const guideLoaders = import.meta.glob<{ default: CourseGuides }>("./guias/*.ts");

/** Qué es, cómo se hace y por qué se usa el tema de cada clase. */
const coreLoaders = import.meta.glob<{ default: ClassCores }>("./nucleo/*.ts");

/** Ejemplos de la vida diaria y preguntas para pensar de cada clase. */
const rhythmLoaders = import.meta.glob<{ default: ClassRhythms }>("./ritmo/*.ts");

/** Imagen educativa de cada clase. */
const imageLoaders = import.meta.glob<{ default: ClassImages }>("./imagenes/*.ts");

async function loadSource(source: string): Promise<CourseContent | undefined> {
  const load = loaders[source] ?? libraryLoaders[source];
  if (!load) return undefined;
  const [content, guides, images, cores, rhythms] = await Promise.all([
    load(),
    guideLoaders[`./guias/${source}.ts`]?.(),
    imageLoaders[`./imagenes/${source}.ts`]?.(),
    coreLoaders[`./nucleo/${source}.ts`]?.(),
    rhythmLoaders[`./ritmo/${source}.ts`]?.(),
  ]);
  return Object.fromEntries(
    Object.entries(content.default).map(([title, cls]) => [
      title,
      completeClass(
        title,
        cls,
        guides?.default[title],
        images?.default[title],
        source,
        cores?.default[title],
        rhythms?.default[title],
      ),
    ]),
  );
}

const cache = new Map<string, CourseContent>();

export const coursesWithContent = Object.keys(loaders);
export const contentLibraries = Object.keys(libraryLoaders);

function programClasses(slug: string): CurriculumClass[] {
  return (getProgramCurriculum(slug)?.stages ?? []).flatMap((stage) =>
    stage.modules.flatMap((mod) => mod.units.flatMap((unit) => unit.classes)),
  );
}

/** true si todas las clases de la carrera indican de dónde sale su material. */
export function programHasContent(slug: string) {
  const classes = programClasses(slug);
  return classes.length > 0 && classes.every((c) => c.contentRef);
}

/** Archivos que necesita un curso (el suyo) o una carrera (los de cada una de sus clases). */
function sourcesOf(slug: string) {
  if (slug in loaders || slug in libraryLoaders) return [slug];
  return [...new Set(programClasses(slug).flatMap((c) => c.contentRef?.split("#")[0] ?? []))];
}

/** true si no hay contenido por descargar o si ya está descargado. */
export function isClassContentReady(slug: string) {
  return isMaterialReady(slug) && sourcesOf(slug).every((source) => cache.has(source));
}

export async function loadClassContent(slug: string) {
  await Promise.all([
    loadMaterial(slug),
    ...sourcesOf(slug).map(async (source) => {
      if (cache.has(source)) return;
      const content = await loadSource(source);
      if (content) cache.set(source, content);
    }),
  ]);
  return cache.get(slug);
}

export function cachedClassContent(slug: string, classTitle: string): ClassContent | undefined {
  return cache.get(slug)?.[classTitle];
}

/** Completa una clase de carrera con su material. Lo que la clase ya traía tiene prioridad. */
export function withClassContent({ contentRef, ...cls }: CurriculumClass): CurriculumClass {
  const [source = "", title = ""] = contentRef?.split("#") ?? [];
  const content = cachedClassContent(source, title);
  if (!content) return cls;
  const lesson = getCourse(source)
    ?.modules.flatMap((mod) => mod.lessons)
    .find((l) => l.title === title);
  return {
    ...(lesson ? { durationMinutes: parseInt(lesson.duration, 10) } : {}),
    ...content,
    ...cls,
    topics: content.topics,
    status: content.status,
  };
}
