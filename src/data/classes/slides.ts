import type { Slide } from "@/data/curriculum-types";
import { classPhotos, coverPhoto } from "@/data/material/portadas";
import { plainText } from "@/lib/slide-theme";
import type { ClassCore, ClassGuide, ClassImage, ClassRhythm } from "./complete";
import type { ClassContent } from "./define";

/**
 * Arma la presentación de una clase con el ritmo que pidieron los propietarios: una sola idea por
 * diapositiva, primero la pregunta y después la respuesta, con ejemplos de la vida diaria, pausas
 * para pensar, actividad y cierre con el material de apoyo.
 */

const codeLanguages = [
  "javascript",
  "typescript",
  "jsx",
  "tsx",
  "html",
  "css",
  "scss",
  "sql",
  "python",
  "bash",
  "json",
  "php",
  "java",
];
/** Más líneas no caben cómodas en una diapositiva; el ejemplo completo sigue en el material. */
const maxCodeLines = 16;
/** Letras de un párrafo en una hoja: más que esto se lee mejor en dos. */
const maxParagraph = 250;

type Draft = Omit<Slide, "id"> & { id?: string };

/** Lo que va en color en una pregunta: el tema en «¿Qué es una variable?», la razón en «¿Por qué se usa?». */
function questionHighlight(question: string) {
  const topic =
    /^¿(?:Qué (?:es|son|hace|hacen)(?: (?:un|una|el|la|los|las))?|Por qué) (.{3,26})\?$/.exec(
      question,
    )?.[1];
  return topic ? { highlight: topic } : {};
}

/** Título solo sobre negro, o con una frase en el recuadro. */
const statement = (title: string, highlight?: string, text?: string): Draft => ({
  title,
  ...(highlight ? { highlight } : {}),
  look: "oscura",
  ...(text ? { points: [text] } : {}),
});

const sheet = (title: string, points: string[], rest: Partial<Draft> = {}): Draft => ({
  title,
  look: "clara",
  points,
  ...rest,
});

const circles = (title: string, columns: [title: string, text: string][]): Draft => ({
  title,
  look: "clara",
  diagram: {
    kind: "comparacion",
    columns: columns.map(([name, text]) => ({ title: name, items: [text] })),
  },
});

