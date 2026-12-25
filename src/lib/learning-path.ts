import { getCourse, getProgram } from "@/data/catalog";
import { cachedClassContent, withClassContent } from "@/data/classes";
import { getProgramCurriculum } from "@/data/curricula";
import type { CurriculumClass, ProgramCurriculum } from "@/data/curriculum-types";
import {
  javascriptVariablesActivity,
  javascriptVariablesEvaluation,
} from "@/data/evaluations/javascript-variables";
import { placeInOrder } from "@/data/material/recorrido";
import { javascriptVariables } from "@/data/presentations/javascript-variables";

export type ItemType = "program" | "course";

export type PathClass = CurriculumClass & {
  moduleTitle: string;
  unitTitle: string;
  position: number;
};

export type LearningPath = { type: ItemType; slug: string; title: string; classes: PathClass[] };

// Material ya cargado para clases puntuales. Lo que el panel guarde para la clase tiene prioridad.
const extras: Record<string, Partial<CurriculumClass>> = {
  Variables: {
    presentation: javascriptVariables,
    activity: javascriptVariablesActivity,
    evaluation: javascriptVariablesEvaluation,
  },
};

/** Recorrido ordenado de clases de una carrera o un curso publicado. */
export function getLearningPath(
  type: string,
  slug: string,
  override?: ProgramCurriculum,
): LearningPath | undefined {
  const classes: PathClass[] = [];
  const push = (cls: CurriculumClass, moduleTitle: string, unitTitle: string) =>
    classes.push({
      ...extras[cls.title],
      ...cls,
      moduleTitle,
      unitTitle,
      position: classes.length + 1,
    });

  if (override) {
    const base = type === "program" ? getProgram(slug) : getCourse(slug);
    for (const stage of override.stages)
      for (const mod of stage.modules)
        for (const unit of mod.units)
          for (const cls of unit.classes) push(cls, mod.title, unit.title);
    return { type: type as ItemType, slug, title: base?.title ?? slug, classes };
  }
  if (type === "program") {
    const program = getProgram(slug);
    const curriculum = getProgramCurriculum(slug);
    if (!program?.published || !curriculum) return undefined;
    for (const stage of curriculum.stages)
      for (const mod of stage.modules)
        for (const unit of mod.units)
          for (const cls of unit.classes) push(withClassContent(cls), mod.title, unit.title);
    return { type, slug, title: program.title, classes: placeInOrder(classes) };
  }
  if (type === "course") {
    const course = getCourse(slug);
    if (!course?.published) return undefined;
    for (const mod of course.modules)
      for (const lesson of mod.lessons)
        push(
          {
            topics: [lesson.title],
            status: "borrador",
            durationMinutes: parseInt(lesson.duration, 10),
            ...cachedClassContent(slug, lesson.title),
            id: lesson.id,
            title: lesson.title,
          },
          mod.title,
          mod.title,
        );
    return { type, slug, title: course.title, classes: placeInOrder(classes) };
  }
  return undefined;
}

/** Estados de inscripción que habilitan el aula. */
export function isApproved(status: string) {
  return ["approved", "aprobada", "aprobado", "active", "activa"].includes(status.toLowerCase());
}
