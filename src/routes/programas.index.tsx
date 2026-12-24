import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { PanelItemsList } from "@/components/academic/PanelItemPage";
import { useHiddenItems } from "@/lib/content-overrides";
import { PathFinder } from "@/components/home/PathFinder";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";
import { ProgramCard } from "@/components/site/ProgramCard";
import { Input } from "@/components/ui/input";
import { programs as catalogPrograms } from "@/data/catalog";

export const Route = createFileRoute("/programas/")({
  head: () => ({ meta: [
    { title: "Programas integrales | NODOTECH" },
    { name: "description", content: "Ocho carreras gratuitas de formación digital para residentes de Cartagena: programación, IA, redes, datos, cloud, marketing, comunicación y diseño." },
    { property: "og:title", content: "Programas integrales | NODOTECH" },
    { property: "og:description", content: "Elige una ruta y desarrolla habilidades digitales paso a paso." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: ProgramsPage,
});

function ProgramsPage() {
  const hidden = useHiddenItems();
  const programs = catalogPrograms.filter((item) => !hidden.has(`program:${item.slug}`));
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("Todas");
  const areas = ["Todas", ...new Set(programs.map((program) => program.area))];
  const filtered = useMemo(() => programs.filter((program) => (area === "Todas" || program.area === area) && `${program.title} ${program.summary}`.toLowerCase().includes(query.toLowerCase())), [area, query, programs]);
  return <PublicLayout><PageHero eyebrow="Rutas de formación" title="Programas para transformar interés en habilidad" description={`${programs.length} recorridos integrales, gratuitos y organizados desde los fundamentos. Aprende con clases, práctica y proyectos.`} /><section className="py-16 sm:py-20"><div className="container-site"><div className="flex flex-col gap-5 rounded-2xl border bg-card p-5 lg:flex-row lg:items-center lg:justify-between"><div className="relative max-w-md flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar un programa…" className="pl-10" aria-label="Buscar programa" /></div><div className="flex flex-wrap gap-2">{areas.map((item) => <button key={item} onClick={() => setArea(item)} className={`rounded-full px-3 py-2 text-xs font-semibold transition ${area === item ? "bg-primary text-primary-foreground" : "bg-mist text-muted-foreground hover:text-primary"}`}>{item}</button>)}</div></div><p className="mt-8 text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? "programa encontrado" : "programas encontrados"}</p><div className="mt-5 grid gap-6 lg:grid-cols-2">{filtered.map((program) => <ProgramCard key={program.slug} program={program} />)}</div>{filtered.length === 0 && <div className="rounded-2xl bg-mist py-16 text-center"><h2 className="text-xl font-bold text-primary">No encontramos esa ruta</h2><p className="mt-2 text-sm text-muted-foreground">Prueba otra palabra o selecciona “Todas”.</p></div>}<PanelItemsList type="program" /></div></section><PathFinder /></PublicLayout>;
}