/** Corta un párrafo por oraciones, sin partir lo que va entre comillas invertidas. */
export function splitParagraph(text: string, max = maxParagraph): string[] {
  const sentences: string[] = [];
  let from = 0;
  for (const match of text.matchAll(/[.!?:]["»)*]*\s+(?=[A-ZÁÉÍÓÚÑ¿¡`«"*(\d])/g)) {
    const end = match.index + match[0].length;
    const inCode = (text.slice(0, end).match(/`/g)?.length ?? 0) % 2 === 1;
    const inBold = (text.slice(0, end).match(/\*\*/g)?.length ?? 0) % 2 === 1;
    // «Ej. Bogotá» o «1. Abre» no terminan una oración.
    if (inCode || inBold || /(?:^|\s)(?:\d+|\p{L}{1,2})\.\s+$/u.test(text.slice(0, end))) continue;
    sentences.push(text.slice(from, end).trim());
    from = end;
  }
  sentences.push(text.slice(from).trim());
  const parts: string[] = [];
  for (const sentence of sentences.filter(Boolean)) {
    const last = parts.at(-1);
    if (last !== undefined && last.length + sentence.length < max)
      parts[parts.length - 1] = `${last} ${sentence}`;
    else parts.push(sentence);
  }
  // Una oración muy corta al final no se queda sola en una hoja.
  const tail = parts.at(-1)!;
  if (parts.length > 1 && tail.length < 60 && parts.at(-2)!.length + tail.length < max + 60)
    parts.splice(-2, 2, `${parts.at(-2)} ${tail}`);
  return parts;
}

/** Pasa un texto con párrafos, listas y código a hojas blancas con el mismo título. */
export function textSlides(title: string, text: string): Draft[] {
  const slides: Draft[] = [];
  for (const block of text.split(/\n{2,}/)) {
    const fence = /^```(\w*)\n([\s\S]*?)\n?```$/.exec(block.trim());
    if (fence) {
      slides.push({ title, code: { language: fence[1] || "text", source: fence[2]! } });
      continue;
    }
    const lines = block.split("\n").filter((line) => line.trim());
    const isItem = (line: string) => /^(?:- |\d+\. )/.test(line);
    const lead = lines
      .slice(0, lines.findIndex(isItem) < 0 ? undefined : lines.findIndex(isItem))
      .join(" ");
    const items = lines
      .filter(isItem)
      .map((line) => line.replace(/^(?:- |\d+\. )/, "").replace(/(?<!\.)\.$/, ""));
    const numbered = lines.some((line) => /^\d+\. /.test(line));
    if (lead) for (const part of splitParagraph(lead)) slides.push(sheet(title, [part]));
    if (!items.length) continue;
    // La frase que anuncia la lista le sirve de título; si es larga, la acompaña como pie.
    const previous = slides.at(-1)?.points;
    const announced = previous?.length === 1 && /:$/.test(previous[0]!) ? previous[0]! : "";
    if (announced) slides.pop();
    const asTitle = announced.length > 0 && announced.length <= 75;
    const name = asTitle ? plainText(announced.slice(0, -1)) : title;
    if (items.length === 1) {
      slides.push(sheet(title, [`${announced} ${items[0]}`.trim()]));
      continue;
    }
    const size = items.length > 6 ? Math.ceil(items.length / 2) : items.length;
    for (let i = 0; i < items.length; i += size)
      slides.push(
        sheet(name, items.slice(i, i + size), {
          ...(numbered && items.length <= 6 ? { id: "como" } : {}),
          ...(announced && !asTitle && i === 0 ? { note: announced } : {}),
        }),
      );
  }
  return slides;
}

type Section = { heading?: string; body: string };

function sectionsOf(theory: string): Section[] {
  return theory
    .split(/^## /m)
    .filter((block) => block.trim())
    .map((block, i) => {
      if (i === 0 && !theory.startsWith("## ")) return { body: block.trim() };
      const [heading = "", ...rest] = block.split("\n");
      return { heading: heading.trim(), body: rest.join("\n").trim() };
    });
}

const stems = (text: string) =>
  new Set(
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .match(/[a-z0-9]{4,}/g)
      ?.map((word) => word.slice(0, 6)) ?? [],
  );

const shared = (a: Set<string>, b: Set<string>) => {
  let count = 0;
  for (const word of a) if (b.has(word)) count++;
  return count;
};

/**
 * Reparte las diapositivas propias de la clase entre los subtítulos de la explicación, sin cambiar su
 * orden: cada una queda junto al tema con el que comparte más palabras.
 */
export function placeSlides(sections: Section[], slides: Slide[]): Slide[][] {
  const themes = sections.map(({ heading = "", body }) => ({
    head: stems(heading),
    body: stems(body),
  }));
  const score = slides.map((slide, i) => {
    const title = stems(slide.title);
    const text = stems(JSON.stringify([slide.points, slide.diagram, slide.code, slide.note]));
    return themes.map(
      ({ head, body }, s) =>
        (4 * shared(title, head) + 2 * shared(title, body) + shared(text, head) * 2) /
          Math.max(1, title.size) +
        shared(text, body) / Math.max(4, text.size) -
        // Sin otra señal, se reparten parejo.
        0.3 * Math.abs((i + 0.5) / slides.length - (s + 0.5) / sections.length),
    );
  });
  // Mejor reparto en orden: best[s] es el puntaje con la diapositiva actual en el tema s.
  let best = themes.map(() => 0);
  const from: number[][] = [];
  for (const row of score) {
    let top = 0;
    const back: number[] = [];
    best = best.map((value, s) => {
      if (value > best[top]!) top = s;
      back.push(top);
      return best[top]! + row[s]!;
    });
    from.push(back);
  }
  const placed: Slide[][] = sections.map(() => []);
  let at = best.indexOf(Math.max(...best));
  for (let i = slides.length - 1; i >= 0; i--) {
    placed[at]!.unshift(slides[i]!);
    at = from[i]![at]!;
  }
  return placed;
}

const pauseNote = "Pausa el video, escribe tu respuesta y después sigue.";

function thinkSlides(
  [question, answer, source]: ClassRhythm["think"][number],
  language: string,
): Draft[] {
  return [
    source
      ? { title: question, code: { language, source }, note: pauseNote }
      : { ...statement("Para pensar", "pensar", question), note: pauseNote },
    ...splitParagraph(answer, 200).map((part) => sheet("Respuesta", [part])),
  ];
}

export function buildSlides(
  title: string,
  cls: ClassContent,
  guide: ClassGuide,
  source: string,
  image?: ClassImage,
  core?: ClassCore,
  rhythm?: ClassRhythm,
): Slide[] {
  const own = cls.presentation?.slides ?? [];
  const example = cls.example ?? "";
  const language = cls.exampleLanguage ?? "";
  const showExample =
    codeLanguages.includes(language) && example.split("\n").length <= maxCodeLines;
  const thinkLanguage =
    own.find((slide) => codeLanguages.includes(slide.code?.language ?? ""))?.code?.language ??
    (language || "text");
  const [objectivesPhoto, activityPhoto] = classPhotos(source, title);
  const [firstThought, secondThought] = rhythm?.think ?? [];

  const sections = sectionsOf(cls.theory ?? "");
  // Lo que va antes del primer subtítulo presenta el tema: se une a la apertura.
  const lead = sections[0] && !sections[0].heading ? sections.shift()!.body : "";
  const placed = placeSlides(sections, own.slice(0, -1));
  const middle = Math.ceil(sections.length / 2);
  const explanation = sections.map(({ heading = "", body }, i) => [
    statement(heading),
    ...textSlides(heading, body),
    ...placed[i]!,
  ]);

  const { activity } = guide;
  const drafts: Draft[] = [
    {
      id: "portada",
      title,
      photo: coverPhoto(source, title),
      points: [cls.description ?? "", `Hoy: ${cls.topics.join(" · ")}`],
    },
    {
      id: "objetivo",
      title: "Objetivos de la clase",
      highlight: "de la clase",
      look: "portada",
      photo: objectivesPhoto,
      points: cls.objectives ?? [],
    },
    ...textSlides("Para empezar", guide.opening),
    ...(core
      ? [
          { ...statement(core.what[0]), ...questionHighlight(core.what[0]) },
          sheet(
            core.what[0]
              .replace(/^¿/, "")
              .replace(/\?$/, "")
              .replace(/^\p{L}/u, upper),
            [core.what[1]],
            { id: "que-es" },
          ),
        ]
      : []),
    ...(rhythm ? [circles("En la vida diaria", rhythm.uses)] : []),
    ...(lead ? textSlides("¿Para qué nos sirve?", lead) : []),
    {
      id: "conceptos",
      title: "Palabras que necesitas",
      highlight: "Palabras",
      points: (cls.concepts ?? []).map((c) => `**${c.term}**: ${c.definition}`),
    },
    ...(image
      ? [
          {
            id: "imagen",
            title: image.title,
            image: image.src,
            imageAlt: image.alt,
            note: image.note,
          },
        ]
      : []),
    ...explanation.slice(0, middle).flat(),
    ...(firstThought ? thinkSlides(firstThought, thinkLanguage) : []),
    statement("Hagamos una pausa", "pausa", "Tómate cinco minutos, estírate y vuelve."),
    ...explanation.slice(middle).flat(),
    ...(core
      ? [
          statement(core.how[0]),
          { id: "como", title: "Paso a paso", look: "clara" as const, points: core.how.slice(1) },
        ]
      : []),
    ...(guide.demo.length
      ? [
          statement("Hagámoslo juntos", "juntos"),
          ...guide.demo.flatMap(([screen, text], i) =>
            splitParagraph(text).map((part) => sheet(`Paso ${i + 1}: ${screen}`, [part])),
          ),
        ]
      : []),
    ...(showExample
      ? [{ id: "ejemplo", title: "El ejemplo completo", code: { language, source: example } }]
      : []),
    ...(secondThought ? thinkSlides(secondThought, thinkLanguage) : []),
    ...(core
      ? [
          { ...statement(core.why[0]), ...questionHighlight(core.why[0]) },
          sheet("La razón", [core.why[1]], { id: "por-que" }),
        ]
      : []),
    ...textSlides("Un caso de la vida diaria", guide.realCase),
    {
      id: "errores",
      title: "Errores comunes",
      diagram: {
        kind: "tabla",
        headers: ["Error", "Cómo evitarlo"],
        rows: guide.mistakes.map((row) => [...row]),
      },
    },
    { id: "practicas", title: "Buenas prácticas", points: guide.practices },
    ...(cls.activity
      ? [
          {
            title: "Actividad para practicar",
            highlight: "para practicar",
            look: "portada" as const,
            photo: activityPhoto,
            points: [
              cls.activity.title,
              activity.objective,
              `Tiempo: unos ${activity.minutes} minutos.`,
              `Entregas: ${activity.deliverable}`,
            ],
          },
          ...textSlides(cls.activity.title, cls.activity.instructions ?? ""),
        ]
      : []),
    ...(guide.summary
      ? [{ id: "resumen", title: "Resumen de la clase", points: guide.summary }]
      : []),
    ...own.slice(-1),
    {
      id: "repaso",
      title: "Preguntas de preparación",
      points: guide.review.map((q) => (Array.isArray(q) ? q[0] : q.open)),
      note: "Estas preguntas regresan en el repaso con el que empieza la siguiente clase.",
    },
    {
      ...statement(
        "¿Quedó claro?",
        "claro?",
        "Si te quedó alguna duda, abre el material de apoyo de esta clase.",
      ),
      id: "material",
    },
  ];
  // «como» marca una lista numerada y se repite; las demás necesitan un identificador propio.
  return drafts.map((slide, i) => ({ id: `d${i + 1}`, ...slide }));
}

function upper(letter: string) {
  return letter.toUpperCase();
}
