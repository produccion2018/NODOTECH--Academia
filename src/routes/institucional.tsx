import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal/PortalShell";
import { adminNav } from "@/components/portal/nav";

export const Route = createFileRoute("/institucional")({
  // Portal de demostración con datos ficticios: retirado. Se redirige al espacio real.
  beforeLoad: () => {
    throw redirect({ to: "/admin" });
  },
  head: () => ({
    meta: [{ title: "Portal institucional | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: InstitutionalPortalLayout,
});

function InstitutionalPortalLayout() {
  return (
    <PortalShell
      space="Portal institucional"
      groups={adminNav}
      user={{ name: "Coordinación académica", role: "Administración NODOTECH" }}
    >
      <Outlet />
    </PortalShell>
  );
}
