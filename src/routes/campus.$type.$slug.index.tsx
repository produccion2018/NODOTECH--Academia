import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Circle, Lock } from "lucide-react";
import { CampusShell } from "@/components/academic/CampusShell";
import { FinalStage } from "@/components/academic/FinalStage";
import { EmptyState, Stat } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useClassContent } from "@/hooks/use-class-content";
import { db, useContentOverrides } from "@/lib/admin";
import { baseCurriculum, findOverride } from "@/lib/content-overrides";
import {
  FinalProjectBrief,
  MilestoneBlock,
  ModuleExtras,
  ProgramIntro,
  useMyDeadlines,
} from "@/components/academic/ProgramExtras";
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
  useClassContent(slug);
  const override = findOverride(overrides.data, type, slug);
  const path = getLearningPath(
    type,
    slug,
    override?.data.curriculum,
  );
  const enrollment = enrollments.find((e) => e.item_type === type && e.item_slug === slug);
  const allowed = Boolean(enrollment && isApproved(enrollment.status));
  const done = new Set(progress.filter((p) => p.course_slug === slug).map((p) => p.lesson_id));

  const curriculum = override?.data.curriculum ?? baseCurriculum(type, slug);
  const deadlines = useMyDeadlines(slug).data;
  const byId = new Map((path?.classes ?? []).map((c) => [c.id, c]));
  // Módulos del temario con sus clases del recorrido. Si una clase no está en el recorrido, no se muestra.
  const curriculumModules = (curriculum?.stages ?? []).flatMap((st) => st.modules);
  const modules: { key: string; title: string; module?: (typeof curriculumModules)[number]; classes: PathClass[] }[] =
    curriculumModules.length
      ? curriculumModules.map((m) => ({
          key: m.id,
          title: m.title,
          module: m,
          classes: m.units.flatMap((u) => u.classes).flatMap((c) => byId.get(c.id) ?? []),
        }))
      : [];
  if (!modules.length || modules.every((m) => !m.classes.length)) {
    modules.length = 0;
    const grouped = new Map<string, PathClass[]>();
    for (const cls of path?.classes ?? []) grouped.set(cls.moduleTitle, [...(grouped.get(cls.moduleTitle) ?? []), cls]);
    for (const [title, classes] of grouped) modules.push({ key: title, title, classes });
  }
  let milestoneNumber = 0;
  const completed = path?.classes.filter((c) => done.has(c.id)).length ?? 0;
  const total = path?.classes.length ?? 0;
  const attempts = useQuery({
    queryKey: ["evaluation-attempts-item", user?.id, slug],
    enabled: Boolean(user),
    retry: false,
    queryFn: async () => {
      const { data, error: dbError } = await db
        .from("evaluation_attempts")
        .select("class_id,grade")
        .eq("user_id", user!.id)
        .eq("item_slug", slug);
      if (dbError) throw dbError;
      return (data ?? []) as { class_id: string; grade: number }[];
    },
  });
  const evaluations = path?.classes.filter((c) => c.evaluation) ?? [];
  const passedEvaluations = attempts.data
    ? evaluations.filter((c) =>
        attempts.data.some(
          (a) => a.class_id === c.id && Number(a.grade) >= c.evaluation!.passingGrade,
        ),
      ).length
    : null;
  const pendingActivities = path?.classes.filter((c) => c.activity && !done.has(c.id)).length ?? 0;

  return (
    <CampusShell loading={loading} signedIn={Boolean(user)} error={error}>
      <Link
        to="/campus"
        className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-teal"
      >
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
          <h1 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl">{override?.data.title ?? path.title}</h1>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
            <Stat label="Clases completadas" value={completed} />
            <Stat label="Clases pendientes" value={total - completed} />
            <Stat
              label="Avance"
              value={total ? Math.round((completed / total) * 100) : 0}
              hint="Porcentaje"
            />
            <Stat label="Actividades pendientes" value={pendingActivities} />
            <Stat
              label="Evaluaciones aprobadas"
              value={passedEvaluations}
              hint={`de ${evaluations.length}`}
            />
          </div>
          <ProgramIntro curriculum={curriculum} itemType={type} itemSlug={slug} />
          <div className="mt-10 space-y-6">
            {modules.map(({ key: moduleKey, title: moduleTitle, module, classes }, i) => (
              <div key={moduleKey} className="space-y-6">
              <section className="rounded-xl border border-border bg-card">
                <h2 className="border-b border-border px-5 py-4 text-base font-bold text-foreground">
                  <span className="label-mono mr-3 text-teal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {moduleTitle}
                </h2>
                {module && (
                  <ModuleExtras module={module} itemType={type} itemSlug={slug} deadlines={deadlines} position="start" />
                )}
                <ol className="divide-y divide-border">
                  {classes.map((cls) => (
                    <li key={cls.id}>
                      <Link
                        to="/campus/$type/$slug/$classId"
                        params={{ type, slug, classId: cls.id }}
                        className="flex min-h-12 items-center gap-3 px-5 py-3 text-sm hover:bg-muted"
                      >
                        {done.has(cls.id) ? (
                          <CheckCircle2
                            className="h-5 w-5 shrink-0 text-teal"
                            aria-label="Completada"
                          />
                        ) : (
                          <Circle
                            className="h-5 w-5 shrink-0 text-muted-foreground"
                            aria-label="Pendiente"
                          />
                        )}
                        <span className="flex-1 text-foreground">{cls.title}</span>
                        {cls.presentation && (
                          <span className="label-mono text-teal">Material previo</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ol>
                {module && (
                  <ModuleExtras module={module} itemType={type} itemSlug={slug} deadlines={deadlines} position="end" />
                )}
              </section>
              {(curriculum?.milestones ?? [])
                .filter((ms) => module && ms.moduleId === module.id)
                .map((ms) => (
                  <MilestoneBlock
                    key={ms.id}
                    milestone={ms}
                    itemType={type}
                    itemSlug={slug}
                    deadlines={deadlines}
                    number={++milestoneNumber}
                  />
                ))}
              </div>
            ))}
          </div>
          {curriculum?.finalProject && (
            <FinalProjectBrief project={curriculum.finalProject} itemType={type} itemSlug={slug} />
          )}
          <FinalStage itemSlug={slug} completed={completed} total={total} />
        </>
      )}
    </CampusShell>
  );
}
