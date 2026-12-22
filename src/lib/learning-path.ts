import { getCourse, getProgram } from "@/data/catalog";
import { getProgramCurriculum } from "@/data/curricula";
import type { CurriculumClass } from "@/data/curriculum-types";
import { javascriptVariablesActivity, javascriptVariablesEvaluation } from "@/data/evaluations/javascript-variables";
import { javascriptVariables } from "@/data/presentations/javascript-variables";

export type ItemType = "program" | "course";

export type PathClass = CurriculumClass & { moduleTitle: string; unitTitle: string; position: number };

export type LearningPath = { type: ItemType; slug: string; title: string; classes: PathClass[] };

// Material ya cargado para clases puntuales (se moverá a la base cuando el panel lo administre).
const extras: Record<string, Partial<CurriculumClass>> = {
  Variables: { presentation: javascriptVariables, activity: javascriptVariablesActivity, evaluation: javascriptVariablesEvaluation },
  "Variables con let y const": { presentation: javascriptVariables, activity: javascriptVariablesActivity, evaluation: javascriptVariablesEvaluation },
};

/** Recorrido ordenado de clases de una carrera o un curso publicado. */
export function getLearningPath(type: string, slug: string): LearningPath | undefined {
  const classes: PathClass[] = [];
  const push = (cls: CurriculumClass, moduleTitle: string, unitTitle: string) =>
    classes.push({ ...cls, ...extras[cls.title], moduleTitle, unitTitle, position: classes.length + 1 });

  if (type === "program") {
    const program = getProgram(slug);
    const curriculum = getProgramCurriculum(slug);
    if (!program?.published || !curriculum) return undefined;
    for (const stage of curriculum.stages)
      for (const mod of stage.modules) for (const unit of mod.units) for (const cls of unit.classes) push(cls, mod.title, unit.title);
    return { type, slug, title: program.title, classes };
  }
  if (type === "course") {
    const course = getCourse(slug);
    if (!course?.published) return undefined;
    for (const mod of course.modules)
      for (const lesson of mod.lessons)
        push({ id: lesson.id, title: lesson.title, topics: [lesson.title], status: "borrador" }, mod.title, mod.title);
    return { type, slug, title: course.title, classes };
  }
  return undefined;
}

/** Estados de inscripción que habilitan el aula. */
export function isApproved(status: string) {
  return ["approved", "aprobada", "aprobado", "active", "activa"].includes(status.toLowerCase());
}
