import { useState } from "react";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ClassEditor } from "@/components/admin/ClassEditor";
import type { CurriculumClass } from "@/data/curriculum-types";

function Harness({ onValue }: { onValue: (c: CurriculumClass) => void }) {
  const [value, setValue] = useState<CurriculumClass>({ id: "c1", title: "Variables", topics: [], status: "borrador" });
  return (
    <ClassEditor
      value={value}
      storagePrefix="program/test"
      onChange={(next) => {
        setValue(next);
        onValue(next);
      }}
    />
  );
}

describe("Editor de clases del panel", () => {
  it("agrega diapositivas con código y muestra la vista previa", () => {
    let last: CurriculumClass | undefined;
    render(<Harness onValue={(c) => (last = c)} />);
    fireEvent.click(screen.getByRole("tab", { name: "Presentación" }));
    fireEvent.click(screen.getByRole("button", { name: /Agregar diapositiva/ }));
    fireEvent.change(screen.getByLabelText("Código (opcional)"), { target: { value: "let edad = 20;" } });
    expect(last?.presentation?.slides[0]?.code?.source).toBe("let edad = 20;");
    expect(last?.presentation?.pdfDownloadEnabled).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Vista previa" }));
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Nueva diapositiva");
  });

  it("guarda video por URL y preguntas de evaluación", () => {
    let last: CurriculumClass | undefined;
    render(<Harness onValue={(c) => (last = c)} />);
    fireEvent.click(screen.getByRole("tab", { name: "Video" }));
    fireEvent.change(screen.getByLabelText("URL del video"), { target: { value: "https://vimeo.com/123456" } });
    expect(last?.video?.provider).toBe("vimeo");
    fireEvent.click(screen.getByRole("tab", { name: "Evaluación" }));
    fireEvent.click(screen.getByRole("button", { name: /Verdadero o falso/ }));
    fireEvent.click(screen.getByRole("button", { name: /Opción múltiple/ }));
    expect(last?.evaluation?.questions.map((q) => q.kind)).toEqual(["verdadero-falso", "opcion-multiple"]);
    expect(last?.evaluation?.passingGrade).toBe(3);
  });
});

describe("Carreras y cursos creados en el panel", () => {
  it("solo lista los publicados que no están en el catálogo", async () => {
    const { panelOnlyItems } = await import("@/lib/content-overrides");
    const items = panelOnlyItems([
      { item_type: "program", item_slug: "nueva-carrera", published: true, data: { title: "Nueva" }, updated_at: "" },
      { item_type: "program", item_slug: "borrador", published: false, data: {}, updated_at: "" },
      { item_type: "program", item_slug: "desarrollo-full-stack", published: true, data: {}, updated_at: "" },
    ]);
    expect(items.map((i) => i.slug)).toEqual(["nueva-carrera"]);
  });
});

describe("Recorrido de muestra", () => {
  it("solo se habilita en vistas previas de rama y en el equipo local", async () => {
    const { isPreviewHost } = await import("@/lib/preview-host");
    expect(isPreviewHost("nodotech-academia-git-fase-0-pr-c1cc7c-produccion2018s-projects.vercel.app")).toBe(true);
    expect(isPreviewHost("localhost")).toBe(true);
    expect(isPreviewHost("nodotech-academia.vercel.app")).toBe(false);
    expect(isPreviewHost("nodotech.edu.co")).toBe(false);
    expect(isPreviewHost("nodotech.lovable.app")).toBe(false);
  });
});
