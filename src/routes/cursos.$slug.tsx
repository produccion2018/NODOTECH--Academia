import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, Check, Clock3, Signal } from "lucide-react";
import { AnchorNav, FactList, Section, SectionHeader, StickyCta, TechTags } from "@/components/ds";
import { CourseFicha } from "@/components/academic/FichaSections";
import { PanelItemPage } from "@/components/academic/PanelItemPage";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { CurriculumOutline } from "@/components/academic/CurriculumOutline";
import { countCourseLessons, getCourse, getProgram, type Course } from "@/data/catalog";
import { useContentOverrides } from "@/lib/admin";
import { findOverride, useHiddenItems } from "@/lib/content-overrides";

export const Route = createFileRoute("/cursos/$slug")({
  loader: ({ params }) => {
    const course = getCourse(params.slug);
    // Lo que no está en el catálogo puede ser una curso creada desde el panel: se resuelve en el navegador.
    if (!course) return { course: null, slug: params.slug };
    if (!course.published) throw notFound();
    return { course, slug: params.slug };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.course?.title ?? "Curso"} | NODOTECH` },
    { name: "description", content: loaderData?.course?.summary ?? "Curso gratuito de NODOTECH." },
    { property: "og:title", content: `${loaderData?.course?.title ?? "Curso"} | NODOTECH` },
    { property: "og:description", content: loaderData?.course?.summary ?? "Curso gratuito de NODOTECH." },
    { property: "og:type", content: "website" },
    ...(loaderData?.course ? [{ property: "og:image", content: loaderData.course.image }, { name: "twitter:image", content: loaderData.course.image }] : []),
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CourseDetailPage,
});

const anchors = [
  { id: "descripcion", label: "Descripción" },
  { id: "perfil", label: "Perfil" },
  { id: "temario", label: "Contenido" },
  { id: "habilidades", label: "Habilidades" },
  { id: "certificado", label: "Certificado" },
];

function CourseDetailPage() {
  const data = Route.useLoaderData();
  if (!data.course) return <PanelItemPage type="course" slug={data.slug} />;
  return <CourseDetailPageContent baseCourse={data.course} />;
}

function CourseDetailPageContent({ baseCourse }: { baseCourse: Course }) {
  const hidden = useHiddenItems();
  const override = findOverride(useContentOverrides().data, "course", baseCourse.slug);
  const course = {
    ...baseCourse,
    title: override?.data.title ?? baseCourse.title,
    summary: override?.data.summary ?? baseCourse.summary,
    duration: override?.data.duration ?? baseCourse.duration,
    hours: override?.data.hours ?? baseCourse.hours,
  };
  const program = course.programSlug ? getProgram(course.programSlug) : undefined;
  const lessonCount = countCourseLessons(course);
  const enroll = (
    <Button asChild className="min-h-11">
      <Link to="/inscribirme" search={{ type: "course", item: course.slug }}>
        Inscribirme gratis
        <ArrowRight />
      </Link>
    </Button>
  );

  if (override?.published === false || hidden.has(`course:${course.slug}`))
    return (
      <PublicLayout>
        <p className="container-site py-24 text-center text-muted-foreground">Este curso no está disponible en este momento.</p>
      </PublicLayout>
    );

  return (
    <PublicLayout>
      <section className="dark relative overflow-hidden border-b border-border bg-background text-foreground">
        <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-site relative py-12 sm:py-16">
          <Link to="/cursos" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-teal">
            <ArrowLeft className="h-4 w-4" />
            Todos los cursos
          </Link>
          <p className="label-mono mt-6 uppercase text-teal">Curso · {course.category}</p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] sm:text-5xl">{course.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{course.summary}</p>
          <TechTags className="mt-6" items={course.skills} max={6} />
          <Button asChild size="cta" className="mt-8">
            <Link to="/inscribirme" search={{ type: "course", item: course.slug }}>
              Inscribirme gratis
              <ArrowRight />
            </Link>
          </Button>
          <FactList
            className="mt-10"
            facts={[
              { label: "Duración", value: course.hours > 0 ? course.duration : null, icon: Clock3 },
              { label: "Horas", value: course.hours, icon: Clock3 },
              { label: "Nivel", value: course.level, icon: Signal },
              { label: "Clases", value: lessonCount, icon: BookOpen },
            ]}
          />
        </div>
      </section>

      <AnchorNav anchors={anchors} />

      <Section id="descripcion">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeader label="Descripción" title="De qué se trata" />
            <p className="mt-5 text-base leading-8 text-muted-foreground">{course.description}</p>
            {course.objective && (
              <>
                <h3 className="mt-8 text-lg font-bold text-foreground">Objetivo</h3>
                <p className="mt-2 text-base leading-7 text-muted-foreground">{course.objective}</p>
              </>
            )}
            {course.prerequisites && course.prerequisites.length > 0 && (
              <>
                <h3 className="mt-8 text-lg font-bold text-foreground">Requisitos previos</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7 text-muted-foreground">
                  {course.prerequisites.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          {program && (
            <Link
              to="/programas/$slug"
              params={{ slug: program.slug }}
              className="group h-fit rounded-xl border border-border bg-card p-6 transition-colors hover:border-teal"
            >
              <span className="label-mono uppercase text-teal">Hace parte de la carrera</span>
              <p className="mt-2 text-lg font-bold text-foreground">{program.title}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                Ver la carrera
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </div>
      </Section>

      <CourseFicha slug={course.slug} override={override?.data.ficha} />

      <Section id="temario" tone="muted">
        <SectionHeader label="Contenido del curso" title="Módulos, clases y duración" />
        {course.syllabusStatus === "propuesta" && course.modules.length > 0 && (
          <p className="mt-4 text-sm text-muted-foreground">Temario propuesto, en revisión por el equipo académico.</p>
        )}
        {override?.data.curriculum ? (
          <CurriculumOutline className="mt-8" curriculum={override.data.curriculum} />
        ) : (
        <div className="mt-8 space-y-4">
          {course.modules.length === 0 && (
            <p className="rounded-xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
              El equipo académico de NODOTECH está preparando el temario de este curso. Se publicará aquí cuando esté listo.
            </p>
          )}
          {course.modules.map((module, moduleIndex) => (
            <details key={module.id} className="group rounded-xl border border-border bg-card" open={moduleIndex === 0}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                <span className="flex items-center gap-3">
                  <span className="label-mono text-teal">{String(moduleIndex + 1).padStart(2, "0")}</span>
                  <span className="text-base font-bold text-foreground">{module.title}</span>
                </span>
                <span className="label-mono shrink-0 text-muted-foreground">{module.lessons.length} clases</span>
              </summary>
              <ol className="divide-y divide-border border-t border-border">
                {module.lessons.map((lesson) => (
                  <li key={lesson.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                    <span className="text-foreground">{lesson.title}</span>
                    <span className="label-mono shrink-0 text-muted-foreground">{lesson.duration}</span>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
        )}
      </Section>

      {course.project && (
        <Section id="proyecto">
          <SectionHeader label="Proyecto" title="Lo que vas a construir" />
          <p className="mt-5 max-w-3xl rounded-xl border border-border bg-card p-5 text-base leading-7 text-foreground">{course.project}</p>
        </Section>
      )}

      <Section id="habilidades" tone={course.project ? "muted" : "light"}>
        <SectionHeader label="Habilidades" title="Lo que practicarás" />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {course.skills.map((skill) => (
            <li key={skill} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-sm text-foreground">
              <Check className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              {skill}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="certificado" tone="dark">
        <div className="max-w-2xl">
          <Award className="h-8 w-8 text-gold" aria-hidden="true" />
          <h2 className="mt-4 text-2xl font-extrabold text-foreground sm:text-3xl">Certificado de finalización</h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Completa todas las clases para emitir un certificado con código verificable. No constituye un título oficial.
          </p>
          <div className="mt-7">{enroll}</div>
        </div>
      </Section>

      <StickyCta title={course.title} detail="Curso gratuito" action={enroll} />
    </PublicLayout>
  );
}
