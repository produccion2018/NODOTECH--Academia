import { describe, expect, it } from "vitest";
import {
  columnIcons,
  comparisonInCircles,
  isStatement,
  slideLook,
  titleLines,
} from "@/lib/slide-theme";

const lines = (title: string, highlight: string) =>
  titleLines({ id: "x", title, highlight }, true).map((line) =>
    line.map(({ text, strong }) => (strong ? `[${text}]` : text)).join(""),
  );

describe("estilo de las diapositivas", () => {
  it("pone la palabra clave en su propio renglón", () => {
    expect(lines("Tus clases son grabadas", "grabadas")).toEqual(["Tus clases son", "[grabadas]"]);
    expect(lines("Guía de actividades: tu primera página", "Guía de actividades")).toEqual([
      "[Guía de actividades:]",
      "tu primera página",
    ]);
  });

  it("no deja un renglón con una sola palabra corta", () => {
    expect(lines("El certificado", "certificado")).toEqual(["El [certificado]"]);
  });

  it("conserva el título completo", () => {
    for (const title of ["¿Dudas sobre el inicio?", "HTML", "Variables y tipos de datos"])
      expect(
        titleLines({ id: "x", title }, true)
          .map((line) => line.map((part) => part.text).join(""))
          .join(" ")
          .replace(/\s+/g, " "),
      ).toBe(title);
  });

  it("enmarca una frase sola y no lo que trae código", () => {
    const slide = { id: "x", title: "Una idea", points: ["Texto"] };
    expect(isStatement(slide, slideLook(slide, 1))).toBe(true);
    const code = { ...slide, code: { language: "js", source: "1" } };
    expect(isStatement(code, slideLook(code, 1))).toBe(false);
  });

  it("marca sí y no con su signo, sin aprobar otra opción por descarte", () => {
    const columns = ["No", "Sí", "Quizás"].map((title) => ({ title, items: ["Algo"] }));
    expect(comparisonInCircles(columns)).toBe(true);
    const [no, yes, other] = columnIcons(columns).map(({ icon }) => icon);
    expect([no, yes]).toEqual(["no", "ok"]);
    expect(other).not.toBe("ok");
  });
});
