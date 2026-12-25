import type {
  Activity,
  CurriculumModule,
  Evaluation,
  Milestone,
  Presentation,
  ProgramCurriculum,
  Slide,
} from "@/data/curriculum-types";
import { certification, completionRules, courseDetails, programDetails } from "@/data/fichas";
import { teacherOf, type Teacher } from "./docentes";
import { classNumbers, placeClasses } from "./recorrido";
import type { Idea, MilestoneSpec, ModuleSpec, ProgramMaterial } from "./define";

/**
 * Arma las presentaciones, guías, parciales y preentregas de una carrera o un curso con lo escrito
 * en `programas/`. Lo que ya existe en otro lugar (clases del módulo, fichas, reglas para terminar)
 * se toma de ahí, para que un cambio no deje el material contando otra cosa.
 */

const deck = (title: string, tag: string, objectives: string[], slides: Slide[]): Presentation => ({
  title,
  tag,
  objectives,
  slides,
  pdfDownloadEnabled: true,
});

const idea = (id: string, [title, content, note]: Idea): Slide => ({
  id,
  title,
  ...(Array.isArray(content) ? { points: content } : { diagram: content }),
  ...(note ? { note } : {}),
});

/** Pasos numerados en el formato de las instrucciones de una actividad. */
const numbered = (steps: string[]) => steps.map((step, i) => `${i + 1}. ${step}`).join("\n\n");

const classTitles = (mod: CurriculumModule) =>
  mod.units.flatMap((unit) => unit.classes.map((cls) => cls.title));

/** Reparte en partes parejas de hasta `max`: ocho clases van en 4 y 4, no en 7 y 1. */
function chunks<T>(items: T[], max: number) {
  const count = Math.ceil(items.length / max);
  const size = Math.ceil(items.length / count);
  return Array.from({ length: count }, (_, i) => items.slice(i * size, (i + 1) * size));
}

/** Clases de un módulo con el número que tienen en el temario. */
const numberedClasses = (mod: CurriculumModule, numbers: Map<string, string>) =>
  mod.units.flatMap((unit) => unit.classes.map((cls) => [numbers.get(cls.id) ?? "", cls.title]));

/** El temario de un curso, un módulo por diapositiva. */
const syllabusSlides = (modules: CurriculumModule[], numbers: Map<string, string>): Slide[] =>
  modules.flatMap((mod, m) => {
    const parts = chunks(numberedClasses(mod, numbers), 7);
    return parts.map((rows, i) => ({
      id: `temario-${m + 1}-${i + 1}`,
      title: `Módulo ${m + 1}: ${mod.title}`,
      highlight: `Módulo ${m + 1}`,
      diagram: { kind: "tabla" as const, headers: ["Clase", "Tema"], rows },
    }));
  });

function moduleSlides(
  mod: CurriculumModule,
  spec: ModuleSpec,
  numbers: Map<string, string>,
): Slide[] {
  const titles = classTitles(mod);
  const parts = chunks(numberedClasses(mod, numbers), 7);
  return [
    { id: "portada", title: mod.title, photo: spec.photo, points: [spec.lead] },
    { id: "por-que", title: spec.why[0], points: [spec.why[1]] },
    ...parts.map((rows, i): Slide => ({
      id: `clases-${i + 1}`,
      title:
        titles.length === 1
          ? "La clase de este módulo"
          : `Las ${titles.length} clases del módulo${parts.length > 1 ? ` (${i + 1} de ${parts.length})` : ""}`,
      highlight: titles.length === 1 ? "clase" : `${titles.length} clases`,
      diagram: { kind: "tabla", headers: ["Clase", "Tema"], rows },
    })),
    ...spec.ideas.map((item, i) => idea(`idea-${i + 1}`, item)),
    { id: "antes", title: "Antes de empezar, asegúrate", highlight: "Antes", points: spec.before },
    {
      id: "proyecto",
      title: "Lo que suma a tu proyecto final",
      highlight: "proyecto final",
      points: [spec.project],
    },
    {
      id: "guia",
      title: `Guía de actividades: ${spec.guide.title}`,
      highlight: "Guía de actividades",
      look: "clara",
      points: [
        `**Para qué:** ${spec.guide.objective}`,
        `**Tiempo:** unos ${spec.guide.minutes} minutos, cuando te quede bien`,
        `**Qué entregas:** ${spec.guide.deliverable}`,
      ],
    },
    {
      id: "repaso",
      title: "Al cerrar el módulo, responde",
      highlight: "responde",
      points: spec.check,
      note: "Si alguna te cuesta, vuelve a la clase que la explica antes de seguir.",
    },
  ];
}

