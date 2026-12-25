import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CurriculumOutline } from "@/components/academic/CurriculumOutline";
import { SlideDeck } from "@/components/academic/SlideDeck";
import { programs } from "@/data/catalog";
import { getProgramCurriculum, programCurricula } from "@/data/curricula";
import { countCurriculumModules } from "@/data/curriculum-types";
import { javascriptVariables } from "@/data/presentations/javascript-variables";

// Los temas de Full Stack que enviaron los propietarios el 22/12/2026. Se agregan clases, no se quitan.
const sentByOwners = [
  "APIs",
  "APIs REST",
  "Accesibilidad",
  "Algoritmos",
  "Arquitectura de componentes",
  "Arrays",
  "Autenticación",
  "Autorización",
  "Bootstrap",
  "Branches",
  "Bucles",
  "CORS",
  "CRUD",
  "CSS",
  "Cloudinary",
  "Commits",
  "Componentes",
  "Condicionales",
  "Configuración de dominios",
  "Constantes",
  "Consultas",
  "Consumo de APIs",
  "DOM",
  "Estructura de documentos",
  "Etiquetas semánticas",
  "Eventos",
  "Express",
  "Fetch",
  "Flexbox",
  "Formularios",
  "Funcionamiento de Internet",
  "Funciones",
  "GitHub Pages",
  "Grid",
  "HTML",
  "Hooks",
  "JSON",
  "JSX",
  "LocalStorage",
  "Manejo de errores",
  "Manipulación de elementos",
  "Merge",
  "Middleware",
  "Modelo relacional",
  "MySQL",
  "Navegadores y servidores",
  "Neon como alternativa PostgreSQL",
  "Node.js",
  "Objetos",
  "Operadores",
  "Props",
  "Protección de credenciales",
  "Publicación de proyectos",
  "Pull requests",
  "React Router",
  "Relaciones",
  "Render",
  "Repositorios",
  "Resend",
  "Resolución de problemas",
  "Responsive Design",
  "SQL",
  "Sass",
  "Seguridad de APIs",
  "Selectores",
  "State",
  "Tipos de datos",
  "Trabajo colaborativo",
  "Validaciones",
  "Validación de entradas",
  "Variables",
  "Variables de entorno",
  "Vercel",
];

describe("Temarios de carrera", () => {
  it("cada temario corresponde a una carrera del catálogo", () => {
    const slugs = programs.map((p) => p.slug);
    for (const c of programCurricula) expect(slugs).toContain(c.programSlug);
  });

  it("Full Stack conserva los 10 módulos y el proyecto integrador que enviaron los propietarios", () => {
    const fs = getProgramCurriculum("desarrollo-full-stack");
    expect(fs).toBeDefined();
    expect(countCurriculumModules(fs!)).toBe(10);
    const titles = fs!.stages.flatMap((s) =>
      s.modules.flatMap((m) => m.units.flatMap((u) => u.classes.map((c) => c.title))),
    );
    for (const topic of sentByOwners) expect(titles).toContain(topic);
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
    // El título va en dos colores: se compara el texto completo.
    const title = () => screen.getByRole("heading");
    expect(title()).toHaveTextContent("¿Qué es JavaScript?");
    fireEvent.click(screen.getByRole("button", { name: /Siguiente/ }));
    expect(title()).toHaveTextContent("¿Para qué sirve?");
    fireEvent.keyDown(screen.getByRole("region"), { key: "ArrowLeft" });
    expect(title()).toHaveTextContent("¿Qué es JavaScript?");
    expect(screen.getByRole("button", { name: /Anterior/ })).toBeDisabled();
  });

  it("no ofrece descargar el PDF si el propietario no lo habilitó", () => {
    const { rerender } = render(
      <SlideDeck presentation={{ ...javascriptVariables, pdfDownloadEnabled: false }} />,
    );
    expect(screen.queryByRole("button", { name: "Descargar PDF" })).not.toBeInTheDocument();
    rerender(<SlideDeck presentation={javascriptVariables} />);
    expect(screen.getByRole("button", { name: "Descargar PDF" })).toBeInTheDocument();
    rerender(<SlideDeck presentation={{ ...javascriptVariables, pdfUrl: "/propio.pdf" }} />);
    expect(screen.getByRole("link", { name: "Descargar PDF" })).toHaveAttribute(
      "href",
      "/propio.pdf",
    );
  });
});
