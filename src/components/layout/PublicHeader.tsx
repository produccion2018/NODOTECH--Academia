import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/use-current-user";
import { cn } from "@/lib/utils";

const links = [
  { to: "/programas", label: "Programas" },
  { to: "/cursos", label: "Cursos" },
  { to: "/inteligencia-artificial", label: "IA" },
  { to: "/blog", label: "Blog" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user } = useCurrentUser();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-xl">
      <div className="container-site flex h-20 items-center justify-between gap-5">
        <Link to="/" aria-label="NODOTECH, ir al inicio" onClick={() => setOpen(false)}><Logo /></Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
          {links.map((link) => (
            <Link key={link.to} to={link.to} className={cn("text-sm font-semibold text-muted-foreground transition hover:text-teal", pathname.startsWith(link.to) && "text-teal")}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          {user ? (
            <Button asChild className="bg-primary text-primary-foreground"><Link to="/aula">Mi aula<ArrowUpRight className="h-4 w-4" /></Link></Button>
          ) : (
            <>
              <Link to="/auth" className="text-sm font-bold text-primary hover:text-teal">Ingresar</Link>
              <Button asChild className="bg-primary text-primary-foreground"><Link to="/inscribirme">Inscribirme<ArrowUpRight className="h-4 w-4" /></Link></Button>
            </>
          )}
        </div>
        <button className="rounded-lg border p-2 text-primary sm:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t bg-background px-5 py-5 sm:hidden">
          <nav className="container-site flex flex-col gap-1 px-0" aria-label="Navegación móvil">
            {links.map((link) => <Link key={link.to} to={link.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-primary hover:bg-mist">{link.label}</Link>)}
            <div className="mt-3 border-t pt-4">
              <Button asChild className="w-full bg-primary text-primary-foreground"><Link to={user ? "/aula" : "/inscribirme"} onClick={() => setOpen(false)}>{user ? "Mi aula" : "Inscribirme"}</Link></Button>
              {!user && <Button asChild variant="ghost" className="mt-2 w-full"><Link to="/auth" onClick={() => setOpen(false)}>Ya tengo una cuenta</Link></Button>}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
