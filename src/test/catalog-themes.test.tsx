import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PathFinder } from "@/components/home/PathFinder";
import { courses, programs } from "@/data/catalog";
import { suggest, themeOf, themes } from "@/lib/catalog-themes";

vi.mock("@/lib/content-overrides", () => ({ useHiddenItems: () => new Set<string>() }));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, params }: { children: React.ReactNode; params?: { slug: string } }) => (
    <a href={`/${params?.slug ?? ""}`}>{children}</a>
  ),
}));

describe("Áreas del catálogo", () => {
  it("cada carrera y curso publicado tiene un área", () => {
    for (const p of programs) expect(themeOf(p.area), p.slug).toBeDefined();
    for (const c of courses) expect(themeOf(c.category), c.slug).toBeDefined();
  });

  it("siempre sugiere algo del área elegida y del tipo pedido", () => {
    for (const { id } of themes)
      for (const goal of ["carrera", "curso", "no-se"] as const)
        for (const experience of ["nada", "algo"] as const) {
          const result = suggest({ goal, theme: id, experience }, { programs, courses });
          expect(result.length).toBeGreaterThan(0);
          for (const item of result) {
            expect(themeOf(item.category)).toBe(id);
            if (goal !== "no-se") expect(item.kind).toBe(goal);
          }
        }
  });

  it("no sugiere lo que los propietarios ocultaron", () => {
    expect(
      suggest({ goal: "no-se", theme: "ia", experience: "nada" }, { programs: [], courses: [] }),
    ).toEqual([]);
  });
});

describe("Test «¿No sabes cuál elegir?»", () => {
  it("lleva de las tres preguntas a una sugerencia y permite volver a empezar", () => {
    render(<PathFinder />);
    fireEvent.click(screen.getByRole("button", { name: /Sumar una habilidad/ }));
    fireEvent.click(screen.getByRole("button", { name: "Programación" }));
    fireEvent.click(screen.getByRole("button", { name: /conozco lo básico/ }));
    expect(screen.getByText("React: fundamentos")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Volver a empezar/ }));
    expect(screen.getByText("¿Qué quieres lograr?")).toBeInTheDocument();
  });
});
