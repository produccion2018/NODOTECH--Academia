import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { EmptyState } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { useIsAdmin } from "@/lib/admin";
import { OwnerMfa } from "./OwnerMfa";
import { SignOutButton } from "@/components/layout/SignOutButton";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/admin", label: "Resumen" },
  { to: "/admin/academico", label: "Gestión académica" },
  { to: "/admin/inscripciones", label: "Inscripciones" },
  { to: "/admin/estudiantes", label: "Estudiantes y progreso" },
  { to: "/admin/repasos", label: "Repasos" },
  { to: "/admin/trabajos", label: "Trabajos finales" },
  { to: "/admin/certificados", label: "Certificados" },
  { to: "/admin/correos", label: "Correos" },
  { to: "/admin/configuracion", label: "Configuración" },
] as const;

/** Panel de propietarios. La ruta solo se muestra a quien tiene rol admin; la base valida cada escritura con RLS. */
export function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const { user, loading, isAdmin } = useIsAdmin();
  const { pathname } = useLocation();
  // La sesión solo se conoce en el navegador: el botón de salir aparece después de montar.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div className="min-h-screen bg-mist">
      <header className="dark border-b border-border bg-background">
        <div className="container-site flex h-16 items-center justify-between gap-4">
          <Link to="/" aria-label="NODOTECH, ir al sitio">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <span className="label-mono hidden uppercase text-muted-foreground sm:inline">Panel de propietarios</span>
            {mounted && user && <SignOutButton />}
          </div>
        </div>
        <nav
          className="container-site flex gap-1 overflow-x-auto pb-2"
          aria-label="Secciones del panel"
        >
          {nav.map((item) => {
            const active =
              item.to === "/admin"
                ? pathname === "/admin" || pathname === "/admin/"
                : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 shrink-0 items-center rounded-lg px-3 text-sm font-semibold",
                  active
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="container-site py-8">
        {loading ? (
          <p role="status" className="text-sm text-muted-foreground">
            Comprobando permisos…
          </p>
        ) : !user || !isAdmin ? (
          <EmptyState
            icon={ShieldAlert}
            title="Acceso solo para propietarios"
            text={
              user
                ? "Tu cuenta no tiene rol de propietario."
                : "Ingresa con una cuenta de propietario para administrar NODOTECH."
            }
            action={
              !user ? (
                <Button asChild className="min-h-11">
                  <Link to="/auth">Ingresar</Link>
                </Button>
              ) : undefined
            }
          />
        ) : (
          <OwnerMfa>
            <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">{title}</h1>
            <div className="mt-6">{children}</div>
          </OwnerMfa>
        )}
      </main>
    </div>
  );
}
