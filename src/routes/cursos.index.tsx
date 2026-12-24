import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { PanelItemsList } from "@/components/academic/PanelItemPage";
import { useHiddenItems } from "@/lib/content-overrides";
import { PathFinder } from "@/components/home/PathFinder";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";
import { CourseCard } from "@/components/site/CourseCard";
import { Input } from "@/components/ui/input";
import { courseCategories, courses as catalogCourses } from "@/data/catalog";

export const Route = createFileRoute("/cursos/")({
  head: () => ({ meta: [
    { title: "Cursos cortos gratuitos | NODOTECH" },
    { name: "description", content: "Cursos cortos de programación, inteligencia artificial, datos, marketing, ciberseguridad y diseño para Cartagena." },
    { property: "og:title", content: "Cursos cortos gratuitos | NODOTECH" },
    { property: "og:description", content: "Aprende una habilidad digital con clases y actividades prácticas." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: CoursesPage,
});

function CoursesPage() {
  const hidden = useHiddenItems();
  const courses = catalogCourses.filter((item) => !hidden.has(`course:${item.slug}`));
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const filtered = useMemo(() => courses.filter((course) => (category === "Todas" || course.category === category) && `${course.title} ${course.summary}`.toLowerCase().includes(query.toLowerCase())), [category, query, courses]);
  return <PublicLayout><PageHero eyebrow="Aprendizaje a tu ritmo" title="Cursos cortos para resolver, crear y avanzar" description="Elige una habilidad concreta y practícala con un recorrido breve. Todos los cursos son gratuitos para residentes de Cartagena." /><section className="py-16 sm:py-20"><div className="container-site"><div className="relative mx-auto max-w-xl"><Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="¿Qué quieres aprender?" className="h-12 pl-12" aria-label="Buscar cursos" /></div><div className="mt-7 flex flex-wrap justify-center gap-2">{["Todas", ...courseCategories].map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${category === item ? "bg-primary text-primary-foreground" : "bg-mist text-muted-foreground hover:text-primary"}`}>{item}</button>)}</div><div className="mt-10 flex items-center justify-between"><p className="text-sm text-muted-foreground">{filtered.length} cursos</p><span className="text-xs font-semibold uppercase tracking-wider text-teal">100% gratuitos</span></div><div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((course) => <CourseCard key={course.slug} course={course} />)}</div>{filtered.length === 0 && <div className="rounded-2xl bg-mist py-16 text-center"><h2 className="text-xl font-bold text-primary">No hay resultados para esa búsqueda</h2><button onClick={() => { setQuery(""); setCategory("Todas"); }} className="mt-4 text-sm font-bold text-teal">Limpiar filtros</button></div>}<PanelItemsList type="course" /></div></section><PathFinder /></PublicLayout>;
}
