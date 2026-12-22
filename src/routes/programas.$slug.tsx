import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Award, Check, Clock3, Layers, Signal } from "lucide-react";
import { AnchorNav, FactList, ProgramTile, Section, SectionHeader, StickyCta } from "@/components/ds";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { getCoursesForProgram, getProgram } from "@/data/catalog";
import { courseToTile } from "@/lib/catalog-tiles";

export const Route = createFileRoute("/programas/$slug")({
  loader: ({ params }) => {
    const program = getProgram(params.slug);
    if (!program) throw notFound();
    return { program };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.program.title ?? "Programa"} | NODOTECH` },
    { name: "description", content: loaderData?.program.summary ?? "Programa gratuito de NODOTECH." },
    { property: "og:title", content: `${loaderData?.program.title ?? "Programa"} | NODOTECH` },
    { property: "og:description", content: loaderData?.program.summary ?? "Programa gratuito de NODOTECH." },
    { property: "og:type", content: "website" },
    ...(loaderData ? [{ property: "og:image", content: loaderData.program.image }, { name: "twitter:image", content: loaderData.program.image }] : []),
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProgramDetailPage,
});

const anchors = [
  { id: "objetivo", label: "Objetivo" },
  { id: "cursos", label: "Cursos" },
  { id: "competencias", label: "Competencias" },
  { id: "certificado", label: "Certificado" },
];

function ProgramDetailPage() {
  const { program } = Route.useLoaderData();
  const programCourses = getCoursesForProgram(program);
  const enroll = (
    <Button asChild className="min-h-11">
      <Link to="/inscribirme" search={{ type: "program", item: program.slug }}>
        Solicitar mi cupo
        <ArrowRight />
      </Link>
    </Button>
  );

  return (
    <PublicLayout>
      <section className="dark relative overflow-hidden border-b border-border bg-background text-foreground">
        <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-site relative py-12 sm:py-16">
          <Link to="/programas" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-teal">
            <ArrowLeft className="h-4 w-4" />
            Todas las carreras
          </Link>
          <p className="label-mono mt-6 uppercase text-teal">Carrera · {program.area}</p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] sm:text-5xl">{program.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{program.summary}</p>
          <Button asChild size="cta" className="mt-8">
            <Link to="/inscribirme" search={{ type: "program", item: program.slug }}>
              Solicitar mi cupo
              <ArrowRight />
            </Link>
          </Button>
          <FactList
            className="mt-10"
            facts={[
              { label: "Duración", value: program.duration === "A definir" ? null : program.duration, icon: Clock3 },
              { label: "Nivel", value: program.level, icon: Signal },
              { label: "Cursos", value: programCourses.length, icon: Layers },
              { label: "Certificado", value: "De finalización", icon: Award },
            ]}
          />
        </div>
      </section>

      <AnchorNav anchors={anchors} />

      <Section id="objetivo">
        <SectionHeader label="Propósito de la ruta" title="Qué vas a lograr" />
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">{program.objective}</p>
      </Section>

      <Section id="cursos" tone="muted">
        <SectionHeader label="Plan de estudios" title="Cursos que abren esta ruta" lead="Cada curso muestra su temario. Si un dato todavía no está definido, lo indicamos." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programCourses.map((course, index) => (
            <ProgramTile key={course.slug} item={courseToTile(course)} index={index} />
          ))}
        </div>
      </Section>

      <Section id="competencias">
        <SectionHeader label="Competencias" title="Lo que practicarás" />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {program.competencies.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm leading-6 text-foreground">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                <Check className="h-3 w-3" aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="certificado" tone="dark">
        <div className="max-w-2xl">
          <Award className="h-8 w-8 text-gold" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-extrabold text-foreground sm:text-3xl">Certificado de finalización</h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Al completar los requisitos recibirás un certificado de finalización verificable. No es un título oficial ni una acreditación profesional.
          </p>
          <div className="mt-7">{enroll}</div>
        </div>
      </Section>

      <StickyCta title={program.title} detail="Formación gratuita" action={enroll} />
    </PublicLayout>
  );
}
