import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { factValue } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { courses, programs } from "@/data/catalog";

export function HomeHero() {
  return (
    <section className="dark relative overflow-hidden border-b border-border bg-background text-foreground">
      <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative grid gap-12 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pb-24">
        <div className="animate-enter">
          <p className="label-mono inline-flex items-center gap-2 uppercase text-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            Formación digital gratuita · Cartagena
          </p>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.06] sm:text-5xl lg:text-[3.75rem]">
            El conocimiento abre caminos. <span className="text-teal">Tu futuro comienza hoy.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Aprende nuevas habilidades, desarrolla proyectos reales y accede a oportunidades de formación digital desde Cartagena de Indias.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="cta">
              <Link to="/programas">
                Ver las carreras
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="cta" variant="outline">
              <Link to="/cursos">Ver los cursos</Link>
            </Button>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-border pt-7">
            {[
              [String(programs.length), "Carreras"],
              [String(courses.length), "Cursos"],
              ["100 %", "Gratuito"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="label-mono uppercase text-muted-foreground">{label}</dt>
                <dd className="font-heading text-3xl font-extrabold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden rounded-2xl border border-border bg-card/80 p-2 backdrop-blur md:block">
          <div className="flex items-center justify-between px-4 py-3">
            <p className="label-mono uppercase text-muted-foreground">Elige tu carrera</p>
            <span className="label-mono text-muted-foreground">{programs.length} rutas</span>
          </div>
          <ul className="divide-y divide-border rounded-xl border border-border bg-background">
            {programs.map((program, index) => (
              <li key={program.slug}>
                <Link
                  to="/programas/$slug"
                  params={{ slug: program.slug }}
                  className="group flex min-h-12 items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted"
                >
                  <span className="label-mono w-6 shrink-0 text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{program.title}</span>
                  <span className="label-mono hidden shrink-0 text-muted-foreground sm:inline">
                    {factValue(program.duration === "A definir" ? null : program.duration)}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-teal" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
