import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ProgramTile, Section, SectionHeader } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { courses as allCourses, programs as allPrograms } from "@/data/catalog";
import { courseToTile, programToTile } from "@/lib/catalog-tiles";
import { themeOf, themes, type ThemeId } from "@/lib/catalog-themes";
import { useHiddenItems } from "@/lib/content-overrides";
import { cn } from "@/lib/utils";

type Kind = "todo" | "carrera" | "curso";
const INITIAL = 8;
const INITIAL_MOBILE = 4;

/** Catálogo de la portada: carreras y cursos juntos, con filtro por tipo y por área. */
export function CatalogExplorer() {
  const hidden = useHiddenItems();
  const [kind, setKind] = useState<Kind>("carrera");
  const [theme, setTheme] = useState<ThemeId | "todas">("todas");
  const [expanded, setExpanded] = useState(false);

  const items = [
    ...allPrograms.filter((p) => !hidden.has(`program:${p.slug}`)).map(programToTile),
    ...allCourses.filter((c) => !hidden.has(`course:${c.slug}`)).map(courseToTile),
  ];
  const inTheme = items.filter((item) => theme === "todas" || themeOf(item.category) === theme);
  const count = (value: Kind) =>
    inTheme.filter((item) => value === "todo" || item.kind === value).length;
  const shown = inTheme.filter((item) => kind === "todo" || item.kind === kind);

  const kinds: { value: Kind; label: string }[] = [
    { value: "carrera", label: "Carreras" },
    { value: "curso", label: "Cursos" },
    { value: "todo", label: "Todo" },
  ];

  return (
    <Section tone="dark" id="carreras">
      <SectionHeader
        label="Carreras y cursos"
        title="Elige una ruta. Construye tu futuro."
        lead="Filtra por lo que te interesa y mira el temario completo antes de inscribirte."
      />
      <div className="mt-8 flex flex-col gap-4">
        <div
          className="grid grid-cols-3 rounded-xl border border-border bg-card p-1 lg:w-96"
          role="group"
          aria-label="Filtrar por tipo"
        >
          {kinds.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={kind === value}
              onClick={() => {
                setKind(value);
                setExpanded(false);
              }}
              className={cn(
                "min-h-11 rounded-lg px-2 text-sm font-semibold transition-colors",
                kind === value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label} <span className="font-mono text-xs">{count(value)}</span>
            </button>
          ))}
        </div>
        <div
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:px-0"
          role="group"
          aria-label="Filtrar por área"
        >
          {[{ id: "todas" as const, label: "Todas las áreas" }, ...themes].map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={theme === id}
              onClick={() => {
                setTheme(id);
                setExpanded(false);
              }}
              className={cn(
                "min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors",
                theme === id
                  ? "border-teal bg-teal/15 text-foreground"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {shown.length} resultados
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((item, index) => (
          <div
            key={`${item.kind}-${item.slug}`}
            className={cn(
              !expanded && index >= INITIAL && "hidden",
              !expanded && index >= INITIAL_MOBILE && index < INITIAL && "hidden sm:block",
            )}
          >
            <ProgramTile item={item} index={index} />
          </div>
        ))}
      </div>
      {shown.length === 0 && (
        <p className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
          Todavía no hay opciones publicadas con ese filtro.
        </p>
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        {!expanded && shown.length > INITIAL_MOBILE && (
          <Button
            type="button"
            variant="outline"
            size="cta"
            onClick={() => setExpanded(true)}
            className={cn(shown.length <= INITIAL && "sm:hidden")}
          >
            Mostrar {shown.length} opciones
          </Button>
        )}
        <Button asChild variant="ghost" size="cta" className="text-foreground">
          <Link to={kind === "curso" ? "/cursos" : "/programas"}>
            {kind === "curso" ? "Ir a la página de cursos" : "Ir a la página de carreras"}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
