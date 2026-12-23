import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import { initials } from "@/data/academic-demo";

/** Encabezado de cada pantalla de los portales. */
export function PortalHeader({
  eyebrow,
  title,
  description,
  actions,
  back,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  back?: { to: string; label: string; params?: Record<string, string> };
}) {
  return (
    <div className="mb-8">
      {back && (
        <Link
          to={back.to}
          params={back.params ?? {}}
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-teal"
        >
          <ArrowLeft className="h-4 w-4" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1
            className={cn(
              "text-balance text-2xl font-extrabold leading-tight text-primary sm:text-3xl",
              eyebrow && "mt-3",
            )}
          >
            {title}
          </h1>
          {description && (
            <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}

/** Franja compacta de indicadores. Un único contenedor dividido, no tarjetas separadas. */
export function StatStrip({
  items,
}: {
  items: Array<{ label: string; value: ReactNode; hint?: string }>;
}) {
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border bg-card sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
      {items.map((item) => (
        <div key={item.label} className="border-b border-r px-5 py-4 last:border-r-0 sm:border-b-0">
          <dt className="text-xs font-medium text-muted-foreground">{item.label}</dt>
          <dd className="mt-1 font-heading text-2xl font-extrabold text-primary">{item.value}</dd>
          {item.hint && <p className="mt-0.5 text-xs text-muted-foreground">{item.hint}</p>}
        </div>
      ))}
    </dl>
  );
}

/** Panel de contenido con título y acción opcional. */
export function Panel({
  title,
  description,
  action,
  children,
  className,
  flush = false,
}: {
  title?: string;
  description?: string;
  action?: { to: string; label: string; params?: Record<string, string> } | ReactNode;
  children: ReactNode;
  className?: string;
  flush?: boolean;
}) {
  const isLinkAction =
    typeof action === "object" &&
    action !== null &&
    "to" in (action as object) &&
    "label" in (action as object);
  const linkAction = isLinkAction
    ? (action as { to: string; label: string; params?: Record<string, string> })
    : undefined;
  return (
    <section className={cn("rounded-2xl border bg-card", className)}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-4 border-b px-5 py-4">
          <div>
            {title && <h2 className="text-base font-bold text-primary">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
          </div>
          {linkAction ? (
            <Link
              to={linkAction.to}
              params={linkAction.params ?? {}}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-teal hover:gap-2.5"
            >
              {linkAction.label}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          ) : (
            (action as ReactNode)
          )}
        </div>
      )}
      <div className={flush ? "" : "p-5"}>{children}</div>
    </section>
  );
}

const toneByStatus: Record<string, string> = {
  activo: "bg-success/10 text-success",
  aprobada: "bg-success/10 text-success",
  aceptada: "bg-success/10 text-success",
  completa: "bg-success/10 text-success",
  finalizado: "bg-success/10 text-success",
  emitido: "bg-success/10 text-success",
  revisada: "bg-success/10 text-success",
  aprobado: "bg-success/10 text-success",
  publicado: "bg-success/10 text-success",
  publicada: "bg-success/10 text-success",
  presente: "bg-success/10 text-success",
  "fuera de horario": "bg-gold/15 text-graphite",
  ausente: "bg-destructive/10 text-destructive",
  "en curso": "bg-teal/10 text-teal",
  entregada: "bg-teal/10 text-teal",
  enviada: "bg-teal/10 text-teal",
  nueva: "bg-teal/10 text-teal",
  programada: "bg-teal/10 text-teal",
  borrador: "bg-gold/15 text-graphite",
  "en revisión": "bg-gold/15 text-graphite",
  pendiente: "bg-gold/15 text-graphite",
  "pendiente de activación": "bg-gold/15 text-graphite",
  "por iniciar": "bg-mist text-muted-foreground",
  "en preparación": "bg-gold/15 text-graphite",
  "requiere documentación": "bg-gold/15 text-graphite",
  "requiere cambios": "bg-destructive/10 text-destructive",
  rechazada: "bg-destructive/10 text-destructive",
  vencida: "bg-destructive/10 text-destructive",
  "no aprobado": "bg-destructive/10 text-destructive",
  inactivo: "bg-mist text-muted-foreground",
  "sin asignación": "bg-mist text-muted-foreground",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold",
        toneByStatus[status] ?? "bg-mist text-muted-foreground",
        className,
      )}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

/** Barra de progreso fina con porcentaje. */
export function ProgressLine({
  value,
  className,
  showLabel = true,
}: {
  value: number;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-teal transition-all"
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
      {showLabel && (
        <span className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-primary">
          {value}%
        </span>
      )}
    </div>
  );
}

export function PersonAvatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl bg-mist font-heading font-extrabold text-teal",
        size === "sm" && "h-8 w-8 text-xs",
        size === "md" && "h-10 w-10 text-sm",
        size === "lg" && "h-14 w-14 rounded-2xl text-lg",
      )}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

export function EmptyState({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <Inbox className="h-8 w-8 text-muted-foreground/60" />
      <p className="mt-3 font-semibold text-primary">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

/** Lista de pares etiqueta/valor para fichas y perfiles. */
export function DetailList({
  items,
  columns = 2,
}: {
  items: Array<{ label: string; value: ReactNode }>;
  columns?: 1 | 2 | 3;
}) {
  return (
    <dl
      className={cn(
        "grid gap-x-6 gap-y-4",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-3",
      )}
    >
      {items.map((item) => (
        <div key={item.label}>
          <dt className="text-xs font-medium text-muted-foreground">{item.label}</dt>
          <dd className="mt-1 text-sm font-medium text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Filtros segmentados en forma de píldoras, como en el catálogo público. */
export function FilterPills<T extends string>({
  options,
  value,
  onChange,
}: {
  options: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
            value === option.value
              ? "bg-primary text-primary-foreground"
              : "bg-mist text-muted-foreground hover:text-primary",
          )}
        >
          {option.label}
          {typeof option.count === "number" && (
            <span
              className={cn(
                "ml-1.5 tabular-nums",
                value === option.value ? "text-primary-foreground/70" : "text-muted-foreground/70",
              )}
            >
              {option.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
