import { getCourse, getProgram } from "@/data/catalog";

/**
 * Presentación del docente en la bienvenida (clase 00). Solo van datos que el propio docente dio: un
 * área sin datos confirmados no muestra presentación. No completar con supuestos.
 */
export type Teacher = {
  name: string;
  /** Formación, oficio y lugar, como los cuenta la persona. */
  about: string[];
  /** Qué espera que logren los estudiantes. */
  promise: [title: string, text: string];
  highlight: string;
};

/** Datos dictados por Mauro Pinto el 25/12/2026. */
const programming: Teacher = {
  name: "Mauro Pinto",
  about: [
    "Licenciado en comunicación audiovisual y comunicador social",
    "Programador full stack, especialista en React y Python",
    "Cartagenero, colombiano",
    "Vivo en Buenos Aires, Argentina",
  ],
  promise: [
    "La idea es que salgas programando",
    "Que entiendas los conceptos y puedas usarlos, ya sea para trabajar de manera independiente o en una empresa.",
  ],
  highlight: "programando",
};

export function teacherOf(type: string, slug: string): Teacher | undefined {
  const area = type === "program" ? getProgram(slug)?.area : getCourse(slug)?.category;
  return area?.startsWith("Programación") ? programming : undefined;
}
