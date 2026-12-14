import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/catalog";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="hero-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal/15 blur-3xl" aria-hidden="true" />
      <div className="container-site relative grid gap-14 pb-24 pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:pb-28 lg:pt-20">
        <div className="animate-enter">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.15em] text-primary-foreground/80">
            <span className="h-2 w-2 rounded-full bg-gold" />Formación digital gratuita · Cartagena
          </span>
          <h1 className="mt-7 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.65rem]">
            El conocimiento abre caminos. <span className="text-gold">Tu futuro comienza hoy.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/72">Aprende nuevas habilidades, desarrolla proyectos reales y accede a oportunidades de formación digital desde Cartagena de Indias.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-teal text-accent-foreground hover:bg-teal/90"><Link to="/programas">Explorar programas<ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/cursos"><Play className="h-4 w-4" />Ver cursos</Link></Button>
          </div>
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-primary-foreground/15 pt-7">
            {[['7', 'Programas'], [`${courses.length}`, 'Cursos iniciales'], ['100%', 'Gratuito']].map(([value, label]) => (
              <div key={label}><strong className="font-heading text-3xl font-extrabold text-primary-foreground">{value}</strong><p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-wider text-primary-foreground/55">{label}</p></div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:mx-0">
          <div className="absolute -left-5 -top-5 h-24 w-24 rounded-tl-[2rem] border-l-2 border-t-2 border-gold/70" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-primary-foreground/15 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=88" alt="Estudiantes trabajando juntos en sus computadores" className="h-[390px] w-full object-cover sm:h-[460px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
          </div>
          <div className="surface-card absolute -bottom-10 left-4 right-4 rounded-2xl p-5 text-foreground sm:-bottom-8 sm:left-8 sm:right-auto sm:w-[330px]">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-teal/10 p-2.5 text-teal"><BookOpen className="h-5 w-5" /></span>
              <div><p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-teal">Tu ruta de aprendizaje</p><p className="mt-1 text-sm font-bold text-primary">Clases, práctica y un proyecto final</p></div>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full w-3/4 rounded-full bg-teal" /></div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground"><CheckCircle2 className="h-3.5 w-3.5 text-teal" />Aprende a tu ritmo, desde cualquier dispositivo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
