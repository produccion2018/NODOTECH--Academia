import type {
  CommonMistake,
  ReviewMode,
  ReviewQuestion,
  ScriptPart,
  Slide,
} from "@/data/curriculum-types";
import { coverPhoto } from "@/data/material/portadas";
import { stablePosition, type ClassContent } from "./define";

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

export type CourseGuides = Record<string, ClassGuide>;

/** Imagen educativa de una clase. Se dibuja con scripts/imagenes y vive en `imagenes/`. */
export type ClassImage = { src: string; title: string; note: string; alt: string };

export type ClassImages = Record<string, ClassImage>;

const codeLanguages = [
  "javascript",
  "typescript",
  "jsx",
  "tsx",
  "html",
  "css",
  "scss",
  "sql",
  "python",
  "bash",
  "json",
  "php",
  "java",
];
/** Más líneas no caben cómodas en una diapositiva; el ejemplo completo sigue en el material. */
const maxCodeLines = 16;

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

function buildScript(cls: ClassContent, guide: ClassGuide): ScriptPart[] {
  return [
    { section: "apertura", text: guide.opening, screen: "Avatar en primer plano" },
    ...explanationParts(cls.theory ?? ""),
    ...guide.demo.map(([screen, text]) => ({ section: "demostracion" as const, screen, text })),
    { section: "ejemplo", text: guide.realCase, screen: "Avatar con el caso en pantalla" },
    { section: "resumen", text: guide.closing, screen: "Diapositiva de cierre" },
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

/** Presentación completa: apertura, conceptos, desarrollo, errores, buenas prácticas y repaso. */
function buildSlides(
  title: string,
  cls: ClassContent,
  guide: ClassGuide,
  source: string,
  image?: ClassImage,
): Slide[] {
  const own = cls.presentation?.slides ?? [];
  const example = cls.example ?? "";
  const showExample =
    codeLanguages.includes(cls.exampleLanguage ?? "") && example.split("\n").length <= maxCodeLines;
  return [
    {
      id: "portada",
      title,
      photo: coverPhoto(source, title),
      points: [cls.description ?? "", `Hoy: ${cls.topics.join(" · ")}`],
    },
    {
      id: "objetivo",
      title: "Al terminar vas a poder",
      highlight: "vas a poder",
      points: cls.objectives ?? [],
    },
    {
      id: "conceptos",
      title: "Palabras que necesitas",
      highlight: "Palabras",
      points: (cls.concepts ?? []).map((c) => `**${c.term}**: ${c.definition}`),
    },
    ...(image
      ? [
          {
            id: "imagen",
            title: image.title,
            image: image.src,
            imageAlt: image.alt,
            note: image.note,
          },
        ]
      : []),
    ...own.slice(0, -1),
    ...(showExample
      ? [
          {
            id: "ejemplo",
            title: "El ejemplo completo",
            code: { language: cls.exampleLanguage!, source: example },
          },
        ]
      : []),
    {
      id: "errores",
      title: "Errores comunes",
      diagram: {
        kind: "tabla",
        headers: ["Error", "Cómo evitarlo"],
        rows: guide.mistakes.map((row) => [...row]),
      },
    },
    { id: "practicas", title: "Buenas prácticas", points: guide.practices },
    ...(guide.summary
      ? [{ id: "resumen", title: "Resumen de la clase", points: guide.summary }]
      : []),
    ...own.slice(-1),
    {
      id: "repaso",
      title: "Preguntas de preparación",
      points: guide.review.map((q) => (Array.isArray(q) ? q[0] : q.open)),
      note: "Respóndelas antes de ver el video y sin mirar el material. Vuelven en el repaso con el que empieza la clase siguiente.",
    },
  ];
}

export function completeClass(
  title: string,
  cls: ClassContent,
  guide?: ClassGuide,
  image?: ClassImage,
  /** Archivo del que sale la clase: decide la fotografía de la portada. */
  source = "",
): ClassContent {
  if (!guide) return cls;
  const { activity } = guide;
  return {
    ...cls,
    ...(cls.presentation
      ? {
          presentation: {
            ...cls.presentation,
            slides: buildSlides(title, cls, guide, source, image),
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
    script: buildScript(cls, guide),
    commonMistakes: guide.mistakes.map(([mistake, fix]): CommonMistake => ({ mistake, fix })),
    goodPractices: guide.practices,
    review: buildReview(guide),
    reviewMode: guide.reviewMode,
  };
}
