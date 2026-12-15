import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal/PortalShell";
import { teacherNav } from "@/components/portal/nav";
import { demoTeacherId, getTeacher } from "@/data/academic-demo";

export const Route = createFileRoute("/docente")({
  head: () => ({
    meta: [{ title: "Portal docente | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: TeacherPortalLayout,
});

function TeacherPortalLayout() {
  const teacher = getTeacher(demoTeacherId);
  return (
    <PortalShell
      space="Portal docente"
      groups={teacherNav}
      user={{ name: teacher?.name ?? "Docente", role: teacher?.specialty ?? "Docente" }}
    >
      <Outlet />
    </PortalShell>
  );
}
