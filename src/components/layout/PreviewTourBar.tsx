import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { usePreviewHost } from "@/lib/preview-host";

/** Acceso al recorrido de muestra. Solo aparece en la vista previa de Vercel, nunca en producción. */
export function PreviewTourBar() {
  const preview = usePreviewHost();
  if (!preview) return null;
  return (
    <div className="bg-gold text-navy">
      <Link
        to="/recorrido"
        className="container-site flex min-h-11 items-center justify-center gap-2 py-2 text-center text-sm font-bold"
      >
        Vista previa: ver el aula, una clase completa y el panel sin iniciar sesión{" "}
        <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>
    </div>
  );
}
