import type {
  CommonMistake,
  ReviewMode,
  ReviewQuestion,
  ScriptPart,
} from "@/data/curriculum-types";
import { stablePosition, type ClassContent } from "./define";
import { buildSlides } from "./slides";

/**
 * Guía de una clase: lo que acompaña a la teoría y a las diapositivas. Vive en `guias/`, un archivo
 * por cada archivo de clases, con los mismos títulos como claves.
 */
export type ClassGuide = {
  /** Cómo abre la clase el docente. */
  opening: string;
  /** Pasos de la demostración: qué se ve y qué se dice. */
  demo: [screen: string, text: string][];
  /** Caso real o cotidiano que cuenta el docente. */
  realCase: string;
  closing: string;
  /** Resumen de la clase, si la última diapositiva propia es una lista de control o un ejercicio. */
  summary?: string[];
  mistakes: [mistake: string, fix: string][];
  practices: string[];
  activity: {
    objective: string;
    minutes: number;
    resources: string[];
    criteria: string[];
    deliverable: string;
    feedback: string;
  };
  /** Dos preguntas de opción (la primera opción es la correcta) y una abierta. */
  review: (
    [prompt: string, correct: string, ...wrong: string[]] | { open: string; expected: string }
  )[];
  reviewMode: ReviewMode;
};

/**
 * El centro de una clase, en el orden en que se explica: qué es, cómo se hace y por qué se usa. Vive
 * en `nucleo/`, con los mismos títulos como claves. Va en las diapositivas y en el guion.
 */
export type ClassCore = {
  what: [question: string, answer: string];
  /** Tres o cuatro pasos cortos, de hasta 64 letras: van en columnas. */
  how: [question: string, ...steps: string[]];
  why: [question: string, answer: string];
};

export type ClassCores = Record<string, ClassCore>;

/**
 * Lo que marca el ritmo de una clase: dónde aparece el tema en la vida diaria y dos preguntas para
 * pausar el video y pensar. Vive en `ritmo/`, con los mismos títulos como claves. Las preguntas no
 * son las de la evaluación.
 */
export type ClassRhythm = {
  uses: [place: string, example: string][];
  think: [question: string, answer: string, code?: string][];
};

export type ClassRhythms = Record<string, ClassRhythm>;

export type CourseGuides = Record<string, ClassGuide>;

/** Imagen educativa de una clase. Se dibuja con scripts/imagenes y vive en `imagenes/`. */
export type ClassImage = { src: string; title: string; note: string; alt: string };

export type ClassImages = Record<string, ClassImage>;

/** Quita las marcas de formato para que el texto se pueda leer en voz alta. */
function spoken(text: string) {
  return text
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\*\*|`/g, "")
    .replace(/(^|\s)\*([^*\n]+)\*/g, "$1$2")
    .replace(/^- /gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** El desarrollo del guion sigue la explicación de la clase, un tramo por cada subtítulo. */
function explanationParts(theory: string): ScriptPart[] {
  return theory
    .split(/^## /m)
    .filter((block) => block.trim())
    .map((block, i) => {
      if (i === 0 && !theory.startsWith("## "))
        return {
          section: "explicacion",
          text: spoken(block),
          screen: "Avatar y portada de la clase",
        };
      const [heading = "", ...rest] = block.split("\n");
      return {
        section: "explicacion",
        text: spoken(rest.join("\n")),
        screen: `Presentación, tema «${heading.trim()}»`,
      };
    });
}

const supportLine =
  "Si te quedó alguna duda, en esta misma clase tienes el material de apoyo para volver a verlo con calma.";

function buildScript(cls: ClassContent, guide: ClassGuide, core?: ClassCore): ScriptPart[] {
  const slide = (question: string) => `Diapositiva «${question}»`;
  const [howQuestion = "", ...steps] = core?.how ?? [];
  return [
    { section: "apertura", text: guide.opening, screen: "Avatar en primer plano" },
    ...(core
      ? [
          {
            section: "explicacion" as const,
            text: spoken(core.what.join(" ")),
            screen: slide(core.what[0]),
          },
        ]
      : []),
    ...explanationParts(cls.theory ?? ""),
    ...(core
      ? [
          {
            section: "demostracion" as const,
            text: spoken(`${howQuestion} ${steps.map((step) => `${step}.`).join(" ")}`),
            screen: slide(howQuestion),
          },
        ]
      : []),
    ...guide.demo.map(([screen, text]) => ({ section: "demostracion" as const, screen, text })),
    ...(core
      ? [
          {
            section: "explicacion" as const,
            text: spoken(core.why.join(" ")),
            screen: slide(core.why[0]),
          },
        ]
      : []),
    { section: "ejemplo", text: guide.realCase, screen: "Avatar con el caso en pantalla" },
    {
      section: "resumen",
      text: `${guide.closing} ${supportLine}`,
      screen: "Diapositiva de cierre",
    },
  ];
}

function buildReview(guide: ClassGuide): ReviewQuestion[] {
  return guide.review.map((item, i) => {
    const id = `r${i + 1}`;
    if (!Array.isArray(item)) return { id, prompt: item.open, expected: item.expected };
    const [prompt, correct, ...wrong] = item;
    const answer = stablePosition(prompt, wrong.length + 1);
    const options = [...wrong];
    options.splice(answer, 0, correct);
    return { id, prompt, expected: correct, options, answer };
  });
}

export function completeClass(
  title: string,
  cls: ClassContent,
  guide?: ClassGuide,
  image?: ClassImage,
  /** Archivo del que sale la clase: decide la fotografía de la portada. */
  source = "",
  core?: ClassCore,
  rhythm?: ClassRhythm,
): ClassContent {
  if (!guide) return cls;
  const { activity } = guide;
  return {
    ...cls,
    ...(cls.presentation
      ? {
          presentation: {
            ...cls.presentation,
            slides: buildSlides(title, cls, guide, source, image, core, rhythm),
          },
        }
      : {}),
    ...(cls.activity
      ? {
          activity: {
            ...cls.activity,
            objective: activity.objective,
            durationMinutes: activity.minutes,
            resources: activity.resources,
            criteria: activity.criteria,
            deliverable: activity.deliverable,
            feedback: activity.feedback,
          },
        }
      : {}),
    script: buildScript(cls, guide, core),
    commonMistakes: guide.mistakes.map(([mistake, fix]): CommonMistake => ({ mistake, fix })),
    goodPractices: guide.practices,
    review: buildReview(guide),
    reviewMode: guide.reviewMode,
  };
}
