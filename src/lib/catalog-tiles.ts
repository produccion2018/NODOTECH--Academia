import type { ProgramTileData } from "@/components/ds";
import { courses, type Course, type Program } from "@/data/catalog";

/** Convierte una carrera del catálogo en una tarjeta. Las etiquetas son los cursos que la componen. */
export function programToTile(program: Program): ProgramTileData {
  const tags = courses.filter((c) => program.courseSlugs.includes(c.slug)).map((c) => c.title);
  return {
    kind: "carrera",
    slug: program.slug,
    title: program.title,
    summary: program.summary,
    category: program.area,
    duration: program.duration,
    tags,
  };
}

/** Convierte un curso del catálogo en una tarjeta. Las etiquetas son sus habilidades. */
export function courseToTile(course: Course): ProgramTileData {
  return {
    kind: "curso",
    slug: course.slug,
    title: course.title,
    summary: course.summary,
    category: course.category,
    duration: course.hours > 0 ? course.duration : null,
    tags: course.skills,
  };
}
