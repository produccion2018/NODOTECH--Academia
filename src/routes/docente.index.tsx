import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  EmptyState,
  Panel,
  PersonAvatar,
  PortalHeader,
  ProgressLine,
  StatStrip,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { useTeachingContext } from "@/components/portal/teacher-context";
import {
  announcements,
  findLesson,
  formatDate,
  inboxMessages,
  upcomingReleases,
} from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

export const Route = createFileRoute("/docente/")({
  component: TeacherDashboard,
});

function TeacherDashboard() {
  const { admin, avatars, roster, slugs, toReview, studentCount, reviews } = useTeachingContext();
  const sessions = upcomingReleases(slugs);
  const avatarNames = avatars.map((avatar) => avatar.name);
  const next = sessions[0];
  const sentNotices = announcements.filter((item) => avatarNames.includes(item.author)).slice(0, 3);
  const messages = inboxMessages.filter((item) => item.channel === "estudiante").slice(0, 2);
  const needsChanges = reviews.filter(
    (item) => item.submission.status === "requiere cambios",
  ).length;

  return (
    <>
      <PortalHeader
        eyebrow="Portal docente"
        title={`Hola, ${admin?.name.split(" ")[0] ?? "equipo"}.`}
        description={`Tu espacio académico: cursos que graban tus avatares (${avatarNames.join(", ") || "sin avatares asignados"}), entregas por corregir y clases por publicarse.`}
        actions={
          <Button asChild className="bg-primary text-primary-foreground">
            <Link to="/docente/entregas">
              Corregir entregas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />
      <StatStrip
        items={[
          { label: "Cursos asignados", value: roster.length },
          { label: "Estudiantes a cargo", value: studentCount },
          {
            label: "Entregas por corregir",
            value: toReview.length,
            hint: `${needsChanges} con cambios solicitados`,
          },
          {
            label: "Próxima publicación",
            value: next ? formatDate(next.date).split(" ").slice(0, 2).join(" ") : "—",
            hint: next ? (getCourse(next.courseSlug)?.title ?? "") : "Sin clases pendientes",
          },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr]">
        <div className="space-y-6">
          <Panel
            title="Entregas recibidas"
            description="Pendientes de corrección, de la más reciente a la más antigua"
            action={{ to: "/docente/entregas", label: "Ver todas" }}
            flush
          >
            {toReview.length ? (
              <ul className="divide-y">
                {toReview.slice(0, 6).map(({ submission, assessment, course, student }) => (
                  <li key={submission.id} className="flex items-center gap-3 px-5 py-3.5">
                    <PersonAvatar name={student.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-primary">
                        {assessment.title}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {student.name} · {course.title}
                        {submission.submittedAt ? ` · ${formatDate(submission.submittedAt)}` : ""}
                      </p>
                    </div>
                    <StatusBadge status={submission.status} className="hidden sm:inline-flex" />
                    <Button asChild size="sm" variant="outline">
                      <Link to="/docente/entregas/$id" params={{ id: submission.id }}>
                        Revisar
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="No hay entregas pendientes" />
            )}
          </Panel>

          <Panel
            title="Cursos asignados"
            action={{ to: "/docente/cursos", label: "Gestionar cursos" }}
            flush
          >
            <ul className="divide-y">
              {roster.map(({ course, students, averageProgress }) => (
                <li
                  key={course.slug}
                  className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_12rem] sm:items-center"
                >
                  <div>
                    <Link
                      to="/docente/cursos/$slug"
                      params={{ slug: course.slug }}
                      className="font-bold text-primary hover:text-teal"
                    >
                      {course.title}
                    </Link>
                    <p className="text-xs text-muted-foreground">
                      {students.length} {students.length === 1 ? "estudiante" : "estudiantes"} ·{" "}
                      {course.modules.length} módulos
                    </p>
                  </div>
                  <div>
                    <p className="mb-1 text-[0.7rem] text-muted-foreground">Progreso promedio</p>
                    <ProgressLine value={averageProgress} />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel
            title="Clases por publicarse"
            action={{ to: "/docente/agenda", label: "Publicación" }}
            flush
          >
            {sessions.length ? (
              <ul className="divide-y">
                {sessions.slice(0, 4).map((session) => (
                  <li key={session.id} className="px-5 py-3.5">
                    <p className="text-sm font-semibold text-primary">
                      {findLesson(session.courseSlug, session.lessonId)?.lesson.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Se publica el {formatDate(session.date, true)} ·{" "}
                      {getCourse(session.courseSlug)?.title}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="Sin clases pendientes de publicación" />
            )}
          </Panel>
          <Panel
            title="Comunicaciones"
            action={{ to: "/docente/comunicaciones", label: "Abrir" }}
            flush
          >
            <ul className="divide-y">
              {messages.map((message) => (
                <li key={message.id} className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-primary">{message.subject}</p>
                  <p className="text-xs text-muted-foreground">
                    De {message.from} · {formatDate(message.date)}
                  </p>
                </li>
              ))}
              {sentNotices.map((notice) => (
                <li key={notice.id} className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-primary">{notice.title}</p>
                  <p className="text-xs text-muted-foreground">
                    Aviso publicado · {getCourse(notice.courseSlug ?? "")?.title} ·{" "}
                    {formatDate(notice.date)}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
