import { cn } from "@/lib/utils";

const styles = {
  borrador: "border-border bg-muted text-muted-foreground",
  programado: "border-gold/40 bg-gold/10 text-foreground",
  publicado: "border-success/40 bg-success/10 text-success",
  archivado: "border-border bg-transparent text-muted-foreground line-through decoration-1",
  pendiente: "border-gold/40 bg-gold/10 text-foreground",
  aprobado: "border-success/40 bg-success/10 text-success",
  rechazado: "border-destructive/40 bg-destructive/10 text-destructive",
  "en revisión": "border-teal/40 bg-teal/10 text-foreground",
} as const;

export type Status = keyof typeof styles;

/** Estado de un contenido o una solicitud. El texto siempre acompaña al color. */
export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold", styles[status], className)}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
