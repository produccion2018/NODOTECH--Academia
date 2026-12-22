import { getCourse, getProgram, type Course } from "@/data/catalog";
import { getProgramCurriculum } from "@/data/curricula";
import type { ProgramCurriculum } from "@/data/curriculum-types";
import type { ContentRow } from "@/lib/admin";

/** Un curso expresado con la misma estructura que una carrera (una sola etapa). */
export function courseCurriculum(course: Course): ProgramCurriculum {
  return {
    programSlug: course.slug,
    proposedDuration: course.duration,
    status: "en revisión",
    finalProject: { title: "Proyecto", steps: course.project ? [course.project] : [] },
    stages: [
      {
        id: `${course.slug}-e1`,
        title: "Contenido",
        modules: course.modules.map((mod) => ({
          id: `${course.slug}-${mod.id}`,
          title: mod.title,
          units: [
            {
              id: `${course.slug}-${mod.id}-u1`,
              title: mod.title,
              classes: mod.lessons.map((lesson) => ({
                id: lesson.id,
                title: lesson.title,
                topics: [lesson.title],
                status: "borrador" as const,
              })),
            },
          ],
        })),
      },
    ],
  };
}

/** Temario base de un programa o curso, antes de los cambios hechos en el panel. */
export function baseCurriculum(type: string, slug: string): ProgramCurriculum | undefined {
  if (type === "program") return getProgramCurriculum(slug);
  const course = getCourse(slug);
  return course ? courseCurriculum(course) : undefined;
}

export function findOverride(rows: ContentRow[] | undefined, type: string, slug: string) {
  return rows?.find((r) => r.item_type === type && r.item_slug === slug);
}

/** Datos visibles de un programa o curso con los cambios del panel aplicados. */
export function resolveItem(type: string, slug: string, rows: ContentRow[] | undefined) {
  const base = type === "program" ? getProgram(slug) : getCourse(slug);
  const override = findOverride(rows, type, slug);
  if (!base && !override) return undefined;
  return {
    title: override?.data.title ?? base?.title ?? slug,
    summary: override?.data.summary ?? base?.summary ?? "",
    duration: override?.data.duration ?? base?.duration ?? "A definir",
    published: override?.published ?? base?.published ?? false,
    curriculum: override?.data.curriculum ?? baseCurriculum(type, slug),
    isNew: !base,
  };
}