function guideActivity(spec: ModuleSpec): Activity {
  const { guide } = spec;
  return {
    title: guide.title,
    kind: "ejercicio",
    objective: guide.objective.charAt(0).toUpperCase() + guide.objective.slice(1),
    durationMinutes: guide.minutes,
    instructions: numbered(guide.steps),
    ...(guide.needs ? { resources: guide.needs } : {}),
    deliverable: guide.deliverable,
    criteria: guide.criteria,
    feedback: guide.feedback,
  };
}

function exam(spec: ProgramMaterial["exams"][string]): Evaluation {
  return {
    title: spec.title,
    questions: spec.questions.map((question, i) => question(`p${i + 1}`)),
    attemptsAllowed: 2,
    passingGrade: 3,
  };
}

const milestone = (slug: string, spec: MilestoneSpec, index: number): Milestone => ({
  id: `${slug}-preentrega-${index + 1}`,
  moduleId: `${slug}-${spec.after}`,
  title: spec.title,
  objective: spec.objective,
  instructions: numbered(spec.steps),
  deliverable: spec.deliverable,
  criteria: spec.criteria,
  feedback: spec.feedback,
  suggestedDays: spec.days,
});

function welcomeSlides(
  title: string,
  rules: string[],
  spec: ProgramMaterial["welcome"],
  modules: string[],
  teacher: Teacher | undefined,
  syllabus: Slide[],
): Slide[] {
  return [
    {
      id: "portada",
      title: `Te damos la bienvenida a ${title}`,
      highlight: title,
      photo: spec.photo,
      points: [spec.hello],
    },
    ...(teacher
      ? [
          {
            id: "docente",
            title: `Hola, soy ${teacher.name}`,
            highlight: teacher.name,
            look: "oscura" as const,
            points: teacher.about,
          },
          {
            id: "meta",
            title: teacher.promise[0],
            highlight: teacher.highlight,
            points: [teacher.promise[1]],
          },
        ]
      : []),
    { id: "gancho", title: spec.hook[0], points: [spec.hook[1]] },
    {
      id: "aprender",
      title: "Lo que vamos a aprender",
      highlight: "aprender",
      look: "oscura",
      points: modules.slice(0, 8),
      ...(modules.length > 8
        ? {
            note: `Son ${modules.length} módulos. Estos son los primeros; el recorrido completo está en la introducción.`,
          }
        : {}),
    },
    ...syllabus,
    {
      id: "clase",
      title: "Así se estudia una clase",
      highlight: "una clase",
      diagram: {
        kind: "flujo",
        steps: [
          "Repaso de la anterior",
          "Diapositivas y material",
          "Video grabado",
          "Actividad",
          "Evaluación",
        ],
      },
    },
    {
      id: "grabadas",
      title: "Tus clases son grabadas",
      highlight: "grabadas",
      points: [
        "El video se activa en el turno que elegiste al inscribirte. Después lo repites cuando lo necesites. No hay clases en vivo.",
      ],
    },
    {
      id: "practica",
      title: "Tres maneras de practicar",
      highlight: "practicar",
      diagram: {
        kind: "comparacion",
        columns: [
          {
            title: "Actividad de clase",
            items: ["Corta, al final de cada clase", "Usa solo lo que acabas de ver"],
          },
          {
            title: "Guía de actividades",
            items: ["Una por módulo, a tu ritmo", "Prepara una parte del proyecto final"],
          },
          {
            title: "Preentrega",
            items: ["Un avance del proyecto, con fecha", "Recibe corrección para mejorarlo"],
          },
        ],
      },
    },
    {
      id: "semana",
      title: "Tu primera semana",
      highlight: "primera semana",
      look: "clara",
      points: spec.firstWeek,
    },
    {
      id: "terminar",
      title: "Para terminar vas a necesitar",
      highlight: "terminar",
      look: "clara",
      points: rules,
    },
    { id: "ia", title: "Tu aprendizaje y la IA", highlight: "la IA", points: [spec.ai] },
    {
      id: "dudas",
      title: "Dudas de quien empieza",
      highlight: "Dudas",
      diagram: { kind: "tabla", headers: ["Pregunta", "Respuesta"], rows: spec.doubts },
    },
    {
      id: "certificado",
      title: "El certificado",
      highlight: "certificado",
      points: [certification],
    },
    { id: "cierre", title: "Empieza por la primera clase", points: [spec.closing] },
  ];
}

