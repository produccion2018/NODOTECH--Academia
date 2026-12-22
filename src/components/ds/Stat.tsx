import { cn } from "@/lib/utils";

/**
 * Indicador del panel. Si el dato todavía no viene de la base, `value` es null y se muestra
 * "Sin datos": nunca un número inventado.
 */
export function Stat({ label, value, hint, className }: { label: string; value: number | null; hint?: string; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-4", className)}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("mt-2 font-heading text-2xl font-extrabold", value === null ? "text-muted-foreground" : "text-foreground")}>
        {value === null ? "Sin datos" : value.toLocaleString("es-CO")}
      </p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
