import { describe, expect, it } from "vitest";
import { courses, programs } from "@/data/catalog";
import { loadClassContent, withClassContent } from "@/data/classes";
import { getProgramCurriculum } from "@/data/curricula";
import {
  completionRules,
  courseDetails,
  minutesPerClass,
  programDetails,
  programEstimatedHours,
} from "@/data/fichas";

describe("Fichas de carreras y cursos", () => {
  it("hay una ficha para cada carrera y cada curso publicado, y ninguna de más", () => {
    expect(Object.keys(programDetails).sort()).toEqual(programs.map((p) => p.slug).sort());
    expect(Object.keys(courseDetails).sort()).toEqual(courses.map((c) => c.slug).sort());
    expect(completionRules.length).toBeGreaterThan(0);
  });

  it("no hay textos repetidos entre fichas", () => {
    const texts = [
      ...Object.values(programDetails).flatMap((d) => [
        d.entryProfile,
        d.graduateProfile,
        d.finalProject,
        ...d.stageGoals,
        ...d.competencies,
        ...d.completion,
      ]),
      ...Object.values(courseDetails).flatMap((d) => [
        d.entryProfile,
        ...d.outcomes,
        ...d.approval,
      ]),
    ];
    expect(texts.filter((t, i) => texts.indexOf(t) !== i)).toEqual([]);
  });

  it.each(programs.map((p) => p.slug))(
    "%s: una meta por etapa y horas que salen de sus clases",
    async (slug) => {
      const curriculum = getProgramCurriculum(slug)!;
      expect(programDetails[slug]!.stageGoals).toHaveLength(curriculum.stages.length);
      expect(curriculum.finalProject.steps.length).toBeGreaterThan(5);
      await loadClassContent(slug);
      const minutes = curriculum.stages
        .flatMap((s) => s.modules.flatMap((m) => m.units.flatMap((u) => u.classes)))
        .map(withClassContent)
        .reduce((sum, c) => sum + minutesPerClass + c.activity!.durationMinutes!, 0);
      expect(programEstimatedHours[slug]).toBe(Math.round(minutes / 60));
    },
  );
});
