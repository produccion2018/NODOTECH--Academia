import { getCourse, getProgram, type Course } from "@/data/catalog";
import { cachedClassContent, withClassContent } from "@/data/classes";
import { getProgramCurriculum } from "@/data/curricula";
import { cachedMaterial } from "@/data/material";
import { withMaterial } from "@/data/material/build";
import type { ProgramCurriculum } from "@/data/curriculum-types";
import { useQuery } from "@tanstack/react-query";
import { db, usesNeon } from "@/integrations/db/client";
import { useContentOverrides, type ContentRow } from "@/lib/admin";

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
                topics: [lesson.title],
                status: "borrador" as const,
                durationMinutes: parseInt(lesson.duration, 10),
                ...cachedClassContent(course.slug, lesson.title),
                id: lesson.id,
                title: lesson.title,
              })),
            },
          ],
        })),
      },
    ],
  };
}

function classesCurriculum(type: string, slug: string): ProgramCurriculum | undefined {
  if (type === "program") {
    const curriculum = getProgramCurriculum(slug);
    return (
      curriculum && {
        ...curriculum,
        stages: curriculum.stages.map((stage) => ({
          ...stage,
          modules: stage.modules.map((mod) => ({
            ...mod,
            units: mod.units.map((unit) => ({
              ...unit,
              classes: unit.classes.map(withClassContent),
            })),
          })),
        })),
      }
    );
  }
  const course = getCourse(slug);
  return course ? courseCurriculum(course) : undefined;
}

/**
 * Temario base de un programa o curso, con su material, antes de los cambios hechos en el panel. El
 * material aparece cuando `useClassContent` terminó de descargarlo.
 */
export function baseCurriculum(type: string, slug: string): ProgramCurriculum | undefined {
  const curriculum = classesCurriculum(type, slug);
  const title = (type === "program" ? getProgram(slug) : getCourse(slug))?.title ?? "";
  return curriculum && withMaterial(type, title, curriculum, cachedMaterial(slug));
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

export type PanelItem = {
  type: "program" | "course";
  slug: string;
  title: string;
  summary: string;
  duration: string;
};

/** Carreras y cursos creados desde el panel (no están en el catálogo base) y publicados. */
export function panelOnlyItems(rows: ContentRow[] | undefined): PanelItem[] {
  return (rows ?? [])
    .filter(
      (r) =>
        r.published === true &&
        !(r.item_type === "program" ? getProgram(r.item_slug) : getCourse(r.item_slug)),
    )
    .map((r) => ({
      type: r.item_type,
      slug: r.item_slug,
      title: r.data.title ?? r.item_slug,
      summary: r.data.summary ?? "",
      duration: r.data.duration ?? "A definir",
    }));
}

/** Carreras y cursos del catálogo que los propietarios despublicaron o archivaron desde el panel. */
export function hiddenItemKeys(rows: ContentRow[] | undefined): Set<string> {
  return new Set(
    (rows ?? [])
      .filter((r) => r.published === false || r.data.archived === true)
      .map((r) => `${r.item_type}:${r.item_slug}`),
  );
}

/**
 * Lo despublicado o archivado, también para visitantes: la política de academic_content no les deja leer
 * esas filas, así que la base lo informa con hidden_catalog_items() (solo tipo y slug).
 */
export function useHiddenItems(): Set<string> {
  const overrides = useContentOverrides();
  const hidden = useQuery({
    queryKey: ["hidden-catalog-items"],
    enabled: usesNeon,
    queryFn: async () => {
      const { data, error } = await db.rpc("hidden_catalog_items");
      if (error) throw error;
      return ((data ?? []) as { item_type: string; item_slug: string }[]).map(
        (r) => `${r.item_type}:${r.item_slug}`,
      );
    },
  });
  const keys = hiddenItemKeys(overrides.data);
  for (const k of hidden.data ?? []) keys.add(k);
  return keys;
}
