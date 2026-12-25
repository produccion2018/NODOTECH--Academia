import type { CurriculumClass, ProgramCurriculum, Slide } from "@/data/curriculum-types";

/**
 * Lugar de cada clase en su temario. La misma clase puede estar en un curso y en varias carreras con
 * distinto número, anterior y siguiente: por eso se agrega aquí y no en el contenido de la clase.
 */

/** «01», «02»… La 00 es la bienvenida. */
export const classNumber = (index: number) => String(index + 1).padStart(2, "0");

const classesOf = (curriculum: ProgramCurriculum) =>
  curriculum.stages.flatMap((stage) =>
    stage.modules.flatMap((mod) => mod.units.flatMap((unit) => unit.classes)),
  );

/** Número de cada clase, por identificador, contando desde el comienzo del temario. */
export const classNumbers = (curriculum: ProgramCurriculum) =>
  new Map(classesOf(curriculum).map((cls, i) => [cls.id, classNumber(i)]));

function withPlace(cls: CurriculumClass, all: CurriculumClass[], index: number): CurriculumClass {
  const slides = cls.presentation?.slides;
  const at = slides?.findIndex((slide) => slide.id === "objetivo") ?? -1;
  // Una presentación escrita en el panel se deja como está.
  if (!slides || at < 0) return cls;
  const before = all[index - 1];
  const next = all[index + 1];
  const place: Slide = {
    id: "donde-estamos",
    title: "¿Dónde estamos?",
    highlight: "estamos?",
    look: "clara",
    diagram: {
      kind: "comparacion",
      columns: [
        {
          title: "Clase anterior",
          items: [before ? `${classNumber(index - 1)}. ${before.title}` : "00. Bienvenida"],
        },
        { title: "Hoy", items: [`${classNumber(index)}. ${cls.title}`] },
        {
          title: next ? "Próxima clase" : "Después",
          items: [next ? `${classNumber(index + 1)}. ${next.title}` : "Tu proyecto final"],
        },
      ],
    },
  };
  const closing: Slide = {
    id: "proxima",
    title: next ? "Nos vemos en la próxima clase" : "Llegaste al final del temario",
    highlight: next ? "próxima clase" : "al final",
    look: "oscura",
    points: [next ? `Clase ${classNumber(index + 1)}: ${next.title}` : "Sigue tu proyecto final."],
  };
  return {
    ...cls,
    presentation: {
      ...cls.presentation!,
      tag: `Clase ${classNumber(index)}`,
      slides: [...slides.slice(0, at + 1), place, ...slides.slice(at + 1), closing],
    },
  };
}

/** Numera las clases de un recorrido y les agrega la anterior y la siguiente. */
export const placeInOrder = <T extends CurriculumClass>(classes: T[]): T[] =>
  classes.map((cls, i) => ({ ...cls, ...withPlace(cls, classes, i) }));

/** Lo mismo, dentro del temario. */
export function placeClasses(curriculum: ProgramCurriculum): ProgramCurriculum {
  const placed = placeInOrder(classesOf(curriculum));
  let index = 0;
  return {
    ...curriculum,
    stages: curriculum.stages.map((stage) => ({
      ...stage,
      modules: stage.modules.map((mod) => ({
        ...mod,
        units: mod.units.map((unit) => ({
          ...unit,
          classes: unit.classes.map(() => placed[index++]!),
        })),
      })),
    })),
  };
}
