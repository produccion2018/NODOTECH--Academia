import { describe, expect, it } from "vitest";
import type { ClassCores } from "@/data/classes/complete";
import type { CourseContent } from "@/data/classes";
import { teacherOf } from "@/data/material/docentes";

const cores = import.meta.glob<{ default: ClassCores }>("../data/classes/nucleo/*.ts", {
  eager: true,
});
const classes = import.meta.glob<{ default: CourseContent }>(
  ["../data/classes/*.ts", "!../data/classes/{index,define,complete}.ts"],
  { eager: true },
);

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
