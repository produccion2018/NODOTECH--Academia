import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Clock3, GraduationCap, Signal } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { CourseCard } from "@/components/site/CourseCard";
import { Button } from "@/components/ui/button";
import { getCoursesForProgram, getProgram } from "@/data/catalog";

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

function ProgramDetailPage() {
  const { program } = Route.useLoaderData();
  const programCourses = getCoursesForProgram(program);
  return <PublicLayout><section className="bg-primary py-12 text-primary-foreground sm:py-16"><div className="container-site"><Link to="/programas" className="inline-flex items-center gap-2 text-sm text-primary-foreground/65 hover:text-gold"><ArrowLeft className="h-4 w-4" />Todos los programas</Link><div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"><div><span className="eyebrow text-gold">{program.area}</span><h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight sm:text-5xl">{program.title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-primary-foreground/70">{program.summary}</p><div className="mt-6 flex flex-wrap gap-5 text-sm text-primary-foreground/70"><span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-gold" />{program.duration}</span><span className="inline-flex items-center gap-2"><Signal className="h-4 w-4 text-gold" />{program.level}</span><span className="inline-flex items-center gap-2"><GraduationCap className="h-4 w-4 text-gold" />Certificado de finalización</span></div><Button asChild size="lg" className="mt-8 bg-teal text-accent-foreground hover:bg-teal/90"><Link to="/inscribirme" search={{ type: "program", item: program.slug }}>Solicitar mi cupo<ArrowRight className="h-4 w-4" /></Link></Button></div><img src={program.image} alt={`Proyectos de ${program.area}`} className="aspect-[4/3] w-full rounded-[1.75rem] border border-primary-foreground/15 object-cover shadow-2xl" /></div></div></section><section className="py-16 sm:py-20"><div className="container-site grid gap-12 lg:grid-cols-[1.15fr_0.85fr]"><div><span className="eyebrow">Propósito de la ruta</span><h2 className="mt-4 text-3xl font-extrabold text-primary">Qué vas a lograr</h2><p className="mt-5 text-base leading-8 text-muted-foreground">{program.objective}</p><h2 className="mt-12 text-2xl font-extrabold text-primary">Cursos que abren esta ruta</h2><div className="mt-6 grid gap-6 sm:grid-cols-2">{programCourses.map((course) => <CourseCard key={course.slug} course={course} />)}</div></div><aside className="h-fit rounded-2xl border bg-mist p-7 lg:sticky lg:top-28"><h2 className="text-xl font-extrabold text-primary">Competencias que practicarás</h2><ul className="mt-6 space-y-4">{program.competencies.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal text-accent-foreground"><Check className="h-3 w-3" /></span>{item}</li>)}</ul><div className="mt-8 border-t pt-6 text-xs leading-5 text-muted-foreground">Al completar los requisitos recibirás un certificado de finalización verificable. No es un título oficial ni una acreditación profesional.</div></aside></div></section></PublicLayout>;
}
