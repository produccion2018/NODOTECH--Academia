import type { ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeftRight, ExternalLink, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PersonAvatar } from "./PortalUi";

export type PortalNavItem = { to: string; label: string; icon: LucideIcon; exact?: boolean };
export type PortalNavGroup = { label: string; items: PortalNavItem[] };

const spaces = [
  { to: "/institucional", label: "Portal institucional", detail: "Dirección y administración" },
  { to: "/aula", label: "Portal del estudiante", detail: "Aula y seguimiento" },
  { to: "/docente", label: "Portal docente", detail: "Enseñanza y corrección" },
] as const;

function NavLinks({ groups }: { groups: PortalNavGroup[] }) {
  const { pathname } = useLocation();
  const { setOpenMobile } = useSidebar();
  return (
    <>
      {groups.map((group) => (
        <SidebarGroup key={group.label}>
          <SidebarGroupLabel className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted-foreground/80">
            {group.label}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {group.items.map((item) => {
                const active = item.exact
                  ? pathname === item.to || pathname === `${item.to}/`
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      className="h-9 font-medium data-[active=true]:bg-sidebar-accent data-[active=true]:font-semibold data-[active=true]:text-primary"
                    >
                      <Link to={item.to} onClick={() => setOpenMobile(false)}>
                        <item.icon className={active ? "text-teal" : "text-muted-foreground"} />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </>
  );
}

export function PortalShell({
  space,
  groups,
  user,
  toolbar,
  children,
}: {
  space: string;
  groups: PortalNavGroup[];
  user: { name: string; role: string };
  /** Controles opcionales en la barra superior, por ejemplo el selector de integrante. */
  toolbar?: ReactNode;
  children: ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar className="border-r-0">
        <div className="portal-sidebar-dark flex h-full min-h-0 flex-col bg-sidebar text-sidebar-foreground">
          <SidebarHeader className="border-b border-sidebar-border px-4 py-4">
            <Link to="/" aria-label="NODOTECH, ir al sitio público">
              <span style={{ "--primary": "var(--navy)" } as React.CSSProperties}>
                <Logo light />
              </span>
            </Link>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-teal">{space}</p>
          </SidebarHeader>
          <SidebarContent className="py-2">
            <NavLinks groups={groups} />
          </SidebarContent>
          <SidebarFooter className="border-t border-sidebar-border p-3">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition hover:bg-sidebar-accent">
                <PersonAvatar name={user.name} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-primary">
                    {user.name}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">{user.role}</span>
                </span>
                <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-64">
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Cambiar de espacio (demostración)
                </DropdownMenuLabel>
                {spaces.map((item) => (
                  <DropdownMenuItem key={item.to} asChild>
                    <Link to={item.to} className="flex flex-col items-start gap-0">
                      <span className="font-semibold text-primary">{item.label}</span>
                      <span className="text-xs text-muted-foreground">{item.detail}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/">
                    <ExternalLink className="h-4 w-4" />
                    Ir al sitio público
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </div>
      </Sidebar>
      <SidebarInset className="min-w-0 bg-background">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur-xl sm:px-6">
          <SidebarTrigger className="text-primary md:hidden" />
          <span className="text-sm font-semibold text-primary md:hidden">{space}</span>
          <div className="ml-auto flex items-center gap-3">{toolbar}</div>
          <span className="hidden rounded-full sm:inline border border-gold/40 bg-gold/10 px-3 py-1 text-[0.7rem] font-semibold text-graphite">
            Vista de demostración · datos ficticios
          </span>
        </header>
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
