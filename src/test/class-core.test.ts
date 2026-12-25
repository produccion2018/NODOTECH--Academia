import { describe, expect, it } from "vitest";
import type { ClassCores, ClassRhythms } from "@/data/classes/complete";
import { loadClassContent, type CourseContent } from "@/data/classes";
import { teacherOf } from "@/data/material/docentes";
import { baseCurriculum } from "@/lib/content-overrides";

const cores = import.meta.glob<{ default: ClassCores }>("../data/classes/nucleo/*.ts", {
  eager: true,
});
const classes = import.meta.glob<{ default: CourseContent }>(
  ["../data/classes/*.ts", "!../data/classes/{index,define,complete,slides}.ts"],
  { eager: true },
);

const rhythms = import.meta.glob<{ default: ClassRhythms }>("../data/classes/ritmo/*.ts", {
  eager: true,
});

describe("ritmo de las clases", () => {
  const own = Object.entries(rhythms).flatMap(([path, { default: all }]) =>
    Object.entries(all).map(([title, rhythm]) => ({ path, title, ...rhythm })),
  );

  it("cada clase tiene tres ejemplos de la vida diaria y dos preguntas para pensar", () => {
    for (const { path, title, uses, think } of own) {
      expect(classes[path.replace("ritmo/", "")]?.default[title], title).toBeTruthy();
      expect(uses, title).toHaveLength(3);
      expect(think, title).toHaveLength(2);
      for (const [place, example] of uses) {
        expect(place.length, place).toBeLessThanOrEqual(32);
        expect(example.length, example).toBeLessThanOrEqual(90);
      }
    }
  });

  it("ninguna clase se queda sin su ritmo", () => {
    const all = Object.values(classes).flatMap(({ default: content }) => Object.keys(content));
    expect(own).toHaveLength(all.length);
  });

  it("no repite ejemplos ni preguntas entre clases", () => {
    const texts = own.flatMap(({ uses, think }) => [
      ...uses.map(([, example]) => example),
      ...think.map(([question, answer]) => `${question} ${answer}`),
    ]);
    expect(new Set(texts).size).toBe(texts.length);
  });
});

describe("temario numerado", () => {
  it("sigue el orden del temario desde la clase 00", async () => {
    await loadClassContent("javascript-desde-cero");
    const curriculum = baseCurriculum("course", "javascript-desde-cero")!;
    const all = curriculum.stages.flatMap((s) =>
      s.modules.flatMap((m) => m.units.flatMap((u) => u.classes)),
    );
    expect(curriculum.welcome!.tag).toBe("Clase 00");
    expect(all[0]!.presentation!.tag).toBe("Clase 01");
    all.forEach((cls, i) => {
      const slides = cls.presentation!.slides;
      const place = JSON.stringify(slides.find((s) => s.id === "donde-estamos")?.diagram);
      expect(place).toContain(cls.title);
      expect(place).toContain(all[i - 1]?.title ?? "Bienvenida");
      expect(slides.at(-1)!.points![0]).toContain(all[i + 1]?.title ?? "proyecto final");
    });
  });
});

describe("orden de cada clase", () => {
  for (const [path, { default: content }] of Object.entries(classes))
    it(`${path.split("/").at(-1)}: qué es, cómo se hace y por qué se usa`, () => {
      const own = cores[path.replace("classes/", "classes/nucleo/")]?.default ?? {};
      expect(Object.keys(own).sort()).toEqual(Object.keys(content).sort());
      for (const { what, how, why } of Object.values(own)) {
        for (const question of [what[0], how[0], why[0]]) expect(question).toMatch(/^¿.+\?$/);
        expect(how.length).toBeGreaterThanOrEqual(4);
        expect(how.length).toBeLessThanOrEqual(5);
        for (const step of how.slice(1)) expect(step.length).toBeLessThanOrEqual(64);
        for (const answer of [what[1], why[1]]) expect(answer.length).toBeLessThanOrEqual(170);
      }
    });

  it("no repite respuestas entre clases", () => {
    const answers = Object.values(cores).flatMap(({ default: own }) =>
      Object.values(own).flatMap(({ what, why }) => [what[1], why[1]]),
    );
    expect(answers.length).toBeGreaterThan(500);
    expect(new Set(answers).size).toBe(answers.length);
  });

  it("presenta al docente solo donde hay datos confirmados", () => {
    expect(teacherOf("program", "desarrollo-full-stack")?.name).toBe("Mauro Pinto");
    expect(teacherOf("course", "javascript-desde-cero")?.name).toBe("Mauro Pinto");
    expect(teacherOf("program", "marketing-digital")).toBeUndefined();
    expect(teacherOf("course", "excel-basico")).toBeUndefined();
  });
});
