import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Clock3, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  EmptyState,
  FilterPills,
  PortalHeader,
  ProgressLine,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { getStudentContext } from "@/components/portal/student-context";
import { formatDate } from "@/data/academic-demo";

export const Route = createFileRoute("/aula/cursos/")({
  head: () => ({ meta: [{ title: "Mis cursos | NODOTECH" }] }),
  component: StudentCoursesPage,
});

type Filter = "todos" | "en curso" | "finalizado" | "por iniciar";

function StudentCoursesPage() {
  const { courses } = getStudentContext();
  const [filter, setFilter] = useState<Filter>("todos");
  const visible = courses.filter((item) => filter === "todos" || item.enrollment.status === filter);
  const count = (status: Filter) =>
    courses.filter((item) => status === "todos" || item.enrollment.status === status).length;

  return (
    <>
      <PortalHeader
        eyebrow="Mi aprendizaje"
        title="Mis cursos"
        description="Todos los cursos en los que estás inscrito, con tu avance y la próxima clase de cada uno."
      />
      <FilterPills<Filter>
        value={filter}
        onChange={setFilter}
        options={[
          { value: "todos", label: "Todos", count: count("todos") },
          { value: "en curso", label: "En curso", count: count("en curso") },
          { value: "finalizado", label: "Finalizados", count: count("finalizado") },
          { value: "por iniciar", label: "Por iniciar", count: count("por iniciar") },
        ]}
      />
      <div className="mt-6 overflow-hidden rounded-2xl border bg-card">
        {visible.length === 0 && <EmptyState title="No hay cursos en este estado" />}
        <ul className="divide-y">
          {visible.map((item) => (
            <li
              key={item.course.slug}
              className="grid grid-cols-1 gap-4 p-5 md:grid-cols-[7rem_1fr_auto] md:items-center"
            >
              <img
                src={item.course.image}
                alt=""
                className="aspect-[16/10] w-full rounded-xl object-cover md:w-28"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-teal">{item.course.category}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold text-primary">{item.course.title}</h2>
                  <StatusBadge status={item.enrollment.status} />
                </div>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound className="h-3.5 w-3.5 text-teal" />
                    Docente: {item.teacherName}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-3.5 w-3.5 text-teal" />
                    {item.course.duration} · {item.course.hours} horas
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-teal" />
                    {item.nextReleaseDate
                      ? `Nueva clase disponible el ${formatDate(item.nextReleaseDate, true)}`
                      : "Todas las clases publicadas están disponibles"}
                  </span>
                </div>
                <ProgressLine value={item.progress} className="mt-3 max-w-md" />
              </div>
              <div className="flex gap-2 md:flex-col">
                <Button asChild className="bg-primary text-primary-foreground">
                  <Link to="/aula/cursos/$slug" params={{ slug: item.course.slug }}>
                    Entrar al aula
                  </Link>
                </Button>
                {item.nextLessonId && (
                  <Button asChild variant="outline">
                    <Link
                      to="/aula/cursos/$slug/clases/$lessonId"
                      params={{ slug: item.course.slug, lessonId: item.nextLessonId }}
                    >
                      Continuar
                    </Link>
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Cada estudiante cursa un curso a la vez para que más personas tengan cupo. Cuando termines
        el actual podrás elegir el siguiente en el{" "}
        <Link to="/cursos" className="font-semibold text-teal hover:underline">
          catálogo
        </Link>
        .
      </p>
    </>
  );
}
