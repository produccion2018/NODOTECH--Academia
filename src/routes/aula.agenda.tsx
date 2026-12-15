import { createFileRoute, Link } from "@tanstack/react-router";
import { Radio, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState, Panel, PortalHeader } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getStudentContext } from "@/components/portal/student-context";
import { SessionRow } from "@/components/portal/SessionRow";
import { DEMO_TODAY, liveSessions, upcomingSessions } from "@/data/academic-demo";

export const Route = createFileRoute("/aula/agenda")({
  head: () => ({ meta: [{ title: "Próximas clases | NODOTECH" }] }),
  component: StudentAgendaPage,
});

function StudentAgendaPage() {
  const { slugs } = getStudentContext();
  const upcoming = upcomingSessions(slugs);
  const recorded = liveSessions
    .filter((session) => slugs.includes(session.courseSlug) && session.date < DEMO_TODAY)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PortalHeader
        eyebrow="Mi aprendizaje"
        title="Próximas clases"
        description="Clases en vivo programadas para tus cursos. Si no puedes asistir, la grabación queda disponible en el aula."
      />
      <div className="space-y-6">
        <Panel title="Clases en vivo programadas" flush>
          {upcoming.length ? (
            <ul className="divide-y">
              {upcoming.map((session) => (
                <SessionRow
                  key={session.id}
                  sessionId={session.id}
                  action={
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => notifyPreview("Recordatorio agregado")}
                      >
                        Recordarme
                      </Button>
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground"
                        onClick={() => notifyPreview("Acceso a la sala de la clase en vivo")}
                      >
                        <Radio className="h-4 w-4" />
                        Entrar a la clase
                      </Button>
                    </>
                  }
                />
              ))}
            </ul>
          ) : (
            <EmptyState title="No hay clases en vivo programadas" />
          )}
        </Panel>
        <Panel title="Grabaciones recientes" flush>
          <ul className="divide-y">
            {recorded.map((session) => (
              <SessionRow
                key={session.id}
                sessionId={session.id}
                action={
                  <Button asChild size="sm" variant="outline">
                    <Link
                      to="/aula/cursos/$slug/clases/$lessonId"
                      params={{ slug: session.courseSlug, lessonId: session.lessonId }}
                    >
                      <Video className="h-4 w-4" />
                      Ver grabación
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
