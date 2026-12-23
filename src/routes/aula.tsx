import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal/PortalShell";
import { studentNav } from "@/components/portal/nav";
import { demoStudentId, getStudent } from "@/data/academic-demo";

export const Route = createFileRoute("/aula")({
  // Portal de demostración con datos ficticios: retirado. Se redirige al espacio real.
  beforeLoad: () => {
    throw redirect({ to: "/campus" });
  },
  head: () => ({ meta: [{ title: "Mi aula | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: StudentPortalLayout,
});

function StudentPortalLayout() {
  const student = getStudent(demoStudentId);
  return (
    <PortalShell
      space="Portal del estudiante"
      groups={studentNav}
      user={{ name: student?.name ?? "Estudiante", role: "Estudiante" }}
    >
      <Outlet />
    </PortalShell>
  );
}
