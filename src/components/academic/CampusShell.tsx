import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { LogIn } from "lucide-react";
import { EmptyState } from "@/components/ds";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/admin";

/** Marco del aula: exige sesión y muestra estados de carga y error sin inventar datos. */
export function CampusShell({
  loading,
  signedIn,
  error,
  children,
}: {
  loading: boolean;
  signedIn: boolean;
  error?: unknown;
  children: ReactNode;
}) {
  return (
    <PublicLayout>
      <div className="container-site min-h-[60vh] py-10 sm:py-14">
        {loading ? (
          <p className="text-sm text-muted-foreground" role="status">
            Cargando tu aula…
          </p>
        ) : !signedIn ? (
          <EmptyState
            icon={LogIn}
            title="Ingresa para ver tu aula"
            text="El aula muestra solo las carreras y cursos en los que tu inscripción fue aprobada."
            action={
              <Button asChild className="min-h-11">
                <Link to="/auth">Ingresar</Link>
              </Button>
            }
          />
        ) : error ? (
          <p
            role="alert"
            className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive"
          >
            No pudimos leer tus datos:{" "}
            {errorMessage(error) || "error desconocido"}.
          </p>
        ) : (
          children
        )}
      </div>
    </PublicLayout>
  );
}
