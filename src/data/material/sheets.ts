import type {
  Activity,
  CurriculumModule,
  Milestone,
  ProgramCurriculum,
} from "@/data/curriculum-types";
import type { PdfSheet } from "@/lib/class-pdf";
import { classNumbers } from "./recorrido";

/** Hojas para descargar de las guías, las preentregas y el proyecto final. */
export const guideSheet = (program: string, mod: CurriculumModule, guide: Activity): PdfSheet => ({
  kind: "Guía de actividades",
  title: guide.title,
  context: `${program} · ${mod.title}`,
  activity: guide,
  ...(guide.feedback ? { sections: [{ title: "Si algo no salió", text: guide.feedback }] } : {}),
});

export const milestoneSheet = (program: string, item: Milestone, index: number): PdfSheet => ({
  kind: `Preentrega ${index + 1}`,
  title: item.title,
  context: `${program} · Avance del proyecto final`,
  activity: {
    objective: item.objective,
    instructions: item.instructions,
    ...(item.resources ? { resources: item.resources } : {}),
    deliverable: item.deliverable,
    criteria: item.criteria,
  },
  sections: [{ title: "Cómo usar la corrección", text: item.feedback }],
});

export function projectSheet(program: string, curriculum: ProgramCurriculum): PdfSheet {
  const { finalProject: project, milestones = [] } = curriculum;
  return {
    kind: "Proyecto final",
    title: program,
    context: "Consigna completa",
    sections: [
      { title: "El encargo", text: project.brief ?? project.steps.join("\n\n") },
      ...(project.brief && project.steps.length > 1
        ? [{ title: "Partes del proyecto", items: project.steps }]
        : []),
      { title: "Qué debe tener", items: project.requirements ?? [] },
      { title: "Qué entregas", items: project.deliverables ?? [] },
      { title: "Cómo se evalúa", items: project.criteria ?? [] },
      {
        title: "Avances que recibes corregidos",
        items: milestones.map((m, i) => `**Preentrega ${i + 1}, ${m.title}:** ${m.deliverable}`),
      },
      {
        title: "Trabajo individual",
        text: "El proyecto es tuyo: puedes pedir opiniones y consultar documentación, pero debes poder explicar cada parte y cambiarla cuando te lo pidan. Si usaste un asistente de IA, cuenta en qué y qué revisaste.",
      },
    ].filter((section) => section.text || section.items?.length),
  };
}

/** Temario completo, con el número que cada clase tiene en sus diapositivas. */
export function syllabusSheet(program: string, curriculum: ProgramCurriculum): PdfSheet {
  const numbers = classNumbers(curriculum);
  const several = curriculum.stages.length > 1;
  let count = 0;
  return {
    kind: "Temario",
    title: program,
    context: `${numbers.size} clases y la bienvenida`,
    sections: [
      {
        title: "Para empezar",
        items: ["**00. Bienvenida:** quién te acompaña y qué se va a aprender"],
      },
      ...curriculum.stages.flatMap((stage) =>
        stage.modules.map((mod) => ({
          title: `${several ? `${stage.title} · ` : ""}Módulo ${++count}: ${mod.title}`,
          items: mod.units.flatMap((unit) =>
            unit.classes.map(
              (cls) => `**${numbers.get(cls.id)}. ${cls.title}:** ${cls.topics.join(" · ")}`,
            ),
          ),
        })),
      ),
    ],
  };
}
