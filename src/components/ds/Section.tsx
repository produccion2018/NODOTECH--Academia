import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "light" | "muted" | "dark";

const toneClass: Record<Tone, string> = {
  light: "bg-background",
  muted: "bg-mist",
  dark: "dark grid-lines",
};

/** Bloque de página con ritmo vertical común. `tone="dark"` activa el tema oscuro solo en esta sección. */
export function Section({
  id,
  tone = "light",
  className,
  children,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-28 py-16 sm:py-20 lg:py-24", toneClass[tone], className)}>
      <div className="container-site">{children}</div>
    </section>
  );
}

/** Encabezado de sección: rótulo, título y bajada opcional. */
export function SectionHeader({
  label,
  title,
  lead,
  align = "left",
  action,
}: {
  label?: string | undefined;
  title: string;
  lead?: string | undefined;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "items-center text-center sm:flex-col sm:items-center",
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {label && <p className="label-mono uppercase text-teal">{label}</p>}
        <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight text-foreground sm:text-4xl">{title}</h2>
        {lead && <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
