import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { CampusShell } from "@/components/academic/CampusShell";
import { EmptyState, Stat, StatusBadge } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { useContentOverrides } from "@/lib/admin";
import { findOverride } from "@/lib/content-overrides";
import { useCampus } from "@/lib/campus";
import { getLearningPath, isApproved } from "@/lib/learning-path";

export const Route = createFileRoute("/campus/")({
  head: () => ({ meta: [{ title: "Mi aula | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: CampusHome,
});

function CampusHome() {
  const { user, loading, error, enrollments, progress } = useCampus();
  const overrides = useContentOverrides();
  const done = new Set(progress.map((p) => `${p.course_slug}:${p.lesson_id}`));

  const items = enrollments.map((enrollment) => {
    const path = getLearningPath(enrollment.item_type, enrollment.item_slug, findOverride(overrides.data, enrollment.item_type, enrollment.item_slug)?.data.curriculum);
    const total = path?.classes.length ?? 0;
    const completed = path?.classes.filter((c) => done.has(`${enrollment.item_slug}:${c.id}`)).length ?? 0;
    const next = path?.classes.find((c) => !done.has(`${enrollment.item_slug}:${c.id}`));
    return { enrollment, path, total, completed, next };
  });
  const active = items.filter((i) => isApproved(i.enrollment.status));
  const totals = active.reduce((acc, i) => ({ total: acc.total + i.total, completed: acc.completed + i.completed }), { total: 0, completed: 0 });

  return (
    <CampusShell loading={loading} signedIn={Boolean(user)} error={error}>
      <p className="label-mono uppercase text-teal">Mi aula</p>
      <h1 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">Tu recorrido</h1>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Clases completadas" value={active.length ? totals.completed : null} />
        <Stat label="Clases pendientes" value={active.length ? totals.total - totals.completed : null} />
        <Stat label="Avance" value={totals.total ? Math.round((totals.completed / totals.total) * 100) : null} hint="Porcentaje" />
        <Stat label="Inscripciones" value={enrollments.length} />
      </div>

      <div className="mt-10 space-y-4">
        {items.length === 0 && (
          <EmptyState
            icon={BookOpen}
            title="Todavía no tienes inscripciones"
            text="Solicita tu cupo en una carrera o un curso. Cuando el equipo apruebe tu solicitud, aparecerá aquí."
            action={
              <Button asChild className="min-h-11">
                <Link to="/inscribirme">Solicitar mi cupo</Link>
              </Button>
            }
          />
        )}
        {items.map(({ enrollment, path, total, completed, next }) => {
          const approved = isApproved(enrollment.status);
          const pct = total ? Math.round((completed / total) * 100) : 0;
          return (
            <article key={enrollment.id} className="rounded-xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="label-mono uppercase text-muted-foreground">{enrollment.item_type === "program" ? "Carrera" : "Curso"}</p>
                  <h2 className="mt-1 text-lg font-bold text-foreground">{findOverride(overrides.data, enrollment.item_type, enrollment.item_slug)?.data.title ?? enrollment.item_title}</h2>
                </div>
                <StatusBadge status={approved ? "aprobado" : enrollment.status.toLowerCase().startsWith("rech") || enrollment.status === "rejected" ? "rechazado" : "pendiente"} />
              </div>
              {approved && path ? (
                <>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Avance">
                    <div className="h-full rounded-full bg-teal" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {completed} de {total} clases · {pct} %
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {next && (
                      <Button asChild className="h-auto min-h-11 max-w-full whitespace-normal py-2 text-left">
                        <Link to="/campus/$type/$slug/$classId" params={{ type: enrollment.item_type, slug: enrollment.item_slug, classId: next.id }}>
                          {completed ? "Retomar" : "Empezar"}: {next.title}
                          <ArrowRight />
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="outline" className="min-h-11">
                      <Link to="/campus/$type/$slug" params={{ type: enrollment.item_type, slug: enrollment.item_slug }}>
                        Ver módulos
                      </Link>
                    </Button>
                  </div>
                </>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">
                  {approved ? "El temario de este programa todavía no tiene clases publicadas." : "Tu solicitud está en revisión. Te avisaremos cuando se habilite el acceso."}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </CampusShell>
  );
}
