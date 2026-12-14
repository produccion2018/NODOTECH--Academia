import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Check, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";
import { CourseCard } from "@/components/site/CourseCard";
import { Button } from "@/components/ui/button";
import { courses, getProgram } from "@/data/catalog";

export const Route = createFileRoute("/inteligencia-artificial")({
  head: () => ({ meta: [
    { title: "Inteligencia artificial y automatización | NODOTECH" },
    { name: "description", content: "Aprende IA aplicada, prompts y automatización con cursos gratuitos, verificación de resultados y uso responsable." },
    { property: "og:title", content: "IA y automatización | NODOTECH" },
    { property: "og:description", content: "Aprende a trabajar con IA sin entregarle tu criterio." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AiPage,
});

function AiPage() {
  const aiCourses = courses.filter((course) => course.category === "Inteligencia artificial");
  const program = getProgram("inteligencia-artificial-automatizacion")!;
  return <PublicLayout><PageHero eyebrow="IA con propósito humano" title="Aprende inteligencia artificial haciendo" description="Escribe mejores instrucciones, verifica respuestas y diseña procesos más simples. Sin humo, sin promesas mágicas y con tu criterio al centro."><Button asChild size="lg" className="bg-teal text-accent-foreground hover:bg-teal/90"><Link to="/programas/$slug" params={{ slug: program.slug }}>Ver el programa de IA<ArrowRight className="h-4 w-4" /></Link></Button></PageHero><section className="py-16 sm:py-20"><div className="container-site"><div className="grid gap-5 md:grid-cols-3">{[{ icon: Sparkles, title: "Instrucciones efectivas", text: "Aprende a dar contexto, definir el resultado y mejorar una respuesta con iteraciones." }, { icon: ShieldCheck, title: "Verificación y privacidad", text: "Contrasta información, identifica errores y evita compartir datos sensibles." }, { icon: Workflow, title: "Automatización práctica", text: "Reconoce tareas repetitivas y diseña flujos con puntos de control humano." }].map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border bg-card p-7"><Icon className="h-7 w-7 text-teal" /><h2 className="mt-5 text-xl font-bold text-primary">{title}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></div>)}</div><div className="mt-16"><span className="eyebrow">Empieza aquí</span><h2 className="mt-4 text-3xl font-extrabold text-primary">Cursos de IA y automatización</h2><div className="mt-8 grid gap-6 md:grid-cols-2 lg:max-w-4xl">{aiCourses.map((course) => <CourseCard key={course.slug} course={course} />)}</div></div><div className="mt-16 flex flex-col gap-6 rounded-2xl bg-mist p-7 sm:flex-row sm:items-center"><Bot className="h-10 w-10 shrink-0 text-teal" /><div><h2 className="text-xl font-bold text-primary">Una nota sobre nuestros profesores virtuales</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Son personajes educativos creados por NODOTECH para acompañar el contenido. No simulamos docentes humanos ni atención personalizada en vivo.</p></div><span className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-teal"><Check className="h-4 w-4" />Información transparente</span></div></div></section></PublicLayout>;
}