function introSlides(
  title: string,
  curriculum: ProgramCurriculum,
  spec: ProgramMaterial,
  numbers: Map<string, string>,
  details: { skills: string[]; entry: string[]; goals: string[] },
): Slide[] {
  const several = curriculum.stages.length > 1;
  const route = curriculum.stages.flatMap((stage, s) => {
    const parts = chunks(
      stage.modules.map((mod) => {
        const titles = numberedClasses(mod, numbers).map(([number]) => number);
        const [first = "", last = ""] = [titles[0], titles.at(-1)];
        return [mod.title, first === last ? `Clase ${first}` : `Clases ${first} a ${last}`];
      }),
      6,
    );
    return parts.map((rows, i): Slide => ({
      id: `ruta-${s + 1}-${i + 1}`,
      title: `${several ? stage.title : "El recorrido"}${parts.length > 1 ? ` (${i + 1} de ${parts.length})` : ""}`,
      highlight: several ? stage.title : "recorrido",
      diagram: { kind: "tabla", headers: ["Módulo", "Clases"], rows },
      ...(i === 0 && details.goals[s] ? { note: details.goals[s] } : {}),
    }));
  });
  const { finalProject } = curriculum;
  return [
    { id: "portada", title, photo: spec.intro.photo, points: [spec.intro.lead] },
    ...spec.intro.ideas.map((item, i) => idea(`idea-${i + 1}`, item)),
    {
      id: "logros",
      title: "Al terminar podrás",
      highlight: "podrás",
      look: "oscura",
      points: details.skills,
    },
    ...route,
    {
      id: "herramientas",
      title: "Con qué vas a trabajar",
      highlight: "trabajar",
      diagram: { kind: "tabla", headers: ["Herramienta", "Para qué"], rows: spec.intro.tools },
    },
    { id: "punto-de-partida", title: "De dónde partes", points: details.entry },
    {
      id: "proyecto",
      title: "Tu proyecto final",
      highlight: "proyecto",
      points: [spec.project.brief],
    },
    ...(finalProject.steps.length > 1
      ? [
          {
            id: "pasos",
            title: "El proyecto, paso a paso",
            highlight: "paso a paso",
            diagram: { kind: "flujo" as const, steps: finalProject.steps },
          },
        ]
      : []),
    {
      id: "preentregas",
      title: spec.milestones.length === 1 ? "Tu preentrega" : "Tus preentregas",
      diagram: {
        kind: "tabla",
        headers: ["Avance", "Qué entregas"],
        rows: spec.milestones.map((m) => [m.title, m.deliverable]),
      },
      note: "Las fechas de tu grupo aparecen en el aula.",
    },
    {
      id: "cierre",
      title: "Listo para el primer módulo",
      highlight: "primer módulo",
      points: [spec.intro.closing],
    },
  ];
}

/** Completa un temario con el material de su carrera o curso. Lo que el temario ya traía se respeta. */
export function withMaterial(
  type: string,
  title: string,
  base: ProgramCurriculum,
  spec: ProgramMaterial | undefined,
): ProgramCurriculum {
  const curriculum = placeClasses(base);
  if (!spec) return curriculum;
  const numbers = classNumbers(curriculum);
  const modules = curriculum.stages.flatMap((stage) => stage.modules);
  const slug = curriculum.programSlug;
  const program = type === "program" ? programDetails[slug] : undefined;
  const course = type === "course" ? courseDetails[slug] : undefined;
  const details = {
    skills: program?.competencies ?? course?.outcomes ?? [],
    entry: program ? program.requirements : course ? [course.entryProfile] : [],
    goals: program?.stageGoals ?? [],
  };
  const rules = [...completionRules, ...(program?.completion ?? course?.approval ?? [])];
  return {
    ...curriculum,
    welcome:
      curriculum.welcome ??
      deck(
        `Bienvenida a ${title}`,
        "Clase 00",
        [],
        welcomeSlides(
          title,
          rules,
          spec.welcome,
          modules.map((mod) => mod.title),
          teacherOf(type, slug),
          // El de una carrera es largo: va en la introducción y en la hoja del temario.
          type === "course" ? syllabusSlides(modules, numbers) : [],
        ),
      ),
    intro:
      curriculum.intro ??
      deck(
        `Introducción a ${title}`,
        "Introducción",
        details.skills,
        introSlides(title, curriculum, spec, numbers, details),
      ),
    milestones: curriculum.milestones ?? spec.milestones.map((item, i) => milestone(slug, item, i)),
    finalProject: { ...spec.project, ...curriculum.finalProject },
    stages: curriculum.stages.map((stage) => ({
      ...stage,
      modules: stage.modules.map((mod) => {
        const key = mod.id.slice(slug.length + 1);
        const own = spec.modules[key];
        const test = spec.exams[key];
        return {
          ...(own
            ? {
                presentation: deck(
                  mod.title,
                  `Módulo ${modules.indexOf(mod) + 1}`,
                  [],
                  moduleSlides(mod, own, numbers),
                ),
                guide: guideActivity(own),
              }
            : {}),
          ...(test ? { exam: exam(test) } : {}),
          ...mod,
        };
      }),
    })),
  };
}
