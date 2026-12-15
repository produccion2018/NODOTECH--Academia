import { createFileRoute, Link } from "@tanstack/react-router";
import { Upload, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState, Panel, PortalHeader } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { ReleaseRow } from "@/components/portal/ReleaseRow";
import { useTeachingContext } from "@/components/portal/teacher-context";
import { lessonVideoUrl, recentReleases, upcomingReleases } from "@/data/academic-demo";

export const Route = createFileRoute("/docente/agenda")({
  head: () => ({ meta: [{ title: "Publicación de clases | Portal docente" }] }),
  component: TeacherAgendaPage,
});

function TeacherAgendaPage() {
  const { slugs } = useTeachingContext();
  const upcoming = upcomingReleases(slugs);
  const published = recentReleases(slugs);
  return (
    <>
      <PortalHeader
        eyebrow="Enseñanza"
        title="Publicación de clases"
        description="Las clases son asincrónicas: se graban con el avatar del curso y se publican en el canal de YouTube de NODOTECH en la fecha indicada."
      />
      <div className="space-y-6">
        <Panel title="Por publicarse" flush>
          {upcoming.length ? (
            <ul className="divide-y">
              {upcoming.map((release) => (
                <ReleaseRow
                  key={release.id}
                  releaseId={release.id}
                  action={
                    <>
                      <Button asChild size="sm" variant="outline">
                        <Link to="/docente/cursos/$slug" params={{ slug: release.courseSlug }}>
                          Ver curso
                        </Link>
                      </Button>
                      <Button
                        size="sm"
                        className="bg-primary text-primary-foreground"
                        onClick={() =>
                          notifyPreview("Carga del enlace de YouTube y las diapositivas")
                        }
                      >
                        <Upload className="h-4 w-4" />
                        Cargar video
                      </Button>
                    </>
                  }
                />
              ))}
            </ul>
          ) : (
            <EmptyState title="No hay clases pendientes de publicación" />
          )}
        </Panel>
        <Panel title="Publicadas" flush>
          {published.length ? (
            <ul className="divide-y">
              {published.map((release) => (
                <ReleaseRow
                  key={release.id}
                  releaseId={release.id}
                  action={
                    <Button asChild size="sm" variant="ghost">
                      <a
                        href={lessonVideoUrl(release.courseSlug, release.lessonId)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Youtube className="h-4 w-4" />
                        Ver en YouTube
                      </a>
                    </Button>
                  }
                />
              ))}
            </ul>
          ) : (
            <EmptyState title="Aún no hay clases publicadas" />
          )}
        </Panel>
      </div>
    </>
  );
}
