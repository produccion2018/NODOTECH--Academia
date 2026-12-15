import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  PlayCircle,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Panel,
  PortalHeader,
  ProgressLine,
  StatStrip,
  StatusBadge,
  EmptyState,
} from "@/components/portal/PortalUi";
import { getStudentContext } from "@/components/portal/student-context";
import {
  announcementsFor,
  averageGrade,
  findLesson,
  formatDate,
  formatGrade,
  upcomingSessions,
} from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

export const Route = createFileRoute("/aula/")({
  component: StudentDashboard,
});

function StudentDashboard() {
  const { student, courses, slugs, submissions, work } = getStudentContext();
  const active = courses.filter((item) => item.enrollment.status === "en curso");
  const pending = work.filter(
    (item) =>
      item.submission?.status === "pendiente" || item.submission?.status === "requiere cambios",
  );
  const graded = work
    .filter((item) => typeof item.submission?.grade === "number")
    .slice(-4)
    .reverse();
  const sessions = upcomingSessions(slugs).slice(0, 4);
  const notices = announcementsFor(slugs).slice(0, 3);
  const average = averageGrade(submissions);
  const overall = courses.length
    ? Math.round(courses.reduce((sum, item) => sum + item.progress, 0) / courses.length)
    : 0;
  const resume = active[0];
  const firstName = student?.name.split(" ")[0] ?? "";

  return (
    <>
      <PortalHeader
        eyebrow="Portal del estudiante"
        title={`Hola, ${firstName}. Sigamos aprendiendo.`}
        description="Aquí tienes tus cursos, las próximas clases y lo que tienes pendiente esta semana."
        actions={
          resume?.nextLessonId && (
            <Button asChild className="bg-primary text-primary-foreground">
              <Link
                to="/aula/cursos/$slug/clases/$lessonId"
                params={{ slug: resume.course.slug, lessonId: resume.nextLessonId }}
              >
                Continuar aprendiendo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )
        }
      />

      <StatStrip
        items={[
          {
            label: "Cursos activos",
            value: active.length,
            hint: `${courses.length} inscritos en total`,
          },
          { label: "Progreso general", value: `${overall}%` },
          { label: "Actividades pendientes", value: pending.length },
          { label: "Promedio de notas", value: formatGrade(average), hint: "Escala de 0.0 a 5.0" },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr]">
        <div className="space-y-6">
          <Panel
            title="Mis cursos"
            description="Retoma desde la próxima clase pendiente"
            action={{ to: "/aula/cursos", label: "Ver todos" }}
            flush
          >
            <ul className="divide-y">
              {courses.map((item) => (
                <li
                  key={item.course.slug}
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.course.image}
                    alt=""
                    className="hidden h-14 w-20 shrink-0 rounded-lg object-cover sm:block"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to="/aula/cursos/$slug"
                        params={{ slug: item.course.slug }}
                        className="font-bold text-primary hover:text-teal"
                      >
                        {item.course.title}
                      </Link>
                      <StatusBadge status={item.enrollment.status} />
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Docente: {item.teacherName}
                      {item.nextLessonTitle ? ` · Próxima clase: ${item.nextLessonTitle}` : ""}
                    </p>
                    <ProgressLine value={item.progress} className="mt-2 max-w-sm" />
                  </div>
                  <Button asChild variant="outline" size="sm" className="shrink-0">
                    <Link to="/aula/cursos/$slug" params={{ slug: item.course.slug }}>
                      Entrar al aula
                    </Link>
                  </Button>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Actividades pendientes"
            action={{ to: "/aula/entregas", label: "Ir a entregas" }}
            flush
          >
            {pending.length ? (
              <ul className="divide-y">
                {pending.map(({ assessment, course, submission }) => (
                  <li key={assessment.id} className="flex items-center gap-4 px-5 py-3.5">
                    <ClipboardCheck className="h-4 w-4 shrink-0 text-teal" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-primary">
                        {assessment.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {course.title} · vence {formatDate(assessment.dueDate)}
                      </p>
                    </div>
                    {submission && <StatusBadge status={submission.status} />}
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="Estás al día"
                description="No tienes actividades pendientes por ahora."
              />
            )}
          </Panel>

          <Panel
            title="Últimas calificaciones"
            action={{ to: "/aula/progreso", label: "Ver seguimiento" }}
            flush
          >
            <ul className="divide-y">
              {graded.map(({ assessment, course, submission }) => (
                <li key={assessment.id} className="flex items-center gap-4 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-primary">
                      {assessment.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {course.title} · corregida por {submission?.reviewedBy}
                    </p>
                  </div>
                  <span className="font-heading text-lg font-extrabold tabular-nums text-primary">
                    {formatGrade(submission?.grade)}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel
            title="Próximas clases en vivo"
            action={{ to: "/aula/agenda", label: "Agenda" }}
            flush
          >
            <ul className="divide-y">
              {sessions.map((session) => {
                const lesson = findLesson(session.courseSlug, session.lessonId);
                return (
                  <li key={session.id} className="flex gap-4 px-5 py-3.5">
                    <div className="w-12 shrink-0 text-center">
                      <p className="text-[0.65rem] font-bold uppercase text-teal">
                        {formatDate(session.date, true).split(" ")[0]}
                      </p>
                      <p className="font-heading text-xl font-extrabold leading-none text-primary">
                        {session.date.slice(8)}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-primary">
                        {lesson?.lesson.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {getCourse(session.courseSlug)?.title} · {session.start} a {session.end}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title="Avisos" action={{ to: "/aula/avisos", label: "Ver todos" }} flush>
            <ul className="divide-y">
              {notices.map((notice) => (
                <li key={notice.id} className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-primary">{notice.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {notice.author} · {formatDate(notice.date)}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Accesos rápidos">
            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                { to: "/aula/cursos", label: "Mis cursos", icon: BookOpen },
                { to: "/aula/agenda", label: "Agenda", icon: CalendarDays },
                { to: "/aula/progreso", label: "Mi progreso", icon: BarChart3 },
                { to: "/aula/perfil", label: "Mi perfil", icon: UserRound },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-primary transition hover:bg-mist"
                >
                  <item.icon className="h-4 w-4 text-teal" />
                  {item.label}
                </Link>
              ))}
            </div>
            {resume?.nextLessonId && (
              <Link
                to="/aula/cursos/$slug/clases/$lessonId"
                params={{ slug: resume.course.slug, lessonId: resume.nextLessonId }}
                className="mt-3 flex items-center gap-2 rounded-lg bg-mist px-3 py-2.5 text-sm font-semibold text-primary hover:text-teal"
              >
                <PlayCircle className="h-4 w-4 text-teal" />
                Retomar {resume.course.title}
              </Link>
            )}
          </Panel>
        </div>
      </div>
    </>
  );
}
