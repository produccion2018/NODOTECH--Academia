import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Award, BookOpen, Check, ChevronRight, Clock3, Signal } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { countCourseLessons, getCourse, getProgram } from "@/data/catalog";

export const Route = createFileRoute("/cursos/$slug")({
  loader: ({ params }) => {
    const course = getCourse(params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.course.title ?? "Curso"} | NODOTECH` },
    { name: "description", content: loaderData?.course.summary ?? "Curso gratuito de NODOTECH." },
    { property: "og:title", content: `${loaderData?.course.title ?? "Curso"} | NODOTECH` },
    { property: "og:description", content: loaderData?.course.summary ?? "Curso gratuito de NODOTECH." },
    { property: "og:type", content: "website" },
    ...(loaderData ? [{ property: "og:image", content: loaderData.course.image }, { name: "twitter:image", content: loaderData.course.image }] : []),
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CourseDetailPage,
});

function CourseDetailPage() {
  const { course } = Route.useLoaderData();
  const program = course.programSlug ? getProgram(course.programSlug) : undefined;
  const lessonCount = countCourseLessons(course);
  return <PublicLayout><section className="py-10 sm:py-14"><div className="container-site"><Link to="/cursos" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-teal"><ArrowLeft className="h-4 w-4" />Todos los cursos</Link><div className="mt-7 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"><div><span className="eyebrow">{course.category}</span><h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight text-primary sm:text-5xl">{course.title}</h1><p className="mt-5 text-lg leading-8 text-muted-foreground">{course.description}</p><div className="mt-6 flex flex-wrap gap-5 text-sm text-muted-foreground"><span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-teal" />{course.hours > 0 ? `${course.duration} · ${course.hours} horas` : "Duración a definir"}</span><span className="inline-flex items-center gap-2"><Signal className="h-4 w-4 text-teal" />{course.level}</span><span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4 text-teal" />{lessonCount > 0 ? `${lessonCount} clases` : "Temario en preparación"}</span></div><Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground"><Link to="/inscribirme" search={{ type: "course", item: course.slug }}>Inscribirme gratis<ArrowRight className="h-4 w-4" /></Link></Button></div><img src={course.image} alt={`Contenido de ${course.title}`} className="aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-soft" /></div></div></section><section className="bg-mist py-16 sm:py-20"><div className="container-site grid gap-12 lg:grid-cols-[1.15fr_0.85fr]"><div><span className="eyebrow">Contenido del curso</span><h2 className="mt-4 text-3xl font-extrabold text-primary">Un recorrido claro, paso a paso</h2><div className="mt-8 space-y-5">{course.modules.length === 0 && <p className="rounded-xl border border-border bg-mist p-5 text-sm leading-6 text-muted-foreground">El equipo académico de NODOTECH está preparando el temario de este curso. Se publicará aquí cuando esté listo.</p>}{course.modules.map((module, moduleIndex) => <div key={module.id} className="rounded-2xl border bg-card p-6"><h3 className="text-lg font-bold text-primary"><span className="mr-2 text-teal">0{moduleIndex + 1}</span>{module.title}</h3><div className="mt-4 divide-y">{module.lessons.map((lesson) => <div key={lesson.id} className="flex items-center justify-between gap-4 py-3 text-sm"><span className="flex items-center gap-3 text-foreground"><ChevronRight className="h-4 w-4 text-teal" />{lesson.title}</span><span className="shrink-0 text-xs text-muted-foreground">{lesson.duration}</span></div>)}</div></div>)}</div></div><aside className="space-y-6"><div className="rounded-2xl border bg-card p-7"><h2 className="text-xl font-extrabold text-primary">Habilidades que practicarás</h2><ul className="mt-5 space-y-3">{course.skills.map((skill) => <li key={skill} className="flex items-center gap-3 text-sm text-muted-foreground"><Check className="h-4 w-4 text-teal" />{skill}</li>)}</ul></div><div className="rounded-2xl bg-primary p-7 text-primary-foreground"><Award className="h-8 w-8 text-gold" /><h2 className="mt-4 text-xl font-extrabold">Certificado de finalización</h2><p className="mt-3 text-sm leading-6 text-primary-foreground/65">Completa todas las clases para emitir un certificado con código verificable. No constituye un título oficial.</p></div>{program && <Link to="/programas/$slug" params={{ slug: program.slug }} className="block rounded-2xl border bg-card p-6 transition hover:border-teal"><span className="text-xs font-bold uppercase tracking-wider text-teal">Hace parte de</span><p className="mt-2 font-bold text-primary">{program.title}</p><span className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-teal">Ver el programa<ArrowRight className="h-3.5 w-3.5" /></span></Link>}</aside></div></section></PublicLayout>;
}
