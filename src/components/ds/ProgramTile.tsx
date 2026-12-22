import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { TechTags } from "./TechTags";
import { factValue } from "./FactList";

export type ProgramTileData = {
  kind: "carrera" | "curso";
  slug: string;
  title: string;
  summary: string;
  category: string;
  duration?: string | null | undefined;
  tags: string[];
};

/** Tarjeta compacta del catálogo: tipo, nombre, bajada, herramientas y duración. */
export function ProgramTile({ item, index, className }: { item: ProgramTileData; index?: number; className?: string }) {
  const to = item.kind === "carrera" ? "/programas/$slug" : "/cursos/$slug";
  const duration = factValue(item.duration === "A definir" ? null : item.duration);
  return (
    <Link
      to={to}
      params={{ slug: item.slug }}
      className={cn(
        "group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="label-mono uppercase text-teal">
          {index !== undefined && <span className="mr-2 text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>}
          {item.kind === "carrera" ? "Carrera" : "Curso"}
        </span>
        <ArrowUpRight
          className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal"
          aria-hidden="true"
        />
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug text-foreground">{item.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{item.summary}</p>
      <div className="mt-auto pt-5">
        <TechTags items={item.tags} max={3} />
        <p className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
          <span>{item.category}</span>
          <span>{duration}</span>
        </p>
      </div>
    </Link>
  );
}
