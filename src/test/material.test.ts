import { describe, expect, it } from "vitest";

import { courses, programs } from "@/data/catalog";
import { loadClassContent } from "@/data/classes";
import type { ProgramCurriculum } from "@/data/curriculum-types";
import { hasMaterial } from "@/data/material";
import type { ProgramMaterial } from "@/data/material/define";
import { photos } from "@/data/material/fotos";
import { baseCurriculum } from "@/lib/content-overrides";

const files = import.meta.glob<{ default: ProgramMaterial }>("../data/material/programas/*.ts", {
  eager: true,
});
const specOf = (slug: string) => files[`../data/material/programas/${slug}.ts`]!.default;

const items = [
  ...programs.filter((p) => p.published).map((p) => ["program", p.slug] as const),
  ...courses.filter((c) => c.published).map((c) => ["course", c.slug] as const),
];

/** En lo escrito, los módulos llevan la clave corta: «m1», «modulo-1». */
const key = (slug: string, id: string) => id.slice(slug.length + 1);

async function open(type: "program" | "course", slug: string): Promise<ProgramCurriculum> {
  await loadClassContent(slug);
  return baseCurriculum(type, slug)!;
}

it("hay material propio para las 8 carreras y los 13 cursos", () => {
  expect(items).toHaveLength(21);
  for (const [, slug] of items) expect(hasMaterial(slug), slug).toBe(true);
});

describe.each(items)("Material de %s %s", (type, slug) => {
  it("tiene bienvenida, introducción y una presentación y una guía por módulo", async () => {
    const curriculum = await open(type, slug);
    expect(curriculum.welcome!.slides.length).toBeGreaterThanOrEqual(8);
    expect(curriculum.intro!.slides.length).toBeGreaterThanOrEqual(8);
    const modules = curriculum.stages.flatMap((s) => s.modules);
    // Sin módulos inventados ni módulos olvidados.
    expect(Object.keys(specOf(slug).modules).sort()).toEqual(
      modules.map((m) => key(slug, m.id)).sort(),
    );
    for (const mod of modules) {
      expect(mod.presentation!.slides.length, mod.title).toBeGreaterThanOrEqual(7);
      expect(mod.guide, mod.title).toBeTruthy();
      expect(mod.guide!.instructions?.length ?? 0, mod.title).toBeGreaterThan(200);
    }
  });

  it("cierra cada etapa con un parcial de diez preguntas con respuesta válida", async () => {
    const curriculum = await open(type, slug);
    const { exams } = specOf(slug);
    const closing = curriculum.stages.map((s) => key(slug, s.modules.at(-1)!.id));
    for (const id of closing) expect(Object.keys(exams), slug).toContain(id);
    const taken = curriculum.stages.flatMap((s) => s.modules).filter((m) => m.exam);
    expect(taken.map((m) => key(slug, m.id)).sort()).toEqual(Object.keys(exams).sort());
    for (const mod of taken) {
      const { questions } = mod.exam!;
      expect(questions, mod.title).toHaveLength(10);
      expect(new Set(questions.map((q) => q.prompt)).size).toBe(10);
      for (const q of questions)
        if (q.kind === "opcion-multiple") {
          expect(new Set(q.options).size, q.prompt).toBe(q.options.length);
          expect(q.options[q.correctIndex], q.prompt).toBeTruthy();
        }
    }
  });

  it("tiene preentregas en orden y un proyecto final completo", async () => {
    const curriculum = await open(type, slug);
    const { milestones, project } = specOf(slug);
    const order = curriculum.stages.flatMap((s) => s.modules.map((m) => key(slug, m.id)));
    const at = milestones.map((m) => order.indexOf(m.after));
    expect(at).not.toContain(-1);
    expect(at).toEqual([...at].sort((a, b) => a - b));
    const days = milestones.map((m) => m.days);
    expect(days).toEqual([...days].sort((a, b) => a - b));
    expect(curriculum.milestones).toHaveLength(milestones.length);
    for (const list of [project.requirements, project.deliverables, project.criteria])
      expect(list.length).toBeGreaterThanOrEqual(3);
  });
});

it("no repite textos entre carreras y cursos", () => {
  // Las dos carreras de desarrollo comparten cuatro módulos: son las mismas clases.
  const seen = new Map<string, string>();
  const repeated: string[] = [];
  const visit = (value: unknown, slug: string, shared: Set<string>) => {
    if (typeof value === "string") {
      if (value.length < 60 || shared.has(value)) return;
      const first = seen.get(value);
      if (first) repeated.push(`${first} / ${slug}: ${value}`);
      else seen.set(value, slug);
    } else if (value && typeof value === "object")
      for (const child of Object.values(value)) visit(child, slug, shared);
  };
  const texts = (value: unknown, into = new Set<string>()) => {
    if (typeof value === "string") into.add(value);
    else if (value && typeof value === "object")
      for (const child of Object.values(value)) texts(child, into);
    return into;
  };
  const fullStack = specOf("desarrollo-full-stack").modules;
  const both = texts([fullStack["m5"], fullStack["m6"], fullStack["m7"], fullStack["m8"]]);
  for (const [, slug] of items)
    visit(specOf(slug), slug, slug === "desarrollo-full-stack-ia" ? both : new Set());
  expect(repeated).toEqual([]);
});

it("usa fotos con autor, fuente y licencia", () => {
  for (const [key, photo] of Object.entries(photos))
    for (const value of Object.values(photo)) expect(value, key).toBeTruthy();
  for (const [, slug] of items) {
    const { welcome, intro, modules } = specOf(slug);
    for (const { photo } of [welcome, intro, ...Object.values(modules)])
      expect(photos[photo], `${slug}: ${photo}`).toBeTruthy();
  }
});
