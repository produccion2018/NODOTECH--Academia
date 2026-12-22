import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CurriculumOutline } from "@/components/academic/CurriculumOutline";
import { FactList, ProgramTile, Section, SectionHeader } from "@/components/ds";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { countCurriculumClasses, countCurriculumModules } from "@/data/curriculum-types";
import { useContentOverrides } from "@/lib/admin";
import { findOverride, panelOnlyItems } from "@/lib/content-overrides";

/** Ficha pública de una carrera o curso creado desde el panel (sus datos viven en la base, no en el catálogo). */
export function PanelItemPage({ type, slug }: { type: "program" | "course"; slug: string }) {
  const overrides = useContentOverrides();
  const row = findOverride(overrides.data, type, slug);
  const back =
    type === "program"
      ? { to: "/programas" as const, label: "Todas las carreras" }
      : { to: "/cursos" as const, label: "Todos los cursos" };

  if (overrides.isLoading)
    return (
      <PublicLayout>
        <p role="status" className="container-site py-24 text-center text-muted-foreground">
          Cargando…
        </p>
      </PublicLayout>
    );

  if (!row || row.published !== true)
    return (
      <PublicLayout>
        <div className="container-site py-24 text-center">
          <h1 className="text-2xl font-extrabold text-foreground">No encontramos esta página</h1>
          <Button asChild variant="outline" className="mt-6 min-h-11">
            <Link to={back.to}>{back.label}</Link>
          </Button>
        </div>
      </PublicLayout>
    );

  const curriculum = row.data.curriculum;
  return (
    <PublicLayout>
      <section className="dark grid-lines bg-background py-16 text-foreground sm:py-20">
        <div className="container-site">
          <Link
            to={back.to}
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-teal"
          >
            <ArrowLeft className="h-4 w-4" /> {back.label}
          </Link>
          <p className="label-mono mt-6 uppercase text-teal">
            {type === "program" ? "Carrera" : "Curso"}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold sm:text-5xl">
            {row.data.title ?? slug}
          </h1>
          {row.data.summary && (
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              {row.data.summary}
            </p>
          )}
          <FactList
            className="mt-8"
            facts={[
              { label: "Duración", value: row.data.duration ?? null },
              {
                label: "Módulos",
                value: curriculum ? String(countCurriculumModules(curriculum)) : null,
              },
              {
                label: "Clases",
                value: curriculum ? String(countCurriculumClasses(curriculum)) : null,
              },
              { label: "Costo", value: "Gratuito" },
            ]}
          />
          <Button asChild size="cta" className="mt-8">
            <Link to="/inscribirme" search={{ type, item: slug }}>
              Inscribirme <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <Section id="temario" tone="muted">
        <SectionHeader label="Qué vas a aprender" title="Temario" />
        {curriculum ? (
          <CurriculumOutline className="mt-8" curriculum={curriculum} />
        ) : (
          <p className="mt-6 text-muted-foreground">El temario está en preparación.</p>
        )}
      </Section>
    </PublicLayout>
  );
}

/** Tarjetas de las carreras o cursos creados y publicados desde el panel, para sumarlas a los listados. */
export function PanelItemsList({ type }: { type: "program" | "course" }) {
  const items = panelOnlyItems(useContentOverrides().data).filter((i) => i.type === type);
  if (items.length === 0) return null;
  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <ProgramTile
          key={item.slug}
          item={{
            kind: type === "program" ? "carrera" : "curso",
            slug: item.slug,
            title: item.title,
            summary: item.summary,
            category: "Nuevo",
            duration: item.duration,
            tags: [],
          }}
        />
      ))}
    </div>
  );
}
