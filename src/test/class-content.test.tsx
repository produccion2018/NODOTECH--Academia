import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ClassEditor } from "@/components/admin/ClassEditor";
import { getCourse, programs } from "@/data/catalog";
import {
  contentLibraries,
  coursesWithContent,
  loadClassContent,
  programHasContent,
} from "@/data/classes";
import type { ClassContent } from "@/data/classes/define";
import type { CurriculumClass } from "@/data/curriculum-types";
import { baseCurriculum, courseCurriculum } from "@/lib/content-overrides";
import { diagramToText, textToDiagram } from "@/lib/diagram-text";
import { getLearningPath } from "@/lib/learning-path";

const words = (text = "") => text.split(/\s+/).filter(Boolean).length;

function expectComplete(cls: ClassContent, at: string) {
  expect(cls.status, at).toBe("en revisión");
  expect(cls.durationMinutes, at).toBeGreaterThan(0);
  expect(cls.objectives!.length, at).toBeGreaterThanOrEqual(3);
  expect(cls.concepts!.length, at).toBeGreaterThanOrEqual(4);
  for (const c of cls.concepts!) expect(c.definition, `${at}: ${c.term}`).toBeTruthy();
  expect(words(cls.theory), at).toBeGreaterThanOrEqual(180);
  expect(words(cls.example), at).toBeGreaterThanOrEqual(10);
  expect(cls.presentation!.slides.length, at).toBeGreaterThanOrEqual(7);
  const { slides } = cls.presentation!;
  const hasContent = (s: (typeof slides)[number] | undefined) =>
    Boolean(s?.points?.length || s?.code || s?.diagram || (s?.image && s.imageAlt && s.note));
  // Un título solo es la entrada a un tema: va en negro y la respuesta viene enseguida.
  slides.forEach((s, i) => {
    if (!hasContent(s))
      expect(s.look === "oscura" && hasContent(slides[i + 1]), `${at}: ${s.title}`).toBe(true);
  });
  expect(slides.filter(hasContent).length / slides.length, at).toBeGreaterThan(0.75);
  expect(words(cls.activity!.instructions), at).toBeGreaterThanOrEqual(35);
  expect(cls.evaluation!.questions.length, at).toBeGreaterThanOrEqual(5);
  expect(cls.resources!.length, at).toBeGreaterThanOrEqual(1);
  for (const q of cls.evaluation!.questions) {
    expect("feedback" in q && q.feedback, `${at}: ${q.prompt}`).toBeTruthy();
    if (q.kind === "opcion-multiple") {
      expect(new Set(q.options).size, `${at}: ${q.prompt}`).toBe(q.options.length);
      expect(q.options[q.correctIndex], at).toBeTruthy();
    }
  }
}

describe.each(coursesWithContent)("Material de %s", (slug) => {
  it("cubre todas las clases del temario, sin claves sobrantes", async () => {
    const content = await loadClassContent(slug);
    const titles = getCourse(slug)!.modules.flatMap((m) => m.lessons.map((l) => l.title));
    expect(Object.keys(content!).sort()).toEqual([...titles].sort());
  });

  it("cada clase tiene todas sus partes desarrolladas", async () => {
    await loadClassContent(slug);
    for (const cls of getLearningPath("course", slug)!.classes)
      expectComplete(cls, `${slug} › ${cls.title}`);
  });
});

const programsWithContent = programs.filter((p) => p.published);

it("todas las carreras publicadas tienen material de clases", () => {
  expect(programsWithContent.filter((p) => !programHasContent(p.slug)).map((p) => p.slug)).toEqual(
    [],
  );
});

describe.each(programsWithContent.map((p) => p.slug))("Material de la carrera %s", (slug) => {
  it("cada clase tiene su propio material completo", async () => {
    await loadClassContent(slug);
    const { classes } = getLearningPath("program", slug)!;
    for (const cls of classes) expectComplete(cls, `${slug} › ${cls.moduleTitle} › ${cls.title}`);
    const theories = new Map<string, string>();
    for (const cls of classes) {
      const at = `${cls.moduleTitle} › ${cls.title}`;
      expect(theories.get(cls.theory!), at).toBeUndefined();
      theories.set(cls.theory!, at);
    }
  });

  it("el panel recibe el mismo material y no guarda la referencia interna", async () => {
    await loadClassContent(slug);
    for (const stage of baseCurriculum("program", slug)!.stages)
      for (const mod of stage.modules)
        for (const cls of mod.units.flatMap((u) => u.classes)) {
          expect(cls.presentation?.slides.length, cls.title).toBeGreaterThan(0);
          expect(cls).not.toHaveProperty("contentRef");
        }
  });
});

describe("Material sin repeticiones", () => {
  it("ninguna clase repite teoría, actividad, preguntas ni definiciones de otra", async () => {
    const seen = new Map<string, string>();
    for (const slug of [...coursesWithContent, ...contentLibraries]) {
      const content = await loadClassContent(slug);
      for (const [title, cls] of Object.entries(content!)) {
        const texts = [
          ...cls.theory!.split("\n\n").filter((p) => words(p) > 8),
          cls.activity!.instructions,
          ...cls.evaluation!.questions.map((q) => q.prompt),
          ...cls.concepts!.map((c) => c.definition),
        ];
        for (const text of texts) {
          expect(seen.get(text), `${slug} › ${title}: «${text.slice(0, 60)}»`).toBeUndefined();
          seen.set(text, `${slug} › ${title}`);
        }
      }
    }
  });
});

