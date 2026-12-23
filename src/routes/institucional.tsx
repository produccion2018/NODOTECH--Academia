import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PortalShell } from "@/components/portal/PortalShell";
import { adminNav } from "@/components/portal/nav";

export const Route = createFileRoute("/institucional")({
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
