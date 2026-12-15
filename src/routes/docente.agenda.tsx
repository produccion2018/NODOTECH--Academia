import { createFileRoute, Link } from "@tanstack/react-router";
import { Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState, Panel, PortalHeader } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { SessionRow } from "@/components/portal/SessionRow";
import { getTeacherContext } from "@/components/portal/teacher-context";
import { DEMO_TODAY, liveSessions, upcomingSessions } from "@/data/academic-demo";

export const Route = createFileRoute("/docente/agenda")({
  head: () => ({ meta: [{ title: "Próximas clases | Portal docente" }] }),
  component: TeacherAgendaPage,
});

function TeacherAgendaPage() {
  const { slugs } = getTeacherContext();
  const upcoming = upcomingSessions(slugs);
  const past = liveSessions.filter(
    (session) => slugs.includes(session.courseSlug) && session.date < DEMO_TODAY,
  );
  return (
    <>
      <PortalHeader
        eyebrow="Enseñanza"
        title="Próximas clases"
        description="Clases en vivo programadas en tus cursos y grabaciones de las clases anteriores."
      />
      <div className="space-y-6">
        <Panel title="Clases programadas" flush>
          {upcoming.length ? (
            <ul className="divide-y">
              {upcoming.map((session) => (
                <SessionRow
                  key={session.id}
                  sessionId={session.id}
                  action={
                    <>
                      <Button asChild size="sm" variant="outline">
                        <Link to="/docente/cursos/$slug" params={{ slug: session.courseSlug }}>
                          Preparar
                        </Link>
                      </Button>
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground"
                        onClick={() => notifyPreview("Inicio de la clase en vivo")}
                      >
                        <Radio className="h-4 w-4" />
                        Iniciar clase
                      </Button>
                    </>
                  }
                />
              ))}
            </ul>
          ) : (
            <EmptyState title="Sin clases programadas" />
          )}
        </Panel>
        <Panel title="Clases dictadas" flush>
          <ul className="divide-y">
            {past.map((session) => (
              <SessionRow
                key={session.id}
                sessionId={session.id}
                action={
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => notifyPreview("Carga de la grabación")}
                  >
                    {session.recorded ? "Reemplazar grabación" : "Subir grabación"}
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