describe("Guía docente de las clases", () => {
  it("cada clase trae guion, errores comunes, buenas prácticas, actividad completa y repaso", async () => {
    const seen = new Map<string, string>();
    for (const slug of [...coursesWithContent, ...contentLibraries]) {
      const content = await loadClassContent(slug);
      for (const [title, cls] of Object.entries(content!)) {
        const at = `${slug} › ${title}`;
        const sections = new Set(cls.script?.map((part) => part.section));
        for (const s of ["apertura", "explicacion", "demostracion", "ejemplo", "resumen"] as const)
          expect(sections.has(s), `${at}: ${s}`).toBe(true);
        expect(
          cls.script!.every((part) => part.text && part.screen),
          at,
        ).toBe(true);
        expect(words(cls.script!.map((part) => part.text).join(" ")), at).toBeGreaterThan(280);
        expect(cls.presentation!.slides.length, at).toBeGreaterThanOrEqual(13);
        expect(
          cls.presentation!.slides.some((x) =>
            /^(Resumen de la clase|Lo que te llevas)/.test(x.title),
          ),
          `${at}: diapositiva de resumen`,
        ).toBe(true);
        expect(cls.commonMistakes!.length, at).toBeGreaterThanOrEqual(2);
        expect(cls.goodPractices!.length, at).toBeGreaterThanOrEqual(2);
        const activity = cls.activity!;
        expect(activity.objective && activity.deliverable && activity.feedback, at).toBeTruthy();
        expect(activity.durationMinutes, at).toBeGreaterThanOrEqual(15);
        expect(activity.instructions, `${at}: pasos de la actividad`).toMatch(/^(- |\d+\. )/m);
        expect(activity.criteria!.length, at).toBeGreaterThanOrEqual(3);
        expect(activity.resources!.length, at).toBeGreaterThanOrEqual(1);
        expect(cls.review!.length, at).toBeGreaterThanOrEqual(3);
        expect(cls.review!.filter((q) => q.options).length, at).toBeGreaterThanOrEqual(2);
        for (const q of cls.review!)
          if (q.options) expect(q.options[q.answer!], `${at}: ${q.prompt}`).toBe(q.expected);
        const own = [
          cls.script![0]!.text,
          activity.objective!,
          activity.feedback!,
          ...cls.script!.filter((s) => s.section !== "explicacion").map((s) => s.text),
          ...cls.review!.map((q) => q.prompt),
          ...cls.evaluation!.questions.map((q) => q.prompt),
        ];
        for (const text of new Set(own)) {
          expect(seen.get(text), `${at}: «${text.slice(0, 60)}»`).toBeUndefined();
          seen.set(text, at);
        }
      }
    }
  });
});

describe("Edición del material en el panel", () => {
  it("el editor parte del contenido ya escrito del curso", async () => {
    const slug = coursesWithContent[0]!;
    await loadClassContent(slug);
    const curriculum = courseCurriculum(getCourse(slug)!);
    const first = curriculum.stages[0]!.modules[0]!.units[0]!.classes[0]!;
    expect(first.presentation!.slides.length).toBeGreaterThan(0);
    expect(first.id).toBe(getCourse(slug)!.modules[0]!.lessons[0]!.id);
  });

  it("los diagramas pasan a texto y vuelven sin perder datos", () => {
    const diagrams = [
      { kind: "flujo", steps: ["Uno", "Dos"] },
      { kind: "comparacion", columns: [{ title: "A", items: ["x", "y"] }] },
      { kind: "tabla", headers: ["H1", "H2"], rows: [["a", "b"]] },
      { kind: "barras", items: [{ label: "Meta: 1", value: 3.5 }], unit: "%" },
    ] as const;
    for (const d of diagrams)
      expect(
        textToDiagram(d.kind, diagramToText(d as never), "unit" in d ? d.unit : undefined),
      ).toEqual(d);
  });

  it("se pueden escribir espacios y líneas nuevas en las listas", () => {
    let last: CurriculumClass | undefined;
    function Harness() {
      const [value, setValue] = useState<CurriculumClass>({
        id: "c1",
        title: "Clase",
        topics: [],
        status: "borrador",
      });
      return (
        <ClassEditor
          value={value}
          storagePrefix="t"
          onChange={(next) => {
            last = next;
            setValue(next);
          }}
        />
      );
    }
    render(<Harness />);
    const field = screen.getByLabelText("Objetivos") as HTMLTextAreaElement;
    fireEvent.change(field, { target: { value: "Primer objetivo \n" } });
    expect(field.value).toBe("Primer objetivo \n");
    expect(last?.objectives).toEqual(["Primer objetivo"]);
    const concepts = screen.getByLabelText("Conceptos y definiciones");
    fireEvent.change(concepts, { target: { value: "Variable: nombre de un valor" } });
    expect(last?.concepts).toEqual([{ term: "Variable", definition: "nombre de un valor" }]);
  });
});
