import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { EmptyState } from "@/components/ds";
import { usePreviewHost } from "@/lib/preview-host";
import { useStaff } from "@/lib/staff";
import { OwnerMfa } from "./OwnerMfa";
import { StaffLogin } from "./StaffLogin";
import { SignOutButton } from "@/components/layout/SignOutButton";
import { cn } from "@/lib/utils";

// teacher: secciones que también ve un docente (solo con los datos de su área).
const nav = [
  { to: "/admin", label: "Resumen", teacher: true },
  { to: "/admin/academico", label: "Gestión académica", teacher: true },
  { to: "/admin/material", label: "Material y videos", teacher: true },
  { to: "/admin/perfil", label: "Mi perfil docente", teacher: true },
  // Solo en la vista previa (la página no existe en producción).
  { to: "/revisar-material", label: "Revisar diapositivas", teacher: true },
  { to: "/admin/cumplimiento", label: "Control de cumplimiento", teacher: false },
  { to: "/admin/biblioteca", label: "Biblioteca", teacher: false },
  { to: "/admin/inscripciones", label: "Inscripciones", teacher: false },
  { to: "/admin/estudiantes", label: "Estudiantes y progreso", teacher: true },
  { to: "/admin/repasos", label: "Repasos", teacher: true },
  { to: "/admin/entregas", label: "Entregas de actividades", teacher: true },
  { to: "/admin/trabajos", label: "Trabajos finales", teacher: true },
  { to: "/admin/certificados", label: "Certificados", teacher: false },
  { to: "/admin/blog", label: "Blog", teacher: false },
  { to: "/admin/docentes", label: "Docentes", teacher: false },
  { to: "/admin/correos", label: "Correos", teacher: false },
  { to: "/admin/configuracion", label: "Configuración", teacher: false },
] as const;

/**
 * Panel de propietarios y docentes. Propietarios ven todo; un docente ve solo las secciones de su área.
 * Ocultar secciones no es la seguridad: la base valida cada lectura y escritura.
 */
export function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const { user, loading, isOwner, isStaff } = useStaff();
  const { pathname } = useLocation();
  const preview = usePreviewHost();
  const visibleNav = nav.filter(
    (item) => (isOwner || item.teacher) && (item.to !== "/revisar-material" || preview === true),
  );
  const current = nav.find((item) =>
    item.to === "/admin"
      ? pathname === "/admin" || pathname === "/admin/"
      : pathname.startsWith(item.to),
  );
  const ownerOnlyHere = !isOwner && current !== undefined && !current.teacher;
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
            <span className="label-mono hidden uppercase text-muted-foreground sm:inline">
              {isStaff && !isOwner ? "Panel docente" : "Panel de propietarios"}
            </span>
            {mounted && user && <SignOutButton />}
          </div>
        </div>
        <nav
          className="container-site flex gap-1 overflow-x-auto pb-2"
          aria-label="Secciones del panel"
        >
          {visibleNav.map((item) => {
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
        ) : !user || !isStaff ? (
          !user ? (
            <StaffLogin />
          ) : (
            <EmptyState
              icon={ShieldAlert}
              title="Acceso solo para propietarios y docentes"
              text="Tu cuenta no tiene rol de propietario ni de docente. Pide a un propietario que te asigne."
            />
          )
        ) : ownerOnlyHere ? (
          <EmptyState
            icon={ShieldAlert}
            title="Sección solo para propietarios"
            text="Como docente ves Resumen, Estudiantes, Repasos y Trabajos finales de tu área."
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
