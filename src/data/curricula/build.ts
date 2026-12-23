import type { CurriculumModule, CurriculumStage, ProgramCurriculum } from "@/data/curriculum-types";

/**
 * Ayudantes para cargar los temarios que enviaron los propietarios sin repetir estructura.
 * Un módulo con temas se convierte en una unidad con una clase por tema. Un módulo sin temas
 * queda con sus clases «en preparación» hasta que el equipo académico las defina.
 */

export function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Un tema puede indicar de dónde toma su material: «archivo#Título de la clase». */
export type TopicSpec = string | [title: string, contentRef: string];

export type ModuleSpec = { title: string; topics?: TopicSpec[] };

export function buildModule(prefix: string, index: number, spec: ModuleSpec): CurriculumModule {
  const moduleId = `${prefix}-m${index + 1}`;
  const topics = spec.topics ?? [];
  return {
    id: moduleId,
    title: spec.title,
    units:
      topics.length === 0
        ? []
        : [
            {
              id: `${moduleId}-u1`,
              title: spec.title,
              classes: topics.map((topic, i) => {
                const [title, contentRef] = typeof topic === "string" ? [topic] : topic;
                return {
                  id: `${moduleId}-c${i + 1}-${slugify(title)}`,
                  title,
                  topics: [title],
                  status: "borrador" as const,
                  ...(contentRef ? { contentRef } : {}),
                };
              }),
            },
          ],
  };
}

/** Reparte los módulos en etapas consecutivas de tamaño parecido, sin cambiar su orden. */
export function splitInStages(
  prefix: string,
  modules: CurriculumModule[],
  stageCount: number,
): CurriculumStage[] {
  const size = Math.ceil(modules.length / stageCount);
  return Array.from({ length: stageCount }, (_, i) => ({
    id: `${prefix}-e${i + 1}`,
    title: `Etapa ${i + 1}`,
    modules: modules.slice(i * size, (i + 1) * size),
  })).filter((stage) => stage.modules.length > 0);
}

export function buildCurriculum(args: {
  programSlug: string;
  proposedDuration: string;
  stageCount: number;
  modules: ModuleSpec[];
  finalProject: { title: string; steps: string[] };
}): ProgramCurriculum {
  const prefix = args.programSlug;
  const modules = args.modules.map((spec, i) => buildModule(prefix, i, spec));
  return {
    programSlug: args.programSlug,
    proposedDuration: args.proposedDuration,
    status: "en revisión",
    stages: splitInStages(prefix, modules, args.stageCount),
    finalProject: args.finalProject,
  };
}
