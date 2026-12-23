import { useState } from "react";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal/PortalShell";
import { teacherNav } from "@/components/portal/nav";
import { ActiveAdminContext } from "@/components/portal/teacher-context";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { admins, avatarsForAdmin, demoAdminId, getAdmin } from "@/data/academic-demo";

export const Route = createFileRoute("/docente")({
  // Portal de demostración con datos ficticios: retirado. Se redirige al espacio real.
  beforeLoad: () => {
    throw redirect({ to: "/admin" });
  },
  head: () => ({
    meta: [{ title: "Mi espacio académico | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: TeacherPortalLayout,
});

/**
 * Espacio de enseñanza de cada integrante del equipo: ve y califica solo los cursos de los
 * avatares que graba. En la demostración se puede cambiar de integrante desde la barra superior.
 */
function TeacherPortalLayout() {
  const [adminId, setAdminId] = useState(demoAdminId);
  const admin = getAdmin(adminId);
  const avatars = avatarsForAdmin(adminId)
    .map((teacher) => teacher.name)
    .join(" y ");
  return (
    <ActiveAdminContext.Provider value={{ adminId, setAdminId }}>
      <PortalShell
        space="Mi espacio académico"
        groups={teacherNav}
        user={{
          name: admin?.name ?? "Docente",
          role: avatars ? `Avatares: ${avatars}` : "Sin avatares",
        }}
        toolbar={
          <Select value={adminId} onValueChange={setAdminId}>
            <SelectTrigger className="h-8 w-44 text-xs" aria-label="Integrante del equipo">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {admins.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      >
        <Outlet key={adminId} />
      </PortalShell>
    </ActiveAdminContext.Provider>
  );
}
