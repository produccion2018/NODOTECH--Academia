import { describe, expect, it } from "vitest";
import type { ProgramCurriculum } from "@/data/curriculum-types";
import { complianceCsv, complianceOf, type MaterialSummaryRow } from "./compliance";

const slides = {
  title: "P",
  objectives: [],
  slides: [{ id: "s", title: "S" }],
  pdfDownloadEnabled: true,
};
const evaluation = {
  title: "E",
  attemptsAllowed: 3,
  passingGrade: 3,
  questions: [{ id: "q", prompt: "?", options: ["a", "b"], answer: 0 }],
} as unknown as NonNullable<ProgramCurriculum["stages"][number]["modules"][number]["exam"]>;
const activity = { title: "A", instructions: "Haz", kind: "ejercicio" as const };

function full(): ProgramCurriculum {
  return {
    programSlug: "x",
    proposedDuration: "1",
    status: "borrador",
    welcome: slides,
    intro: slides,
    finalProject: { title: "F", steps: [], brief: "B", criteria: ["c"] },
    milestones: [
      {
        id: "m1",
        moduleId: "mod",
        title: "P1",
        objective: "o",
        instructions: "i",
        deliverable: "d",
        criteria: ["c"],
        feedback: "f",
      },
    ],
    stages: [
      {
        id: "st",
        title: "E",
        modules: [
          {
            id: "mod",
            title: "Módulo",
            presentation: slides,
            guide: activity,
            exam: evaluation,
            units: [
              {
                id: "u",
                title: "U",
                classes: [
                  {
                    id: "c1",
                    title: "Clase 1",
                    topics: [],
                    status: "publicado",
                    presentation: slides,
                    activity,
                    evaluation,
                    video: {
                      url: "https://youtu.be/x",
                      provider: "youtube",
                      title: "v",
                      status: "publicado",
                    },
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  } as unknown as ProgramCurriculum;
}
const pdf = (class_id: string): MaterialSummaryRow => ({
  item_type: "course",
  item_slug: "x",
  scope: "clase",
  kind: "diapositivas",
  class_id,
  total: 1,
  published: 1,
  bytes: 1000,
});

describe("control de cumplimiento", () => {
  it("marca completa solo si no falta nada", () => {
    const r = complianceOf(full(), ["bienvenida", "introduccion", "mod", "c1"].map(pdf), true);
    expect(r.checks.filter((c) => c.done < c.total)).toEqual([]);
    expect(r.complete).toBe(true);
  });
  it("sin videos ni PDF cargados queda incompleta y dice qué falta", () => {
    const c = full();
    delete c.stages[0]!.modules[0]!.units[0]!.classes[0]!.video;
    const r = complianceOf(c, [], true);
    expect(r.complete).toBe(false);
    expect(r.checks.find((x) => x.key === "videos")!.missing).toEqual(["Clase 1"]);
    expect(r.checks.find((x) => x.key === "pdf")!.done).toBe(0);
  });
  it("un PDF sin publicar no cuenta y sin publicar en el aula no está completa", () => {
    const r = complianceOf(full(), [{ ...pdf("c1"), published: 0 }], false);
    expect(r.checks.find((x) => x.key === "pdf")!.done).toBe(0);
    expect(r.checks.find((x) => x.key === "aula")!.done).toBe(0);
  });
  it("sin preentregas ni parciales no se da por cumplido", () => {
    const c = full();
    c.milestones = [];
    delete c.stages[0]!.modules[0]!.exam;
    const r = complianceOf(c, [], true);
    expect(r.checks.find((x) => x.key === "preentregas")!.done).toBe(0);
    expect(r.checks.find((x) => x.key === "parciales")!.done).toBe(0);
  });
  it("arma el CSV con una fila por punto", () => {
    const csv = complianceCsv([
      { title: "X", type: "course", report: complianceOf(full(), [], true) },
    ]);
    expect(csv.split("\n").length).toBe(1 + complianceOf(full(), [], true).checks.length);
  });
});
