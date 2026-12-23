import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type Fact = { label: string; value?: string | number | null | undefined; icon?: LucideIcon };

/** Un dato sin cargar nunca se inventa: se muestra "A definir". */
export const PENDING = "A definir";

export function factValue(value: Fact["value"]) {
  if (value === null || value === undefined || value === "" || value === 0) return PENDING;
  return String(value);
}

/** Lista de datos de una ficha (duración, dedicación, nivel, modalidad...). */
export function FactList({ facts, className }: { facts: Fact[]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4", className)}>
      {facts.map(({ label, value, icon: Icon }) => {
        const shown = factValue(value);
        return (
          <div key={label} className="bg-card p-4">
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              {Icon && <Icon className="h-3.5 w-3.5 text-teal" aria-hidden="true" />}
              {label}
            </dt>
            <dd className={cn("mt-1.5 text-sm font-semibold", shown === PENDING ? "text-muted-foreground" : "text-foreground")}>
              {shown}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
