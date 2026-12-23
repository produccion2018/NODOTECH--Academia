import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CurriculumOutline } from "@/components/academic/CurriculumOutline";
import { SlideDeck } from "@/components/academic/SlideDeck";
import { programs } from "@/data/catalog";
import { getProgramCurriculum, programCurricula } from "@/data/curricula";
import { countCurriculumClasses, countCurriculumModules } from "@/data/curriculum-types";
import { javascriptVariables } from "@/data/presentations/javascript-variables";

describe("Temarios de carrera", () => {
  it("cada temario corresponde a una carrera del catálogo", () => {
    const slugs = programs.map((p) => p.slug);
    for (const c of programCurricula) expect(slugs).toContain(c.programSlug);
  });

  it("Full Stack conserva los 10 módulos y el proyecto integrador que enviaron los propietarios", () => {
    const fs = getProgramCurriculum("desarrollo-full-stack");
    expect(fs).toBeDefined();
    expect(countCurriculumModules(fs!)).toBe(10);
    expect(countCurriculumClasses(fs!)).toBe(77);
    expect(fs!.stages).toHaveLength(3);
    expect(fs!.finalProject.steps).toContain("Despliegue");
  });

  it("las 8 carreras publicadas tienen temario", () => {
    expect(programs).toHaveLength(8);
    for (const p of programs) expect(getProgramCurriculum(p.slug), p.slug).toBeDefined();
  });

  it("se publican 13 cursos y el resto queda guardado", async () => {
    const { courses, allCourses } = await import("@/data/catalog");
    expect(courses).toHaveLength(13);
    expect(allCourses.length).toBeGreaterThan(13);
  });

  it("los identificadores de clase no se repiten", () => {
    for (const c of programCurricula) {
      const ids = c.stages.flatMap((s) =>
        s.modules.flatMap((m) => m.units.flatMap((u) => u.classes.map((k) => k.id))),
      );
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("un módulo sin clases dice que está en preparación, no inventa contenido", () => {
    const base = getProgramCurriculum("diseno-ux-ui")!;
    const vacio = structuredClone(base);
    for (const stage of vacio.stages) for (const mod of stage.modules) mod.units = [];
    render(<CurriculumOutline curriculum={vacio} />);
    expect(screen.getAllByText(/está definiendo las unidades y clases/).length).toBeGreaterThan(0);
  });
});

describe("Visor de presentaciones", () => {
  it("avanza y retrocede entre diapositivas", () => {
    render(<SlideDeck presentation={javascriptVariables} />);
    expect(screen.getByRole("heading", { name: "¿Qué es JavaScript?" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Siguiente/ }));
    expect(screen.getByRole("heading", { name: "¿Para qué sirve?" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("region"), { key: "ArrowLeft" });
    expect(screen.getByRole("heading", { name: "¿Qué es JavaScript?" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Anterior/ })).toBeDisabled();
  });

  it("no ofrece descargar el PDF si el propietario no lo habilitó", () => {
    render(<SlideDeck presentation={javascriptVariables} />);
    expect(screen.queryByRole("link", { name: "Descargar PDF" })).not.toBeInTheDocument();
  });
});
