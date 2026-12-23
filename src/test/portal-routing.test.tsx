import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { adminNav, studentNav, teacherNav } from "@/components/portal/nav";
import { routeTree } from "@/routeTree.gen";

// Cada enlace de la navegación de los portales y de las páginas públicas nuevas debe
// tener una ruta propia, sin caer en la página 404.
const extraPaths = [
  "/auth",
  "/inscribirme",
  "/verificar",
  "/recuperar",
  "/aula/cursos/html-css-bootstrap",
  "/aula/cursos/html-css-bootstrap/clases/clase-1-1",
  "/docente/cursos/html-css-bootstrap",
  "/docente/entregas/sub-1",
  "/institucional/inscripciones/SOL-1042",
  "/institucional/estudiantes/est-001",
  "/institucional/docentes/mauro",
  "/institucional/academico/html-css-bootstrap",
  "/sistema-visual",
];

describe("Portal routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  const navPaths = [...studentNav, ...teacherNav, ...adminNav].flatMap((group) =>
    group.items.map((item) => item.to),
  );

  it.each([...navPaths, ...extraPaths])("matches a page for %s", (path) => {
    const match = router.matchRoutes(path).at(-1);
    expect(match?.routeId).not.toBe(rootRouteId);
    expect(match?.routeId?.length).toBeGreaterThan(1);
  });
});
