import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Award, Check, Clock3, Layers, Signal } from "lucide-react";
import { AnchorNav, FactList, ProgramTile, Section, SectionHeader, StickyCta } from "@/components/ds";
import { PanelItemPage } from "@/components/academic/PanelItemPage";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { CurriculumOutline } from "@/components/academic/CurriculumOutline";
import { ProgramFicha } from "@/components/academic/FichaSections";
import { programDetails } from "@/data/fichas";
import { getCoursesForProgram, getProgram, type Program } from "@/data/catalog";
import { getProgramCurriculum } from "@/data/curricula";
import { useContentOverrides } from "@/lib/admin";
import { findOverride, useHiddenItems } from "@/lib/content-overrides";
import { countCurriculumClasses, countCurriculumModules } from "@/data/curriculum-types";
import { courseToTile } from "@/lib/catalog-tiles";

export const Route = createFileRoute("/programas/$slug")({
  loader: ({ params }) => {
    const program = getProgram(params.slug);
    // Lo que no está en el catálogo puede ser una carrera creada desde el panel: se resuelve en el navegador.
    if (!program) return { program: null, slug: params.slug };
    if (!program.published) throw notFound();
    return { program, slug: params.slug };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.program?.title ?? "Programa"} | NODOTECH` },
    { name: "description", content: loaderData?.program?.summary ?? "Programa gratuito de NODOTECH." },
    { property: "og:title", content: `${loaderData?.program?.title ?? "Programa"} | NODOTECH` },
    { property: "og:description", content: loaderData?.program?.summary ?? "Programa gratuito de NODOTECH." },
    { property: "og:type", content: "website" },
    ...(loaderData?.program ? [{ property: "og:image", content: loaderData.program.image }, { name: "twitter:image", content: loaderData.program.image }] : []),
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProgramDetailPage,
});

const anchors = [
  { id: "que-vas-a-aprender", label: "Qué vas a aprender" },
  { id: "perfil", label: "Perfil" },
  { id: "temario", label: "Temario" },
  { id: "finalizacion", label: "Finalización" },
  { id: "cursos", label: "Cursos" },
  { id: "requisitos", label: "Requisitos" },
  { id: "certificado", label: "Certificado" },
];

// Requisitos que el sitio ya publica para toda la oferta.
const requirements = [
  "Residir en Cartagena de Indias",
  "Tener un correo electrónico activo",
  "Presentar identificación y soporte de residencia",
  "Contar con acceso a internet y disposición para practicar",
];

function ProgramDetailPage() {
  const data = Route.useLoaderData();
  if (!data.program) return <PanelItemPage type="program" slug={data.slug} />;
  return <ProgramDetailPageContent baseProgram={data.program} />;
}

function ProgramDetailPageContent({ baseProgram }: { baseProgram: Program }) {
  // Cambios hechos por los propietarios en el panel (si la tabla existe); si no, se usa el catálogo.
  const hidden = useHiddenItems();
  const override = findOverride(useContentOverrides().data, "program", baseProgram.slug);
  const program = {
    ...baseProgram,
    title: override?.data.title ?? baseProgram.title,
    summary: override?.data.summary ?? baseProgram.summary,
    duration: override?.data.duration ?? baseProgram.duration,
    courseSlugs: override?.data.courseSlugs ?? baseProgram.courseSlugs,
  };
  const programCourses = getCoursesForProgram(program);
  const curriculum = override?.data.curriculum ?? getProgramCurriculum(program.slug);
  const enroll = (
    <Button asChild className="min-h-11">
      <Link to="/inscribirme" search={{ type: "program", item: program.slug }}>
        Solicitar mi cupo
        <ArrowRight />
      </Link>
    </Button>
  );

  if (override?.published === false || hidden.has(`program:${baseProgram.slug}`))
    return (
      <PublicLayout>
        <p className="container-site py-24 text-center text-muted-foreground">Esta carrera no está disponible en este momento.</p>
      </PublicLayout>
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

      <Section id="que-vas-a-aprender">
        <SectionHeader label="Qué vas a aprender" title="Lo que lograrás al terminar" />
        <FactList
          className="mt-8"
          facts={[
            { label: "Duración total", value: program.duration === "A definir" ? null : program.duration, icon: Clock3 },
            { label: "Nivel", value: program.level, icon: Signal },
            { label: "Etapas", value: curriculum?.stages.length, icon: Layers },
            { label: "Módulos", value: curriculum ? countCurriculumModules(curriculum) : null, icon: Layers },
          ]}
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold text-foreground">Objetivo</h3>
            <p className="mt-3 text-base leading-8 text-muted-foreground">{program.objective}</p>
          </div>
          {/* Si la carrera tiene ficha académica, sus competencias se muestran en «Perfil». */}
          {!programDetails[program.slug] && <div>
            <h3 className="text-lg font-bold text-foreground">Competencias</h3>
            <ul className="mt-3 space-y-3">
              {program.competencies.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>}
        </div>
      </Section>

      <ProgramFicha slug={program.slug} override={override?.data.ficha} approvedHours={override?.data.hours} stageTitles={curriculum?.stages.map((stage) => stage.title) ?? []} />

      <Section id="temario" tone="muted">
        <SectionHeader
          label="Temario"
          title="Etapas, módulos y clases"
          lead={
            curriculum
              ? `Propuesta curricular inicial: ${countCurriculumModules(curriculum)} módulos y ${countCurriculumClasses(curriculum)} clases definidas hasta ahora. Abre cada módulo para ver sus clases.`
              : undefined
          }
        />
        {curriculum ? (
          <CurriculumOutline className="mt-8" curriculum={curriculum} />
        ) : (
          <p className="mt-8 rounded-xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
            El equipo académico de NODOTECH está preparando el temario de esta carrera. Se publicará aquí cuando esté listo.
          </p>
        )}
      </Section>

      <Section id="cursos">
        <SectionHeader label="Plan de estudios" title="Cursos que abren esta ruta" lead="Cada curso muestra su temario. Si un dato todavía no está definido, lo indicamos." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programCourses.map((course, index) => (
            <ProgramTile key={course.slug} item={courseToTile(course)} index={index} />
          ))}
        </div>
      </Section>

      <Section id="requisitos" tone="muted">
        <SectionHeader label="Requisitos" title="Lo esencial para empezar" />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {requirements.map((item) => (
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
