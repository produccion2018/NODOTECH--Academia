import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, Signal } from "lucide-react";
import type { Course } from "@/data/catalog";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group surface-card flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link to="/cursos/$slug" params={{ slug: course.slug }} className="relative block aspect-[16/9] overflow-hidden">
        <img src={course.image} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm">{course.category}</span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5 text-teal" />{course.duration}</span>
          <span className="inline-flex items-center gap-1.5"><Signal className="h-3.5 w-3.5 text-teal" />{course.level}</span>
        </div>
        <h3 className="mt-3 text-xl font-bold text-primary">{course.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{course.summary}</p>
        <Link to="/cursos/$slug" params={{ slug: course.slug }} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-teal transition gap-hover hover:gap-3">
          Explorar curso <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
