import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FactList, PENDING, ResponsiveTable, Stat, TechTags, factValue } from "@/components/ds";

describe("Sistema visual", () => {
  it("nunca inventa un dato faltante", () => {
    expect(factValue(null)).toBe(PENDING);
    expect(factValue(undefined)).toBe(PENDING);
    expect(factValue(0)).toBe(PENDING);
    expect(factValue("18 meses")).toBe("18 meses");
  });

  it("muestra «A definir» en la ficha cuando falta un dato", () => {
    render(<FactList facts={[{ label: "Horas por semana", value: null }]} />);
    expect(screen.getByText(PENDING)).toBeInTheDocument();
  });

  it("muestra «Sin datos» en un indicador sin dato real", () => {
    render(<Stat label="Estudiantes" value={null} />);
    expect(screen.getByText("Sin datos")).toBeInTheDocument();
  });

  it("resume las etiquetas que no entran", () => {
    render(<TechTags items={["HTML", "CSS", "Git", "React", "Node"]} max={3} />);
    expect(screen.getByText("+2")).toBeInTheDocument();
  });

  it("muestra un estado vacío cuando la tabla no tiene filas", () => {
    render(<ResponsiveTable caption="Entregas" rows={[]} columns={[{ key: "a", header: "A", cell: () => null }]} rowKey={() => "x"} />);
    expect(screen.getByText("No hay registros todavía.")).toBeInTheDocument();
  });
});
