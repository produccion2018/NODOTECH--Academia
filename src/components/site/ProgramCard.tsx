import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import type { Program } from "@/data/catalog";

export function ProgramCard({ program }: { program: Program }) {
  return (
    <article className="group surface-card grid overflow-hidden rounded-2xl md:grid-cols-[0.8fr_1.2fr]">
      <Link to="/programas/$slug" params={{ slug: program.slug }} className="relative min-h-56 overflow-hidden">
        <img src={program.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground">{program.area}</span>
      </Link>
      <div className="flex flex-col justify-center p-6 sm:p-8">
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4 text-teal" />{program.duration}</span>
          <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-teal" />{program.courseSlugs.length} cursos iniciales</span>
        </div>
        <h3 className="mt-4 text-2xl font-extrabold leading-tight text-primary">{program.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{program.summary}</p>
        <Link to="/programas/$slug" params={{ slug: program.slug }} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal transition hover:gap-3">
          Conocer el programa <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
