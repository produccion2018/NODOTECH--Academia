import { describe, expect, it } from "vitest";
import { courses, programs } from "@/data/catalog";
import { loadClassContent, withClassContent } from "@/data/classes";
import { getProgramCurriculum } from "@/data/curricula";
import { cachedMaterial, loadMaterial } from "@/data/material";
import { getLearningPath } from "@/lib/learning-path";
import {
  completionRules,
  courseDetails,
  minutesPerClass,
  programDetails,
  programEstimatedHours,
} from "@/data/fichas";

/** Clases con su actividad, más la guía de cada módulo, en horas. */
async function studyHours(slug: string, classes: { activity?: { durationMinutes?: number } }[]) {
  await loadMaterial(slug);
  const guides = Object.values(cachedMaterial(slug)!.modules).map((m) => m.guide.minutes);
  const lessons = classes.map((c) => minutesPerClass + c.activity!.durationMinutes!);
  return Math.round([...lessons, ...guides].reduce((sum, n) => sum + n, 0) / 60);
}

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
      const classes = curriculum.stages
        .flatMap((st) => st.modules.flatMap((m) => m.units.flatMap((u) => u.classes)))
        .map(withClassContent);
      expect(programEstimatedHours[slug]).toBe(await studyHours(slug, classes));
      // Entre una y dos clases y media por semana: la duración publicada se puede cumplir.
      const weeks = (parseInt(programs.find((p) => p.slug === slug)!.duration, 10) * 52) / 12;
      expect(classes.length / weeks).toBeGreaterThan(0.85);
      expect(classes.length / weeks).toBeLessThan(2.5);
      expect(curriculum.proposedDuration).toBe(programs.find((p) => p.slug === slug)!.duration);
    },
  );

  it.each(courses.map((c) => [c.slug, c] as const))(
    "%s: las horas y las semanas del curso corresponden a sus clases",
    async (slug, course) => {
      await loadClassContent(slug);
      const { classes } = getLearningPath("course", slug)!;
      expect(course.hours).toBe(await studyHours(slug, classes));
      const weeks = parseInt(course.duration, 10);
      expect(classes.length / weeks).toBeGreaterThanOrEqual(1);
      expect(classes.length / weeks).toBeLessThanOrEqual(2);
    },
  );
});
