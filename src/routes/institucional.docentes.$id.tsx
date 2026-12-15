import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  DetailList,
  Panel,
  PersonAvatar,
  PortalHeader,
  StatStrip,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { getTeacherContext } from "@/components/portal/teacher-context";
import {
  classReleases,
  findLesson,
  formatDate,
  getAdmin,
  getTeacher,
  isReleased,
} from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

export const Route = createFileRoute("/institucional/docentes/$id")({
  loader: ({ params }) => {
    if (!getTeacher(params.id)) throw notFound();
    return { id: params.id };
  },
  head: () => ({ meta: [{ title: "Perfil docente | Portal institucional" }] }),
  component: TeacherProfilePage,
});

function TeacherProfilePage() {
  const { id } = Route.useLoaderData();
  const { teacher, roster, reviews, toReview, studentCount, slugs } = getTeacherContext(id);
  if (!teacher) return null;
  const reviewed = reviews.filter(
    (item) =>
      item.submission.status === "aprobada" || item.submission.status === "requiere cambios",
  );
  const sessions = classReleases
    .filter((release) => slugs.includes(release.courseSlug))
    .sort((a, b) => b.date.localeCompare(a.date));
  const owner = teacher.adminId ? getAdmin(teacher.adminId) : undefined;

  return (
    <>
      <PortalHeader
        back={{ to: "/institucional/docentes", label: "Docentes" }}
        eyebrow="Perfil docente"
        title={teacher.name}
        description={teacher.specialty}
        actions={<StatusBadge status={teacher.status} className="text-sm" />}
      />
      <StatStrip
        items={[
          { label: "Cursos asignados", value: roster.length },
          { label: "Estudiantes a cargo", value: studentCount },
          { label: "Entregas corregidas", value: reviewed.length },
          { label: "Por corregir", value: toReview.length },
        ]}
      />
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Panel title="Cursos asignados" flush>
            {roster.length ? (
              <ul className="divide-y">
                {roster.map(({ course, students, averageProgress }) => (
                  <li
                    key={course.slug}
                    className="flex items-center justify-between gap-3 px-5 py-3.5"
                  >
                    <Link
                      to="/institucional/academico/$slug"
                      params={{ slug: course.slug }}
                      className="font-semibold text-primary hover:text-teal"
                    >
                      {course.title}
                    </Link>
                    <span className="text-xs text-muted-foreground">
                      {students.length} {students.length === 1 ? "estudiante" : "estudiantes"} ·{" "}
                      {averageProgress}% de avance
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-4 text-sm text-muted-foreground">
                Este docente todavía no tiene cursos asignados.
              </p>
            )}
          </Panel>
          <Panel title="Clases grabadas" flush>
            {sessions.length ? (
              <ul className="divide-y">
                {sessions.map((session) => (
                  <li key={session.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                    <span className="w-24 shrink-0 text-xs text-muted-foreground">
                      {formatDate(session.date)}
                    </span>
                    <span className="w-20 shrink-0 text-xs text-muted-foreground">
                      {isReleased(session) ? "Publicada" : "Programada"}
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      {findLesson(session.courseSlug, session.lessonId)?.lesson.title}
                    </span>
                    <span className="hidden text-xs text-muted-foreground sm:inline">
                      {getCourse(session.courseSlug)?.title}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-4 text-sm text-muted-foreground">Sin clases grabadas.</p>
            )}
          </Panel>
        </div>
        <Panel title="Datos del docente" className="h-fit">
          <div className="mb-5 flex items-center gap-3">
            <PersonAvatar name={teacher.name} size="lg" />
            <div>
              <p className="font-bold text-primary">{teacher.name}</p>
              <p className="text-xs text-teal">Avatar del equipo NODOTECH</p>
            </div>
          </div>
          <DetailList
            columns={1}
            items={[
              { label: "Correo", value: teacher.email },
              { label: "Especialidad", value: teacher.specialty },
              { label: "Lo graba", value: owner?.name ?? "Sin asignar" },
              {
                label: "Actividad académica",
                value: `${reviewed.length} correcciones registradas`,
              },
            ]}
          />
        </Panel>
      </div>
    </>
  );
}
