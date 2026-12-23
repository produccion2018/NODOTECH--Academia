import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useStaff } from "@/lib/staff";
import { SignOutButton } from "./SignOutButton";
import { cn } from "@/lib/utils";

const links = [
  { to: "/programas", label: "Carreras" },
  { to: "/cursos", label: "Cursos" },
  { to: "/inteligencia-artificial", label: "IA" },
  { to: "/blog", label: "Blog" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user: sessionUser } = useCurrentUser();
  // La sesión solo se conoce en el navegador: hasta montar se muestra lo mismo que en el servidor.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const user = mounted ? sessionUser : null;
  // Propietarios y docentes ven el acceso al panel; la base vuelve a validar al entrar.
  const { isStaff } = useStaff();
  const showPanel = Boolean(user) && isStaff;

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="dark sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="container-site flex h-20 items-center justify-between gap-5">
        <Link to="/" aria-label="NODOTECH, ir al inicio">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {links.map((link) => {
            const active = pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground",
                  active && "text-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-2 sm:flex">
          {user ? (
            <>
              <SignOutButton />
              {showPanel && (
                <Button asChild variant="outline" className="min-h-11">
                  <Link to="/admin">Panel</Link>
                </Button>
              )}
              <Button asChild className="min-h-11">
                <Link to="/campus">
                  Mi aula
                  <ArrowUpRight />
                </Link>
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" className="min-h-11 text-foreground">
                <Link to="/auth">Ingresar</Link>
              </Button>
              <Button asChild className="min-h-11">
                <Link to="/inscribirme">
                  Inscribirme
                  <ArrowUpRight />
                </Link>
              </Button>
            </>
          )}
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div id="menu-movil" className="border-t border-border bg-background lg:hidden">
          <nav className="container-site flex flex-col gap-1 py-4" aria-label="Navegación móvil">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex min-h-12 items-center rounded-lg px-3 text-base font-semibold text-foreground hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-2 border-t border-border pt-4 sm:hidden">
              <Button asChild className="min-h-12 w-full">
                <Link to={user ? "/campus" : "/inscribirme"}>{user ? "Mi aula" : "Inscribirme"}</Link>
              </Button>
              {showPanel && (
                <Button asChild variant="outline" className="min-h-12 w-full">
                  <Link to="/admin">Panel</Link>
                </Button>
              )}
              {user ? (
                <SignOutButton className="min-h-12 w-full border border-border" label="Cerrar sesión" />
              ) : (
                <Button asChild variant="outline" className="min-h-12 w-full">
                  <Link to="/auth">Ya tengo una cuenta</Link>
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
