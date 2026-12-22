import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Circle, Lock } from "lucide-react";
import { CampusShell } from "@/components/academic/CampusShell";
import { EmptyState, Stat } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { useContentOverrides } from "@/lib/admin";
import { findOverride } from "@/lib/content-overrides";
import { useCampus } from "@/lib/campus";
import { getLearningPath, isApproved, type PathClass } from "@/lib/learning-path";

export const Route = createFileRoute("/campus/$type/$slug/")({
  head: () => ({ meta: [{ title: "Módulos | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: CampusItem,
});

function CampusItem() {
  const { type, slug } = Route.useParams();
  const { user, loading, error, enrollments, progress } = useCampus();
  const overrides = useContentOverrides();
  const path = getLearningPath(type, slug, findOverride(overrides.data, type, slug)?.data.curriculum);
  const enrollment = enrollments.find((e) => e.item_type === type && e.item_slug === slug);
  const allowed = Boolean(enrollment && isApproved(enrollment.status));
  const done = new Set(progress.filter((p) => p.course_slug === slug).map((p) => p.lesson_id));

  const modules = new Map<string, PathClass[]>();
  for (const cls of path?.classes ?? []) modules.set(cls.moduleTitle, [...(modules.get(cls.moduleTitle) ?? []), cls]);
  const completed = path?.classes.filter((c) => done.has(c.id)).length ?? 0;
  const total = path?.classes.length ?? 0;
  const pendingActivities = path?.classes.filter((c) => c.activity && !done.has(c.id)).length ?? 0;

  return (
    <CampusShell loading={loading} signedIn={Boolean(user)} error={error}>
      <Link to="/campus" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-teal">
        <ArrowLeft className="h-4 w-4" /> Mi aula
      </Link>
      {!path || !allowed ? (
        <EmptyState
          icon={Lock}
          title="No tienes acceso a este programa"
          text="Solo puedes entrar a las carreras y cursos en los que tu inscripción fue aprobada."
          action={
            <Button asChild className="min-h-11">
              <Link to="/campus">Volver a mi aula</Link>
            </Button>
          }
        />
      ) : (
        <>
          <h1 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">{path.title}</h1>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat label="Clases completadas" value={completed} />
            <Stat label="Clases pendientes" value={total - completed} />
            <Stat label="Avance" value={total ? Math.round((completed / total) * 100) : 0} hint="Porcentaje" />
            <Stat label="Actividades pendientes" value={pendingActivities} />
          </div>
          <div className="mt-10 space-y-6">
            {[...modules.entries()].map(([moduleTitle, classes], i) => (
              <section key={moduleTitle} className="rounded-xl border border-border bg-card">
                <h2 className="border-b border-border px-5 py-4 text-base font-bold text-foreground">
                  <span className="label-mono mr-3 text-teal">{String(i + 1).padStart(2, "0")}</span>
                  {moduleTitle}
                </h2>
                <ol className="divide-y divide-border">
                  {classes.map((cls) => (
                    <li key={cls.id}>
                      <Link
                        to="/campus/$type/$slug/$classId"
                        params={{ type, slug, classId: cls.id }}
                        className="flex min-h-12 items-center gap-3 px-5 py-3 text-sm hover:bg-muted"
                      >
                        {done.has(cls.id) ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-teal" aria-label="Completada" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-muted-foreground" aria-label="Pendiente" />
                        )}
                        <span className="flex-1 text-foreground">{cls.title}</span>
                        {cls.presentation && <span className="label-mono text-teal">Material previo</span>}
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </>
      )}
    </CampusShell>
  );
}
