import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState, Panel, PortalHeader } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getStudentContext } from "@/components/portal/student-context";
import { ReleaseRow } from "@/components/portal/ReleaseRow";
import {
  DEMO_TODAY,
  assessmentsForCourse,
  formatDate,
  recentReleases,
  upcomingReleases,
} from "@/data/academic-demo";

export const Route = createFileRoute("/aula/agenda")({
  head: () => ({ meta: [{ title: "Calendario | NODOTECH" }] }),
  component: StudentAgendaPage,
});

function StudentAgendaPage() {
  const { slugs, courses } = getStudentContext();
  const upcoming = upcomingReleases(slugs);
  const recent = recentReleases(slugs);
  const deadlines = courses
    .filter((item) => item.enrollment.status === "en curso")
    .flatMap((item) =>
      assessmentsForCourse(item.course).map((assessment) => ({ assessment, course: item.course })),
    )
    .filter(({ assessment }) => assessment.dueDate >= DEMO_TODAY)
    .sort((a, b) => a.assessment.dueDate.localeCompare(b.assessment.dueDate))
    .slice(0, 6);

  return (
    <>
      <PortalHeader
        eyebrow="Mi aprendizaje"
        title="Calendario"
        description="Las clases son grabadas: las ves cuando quieras desde que se publican. Lo que sí tiene fecha fija son las entregas."
      />
      <div className="space-y-6">
        <Panel
          title="Fechas límite de entrega"
          description="Las entregas fuera de plazo no se califican"
          flush
        >
          {deadlines.length ? (
            <ul className="divide-y">
              {deadlines.map(({ assessment, course }) => (
                <li key={assessment.id} className="flex items-center gap-3 px-5 py-3.5">
                  <ClipboardCheck className="h-4 w-4 shrink-0 text-teal" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-primary">
                      {assessment.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{course.title}</p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-primary">
                    {formatDate(assessment.dueDate, true)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No tienes entregas próximas" />
          )}
        </Panel>
        <Panel title="Próximas clases por publicarse" flush>
          {upcoming.length ? (
            <ul className="divide-y">
              {upcoming.map((release) => (
                <ReleaseRow
                  key={release.id}
                  releaseId={release.id}
                  action={
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => notifyPreview("Aviso de publicación activado")}
                    >
                      Avisarme
                    </Button>
                  }
                />
              ))}
            </ul>
          ) : (
            <EmptyState title="No hay clases nuevas programadas" />
          )}
        </Panel>
        <Panel title="Publicadas recientemente" flush>
          <ul className="divide-y">
            {recent.map((release) => (
              <ReleaseRow
                key={release.id}
                releaseId={release.id}
                action={
                  <Button asChild size="sm" className="bg-primary text-primary-foreground">
                    <Link
                      to="/aula/cursos/$slug/clases/$lessonId"
                      params={{ slug: release.courseSlug, lessonId: release.lessonId }}
                    >
                      <PlayCircle className="h-4 w-4" />
                      Ver clase
                    </Link>
                  </Button>
                }
              />
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
