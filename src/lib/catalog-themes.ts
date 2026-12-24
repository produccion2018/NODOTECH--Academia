import type { ProgramTileData } from "@/components/ds";
import type { Course, Program } from "@/data/catalog";
import { courseToTile, programToTile } from "@/lib/catalog-tiles";

/** Áreas comunes a carreras y cursos: en el catálogo cada tipo nombra las suyas de forma distinta. */
export const themes = [
  { id: "programacion", label: "Programación", areas: ["Programación", "Programación frontend"] },
  { id: "ia", label: "Inteligencia artificial", areas: ["Inteligencia artificial"] },
  { id: "datos", label: "Datos", areas: ["Datos", "Datos y productividad"] },
  {
    id: "marketing",
    label: "Marketing y redes sociales",
    areas: ["Marketing", "Comunicación digital", "Marketing y contenidos"],
  },
  { id: "seguridad", label: "Seguridad y redes", areas: ["Seguridad", "Seguridad y redes"] },
  { id: "diseno", label: "Diseño", areas: ["Diseño", "Diseño digital"] },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export function themeOf(area: string): ThemeId | undefined {
  return themes.find((theme) => (theme.areas as readonly string[]).includes(area))?.id;
}

export type Goal = "carrera" | "curso" | "no-se";
export type Experience = "nada" | "algo";

/**
 * Sugerencias del test «¿No sabes cuál elegir?», de mayor a menor afinidad (máximo dos).
 * Solo usa datos del catálogo: tipo, área y nivel.
 */
export function suggest(
  answers: { goal: Goal; theme: ThemeId; experience: Experience },
  catalog: { programs: Program[]; courses: Course[] },
): ProgramTileData[] {
  const careers = catalog.programs
    .filter((p) => themeOf(p.area) === answers.theme)
    .map(programToTile);
  const wanted = answers.experience === "algo" ? "Intermedio" : "Principiante";
  const short = catalog.courses
    .filter((c) => themeOf(c.category) === answers.theme)
    .sort((a, b) => Number(b.level === wanted) - Number(a.level === wanted))
    .map(courseToTile);

  if (answers.goal === "carrera") return (careers.length ? careers : short).slice(0, 2);
  if (answers.goal === "curso") return (short.length ? short : careers).slice(0, 2);
  return [...careers.slice(0, 1), ...short.slice(0, 1)];
}
