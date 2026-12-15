import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, ClipboardCheck, FileText, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Panel,
  PortalHeader,
  ProgressLine,
  StatStrip,
  StatusBadge,
} from "@/components/portal/PortalUi";
import {
  announcements,
  applicationItemTitle,
  applications,
  certificates,
  enrollmentProgress,
  formatDate,
  getStudentsForCourse,
  inboxMessages,
  invitations,
  students,
  submissions,
  teachers,
} from "@/data/academic-demo";
import { courses, programs } from "@/data/catalog";

export const Route = createFileRoute("/institucional/")({
  component: InstitutionalDashboard,
});

function InstitutionalDashboard() {
  const toReview = applications.filter(
    (item) =>
      item.status === "nueva" ||
      item.status === "pendiente" ||
      item.status === "requiere documentación",
  );
  const active = students.filter((item) => item.status === "activo").length;
  const unread = inboxMessages.filter((item) => !item.read);
  const reviewedCount = submissions.filter(
    (item) => item.status === "aprobada" || item.status === "requiere cambios",
  ).length;
  const waitingCount = submissions.filter(
    (item) => item.status === "entregada" || item.status === "en revisión",
  ).length;
  const topCourses = courses
    .map((course) => {
      const enrolled = getStudentsForCourse(course.slug);
      const progress = enrolled.map((student) => {
        const enrollment = student.enrollments.find((item) => item.courseSlug === course.slug);
        return enrollment ? enrollmentProgress(enrollment) : 0;
      });
      return {
        course,
        count: enrolled.length,
        progress: progress.length
          ? Math.round(progress.reduce((a, b) => a + b, 0) / progress.length)
          : 0,
      };
    })
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
  const activity = [
    {
      icon: FileText,
      text: `${applications.filter((item) => item.status === "nueva").length} solicitudes nuevas de inscripción`,
      date: "2026-12-14",
      to: "/institucional/inscripciones",
    },
    {
      icon: ClipboardCheck,
      text: `${reviewedCount} entregas corregidas por docentes y ${waitingCount} esperando corrección`,
      date: "2026-12-14",
      to: "/institucional/calificaciones",
    },
    {
      icon: KeyRound,
      text: `${invitations.filter((item) => item.status === "enviada").length} invitaciones de acceso sin activar`,
      date: "2026-12-12",
      to: "/institucional/accesos",
    },
    {
      icon: Award,
      text: `${certificates.filter((item) => item.status === "en preparación").length} certificado en preparación`,
      date: "2026-12-05",
      to: "/institucional/certificados",
    },
  ];

  return (
    <>
      <PortalHeader
        eyebrow="Portal institucional"
        title="Dashboard institucional"
        description="Estado general de la comunidad académica de NODOTECH."
        actions={
          <Button asChild className="bg-primary text-primary-foreground">
            <Link to="/institucional/inscripciones">Revisar inscripciones</Link>
          </Button>
        }
      />
      <StatStrip
        items={[
          { label: "Estudiantes activos", value: active, hint: `${students.length} registrados` },
          { label: "Inscripciones recibidas", value: applications.length, hint: "Últimos 45 días" },
          { label: "Pendientes", value: toReview.length },
          { label: "Docentes", value: teachers.length },
          { label: "Programas publicados", value: programs.length },
          { label: "Cursos disponibles", value: courses.length },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr]">
        <div className="space-y-6">
          <Panel
            title="Inscripciones por revisar"
            action={{ to: "/institucional/inscripciones", label: "Ver todas" }}
            flush
          >
            <ul className="divide-y">
              {toReview.map((item) => (
                <li key={item.id}>
                  <Link
                    to="/institucional/inscripciones/$id"
                    params={{ id: item.id }}
                    className="flex items-center gap-4 px-5 py-3.5 transition hover:bg-mist/50"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-primary">{item.name}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {applicationItemTitle(item)} · {formatDate(item.createdAt)}
                      </p>
                    </div>
                    <StatusBadge status={item.status} />
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Cursos con más estudiantes"
            action={{ to: "/institucional/academico", label: "Oferta académica" }}
            flush
          >
            <ul className="divide-y">
              {topCourses.map(({ course, count, progress }) => (
                <li
                  key={course.slug}
                  className="grid gap-2 px-5 py-3.5 sm:grid-cols-[1fr_5rem_11rem] sm:items-center"
                >
                  <Link
                    to="/institucional/academico/$slug"
                    params={{ slug: course.slug }}
                    className="text-sm font-semibold text-primary hover:text-teal"
                  >
                    {course.title}
                  </Link>
                  <span className="text-xs text-muted-foreground">
                    {count} {count === 1 ? "estudiante" : "estudiantes"}
                  </span>
                  <ProgressLine value={progress} />
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Actividad académica" flush>
            <ul className="divide-y">
              {activity.map((item) => (
                <li key={item.text}>
                  <Link to={item.to} className="flex gap-3 px-5 py-3.5 transition hover:bg-mist/50">
                    <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span className="min-w-0">
                      <span className="block text-sm text-foreground">{item.text}</span>
                      <span className="text-xs text-muted-foreground">{formatDate(item.date)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel
            title="Avisos institucionales"
            action={{ to: "/institucional/comunicaciones", label: "Gestionar" }}
            flush
          >
            <ul className="divide-y">
              {announcements
                .filter((item) => item.audience === "institucional")
                .map((item) => (
                  <li key={item.id} className="px-5 py-3.5">
                    <p className="text-sm font-semibold text-primary">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.author} · {formatDate(item.date)}
                    </p>
                  </li>
                ))}
            </ul>
          </Panel>
          <Panel
            title="Mensajes sin leer"
            action={{ to: "/institucional/comunicaciones", label: "Bandeja" }}
            flush
          >
            <ul className="divide-y">
              {unread.map((item) => (
                <li key={item.id} className="px-5 py-3.5">
                  <p className="text-sm font-semibold text-primary">{item.subject}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.from} · {formatDate(item.date)}
                  </p>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Programas con estudiantes:{" "}
        {
          [...new Set(students.flatMap((item) => (item.programSlug ? [item.programSlug] : [])))]
            .length
        }{" "}
        de {programs.length}. Cursos sin estudiantes inscritos:{" "}
        {courses
          .filter((course) => !getStudentsForCourse(course.slug).length)
          .map((course) => course.title)
          .join(", ")}
        .
      </p>
    </>
  );
}
