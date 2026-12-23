import type {
  Activity,
  Concept,
  CurriculumClass,
  Question,
  Resource,
  Slide,
} from "@/data/curriculum-types";

/** Contenido de una clase sin su lugar en el temario. En los cursos, la duración la da el temario. */
export type ClassContent = Omit<CurriculumClass, "id" | "title" | "contentRef">;

type QuestionSpec = (id: string) => Question;

/** Reparte la opción correcta de forma estable para que no quede siempre en el mismo lugar. */
export function stablePosition(text: string, size: number) {
  let hash = 7;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return (hash >>> 3) % size;
}

/** Pregunta de opción múltiple: primero la respuesta correcta y después las incorrectas. */
export function opcion(
  prompt: string,
  correct: string,
  wrong: string[],
  feedback: string,
): QuestionSpec {
  const correctIndex = stablePosition(prompt, wrong.length + 1);
  const options = [...wrong];
  options.splice(correctIndex, 0, correct);
  return (id) => ({
    id,
    kind: "opcion-multiple",
    prompt,
    options,
    correctIndex,
    points: 1,
    feedback,
  });
}

export function vf(prompt: string, correct: boolean, feedback: string): QuestionSpec {
  return (id) => ({ id, kind: "verdadero-falso", prompt, correct, points: 1, feedback });
}

/**
 * Arma una clase completa. Todo el contenido queda «en revisión»: es la propuesta que los
 * propietarios aprueban o corrigen desde el panel.
 */
export function clase(spec: {
  /** Qué se aprende y para qué sirve, en una o dos frases. */
  description: string;
  /** Solo en clases de carrera: en los cursos la duración viene del temario. */
  durationMinutes?: number;
  objectives: string[];
  topics: string[];
  concepts: [term: string, definition: string][];
  theory: string;
  example: string;
  exampleLanguage?: string;
  slidesTitle: string;
  slides: Omit<Slide, "id">[];
  activity: Omit<Activity, "kind"> & { kind?: Activity["kind"] };
  questions: QuestionSpec[];
  resources: [title: string, url: string][];
}): ClassContent {
  const concepts: Concept[] = spec.concepts.map(([term, definition]) => ({ term, definition }));
  const resources: Resource[] = spec.resources.map(([title, url]) => ({
    title,
    url,
    kind: "enlace",
  }));
  return {
    status: "en revisión",
    description: spec.description,
    ...(spec.durationMinutes ? { durationMinutes: spec.durationMinutes } : {}),
    objectives: spec.objectives,
    topics: spec.topics,
    concepts,
    theory: spec.theory.trim(),
    example: spec.example.trim(),
    ...(spec.exampleLanguage ? { exampleLanguage: spec.exampleLanguage } : {}),
    presentation: {
      title: spec.slidesTitle,
      objectives: spec.objectives,
      slides: spec.slides.map((slide, i) => ({ id: `d${i + 1}`, ...slide })),
      pdfDownloadEnabled: false,
    },
    activity: { kind: "ejercicio", ...spec.activity },
    evaluation: {
      title: `Comprobación: ${spec.slidesTitle}`,
      attemptsAllowed: 3,
      passingGrade: 3,
      questions: spec.questions.map((build, i) => build(`q${i + 1}`)),
    },
    resources,
  };
}
