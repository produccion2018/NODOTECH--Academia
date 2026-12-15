import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, PortalHeader, ProgressLine } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import {
  applications,
  enrollmentProgress,
  getStudentsForCourse,
  studentAverageProgress,
  students,
  submissions,
  type ApplicationStatus,
} from "@/data/academic-demo";
import { courses, programs } from "@/data/catalog";

export const Route = createFileRoute("/institucional/reportes")({
  head: () => ({ meta: [{ title: "Reportes académicos | Portal institucional" }] }),
  component: ReportsPage,
});

function BarList({ rows }: { rows: Array<{ label: string; value: number }> }) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[minmax(0,10rem)_1fr_2rem] items-center gap-3 text-sm"
        >
          <span className="truncate text-muted-foreground">{row.label}</span>
          <span className="h-2 overflow-hidden rounded-full bg-mist">
            <span
              className="block h-full rounded-full bg-primary"
              style={{ width: `${(row.value / max) * 100}%` }}
            />
          </span>
          <span className="text-right font-semibold tabular-nums text-primary">{row.value}</span>
        </li>
      ))}
    </ul>
  );
}

function ReportsPage() {
  const statuses: ApplicationStatus[] = [
    "nueva",
    "pendiente",
    "requiere documentación",
    "aprobada",
    "rechazada",
  ];
  const byProgram = programs.map((program) => ({
    label: program.shortTitle,
    value: students.filter((student) => student.programSlug === program.slug).length,
  }));
  const courseProgress = courses
    .map((course) => {
      const enrolled = getStudentsForCourse(course.slug);
      const values = enrolled.map((student) =>
        enrollmentProgress(
          student.enrollments.find((item) => item.courseSlug === course.slug) ?? {
            courseSlug: course.slug,
            completedLessons: 0,
            status: "por iniciar",
            startedAt: "",
          },
        ),
      );
      return {
        course,
        count: enrolled.length,
        progress: values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : 0,
      };
    })
    .filter((item) => item.count > 0);
  const reviewed = submissions.filter(
    (item) => item.status === "aprobada" || item.status === "requiere cambios",
  );
  const approvalRate = reviewed.length
    ? Math.round(
        (submissions.filter((item) => item.status === "aprobada").length / reviewed.length) * 100,
      )
    : 0;
  const general = Math.round(
    students.reduce((sum, item) => sum + studentAverageProgress(item), 0) / students.length,
  );

  return (
    <>
      <PortalHeader
        eyebrow="Institución"
        title="Reportes académicos"
        description="Indicadores de inscripción, avance y rendimiento con los datos de demostración."
        actions={
          <Button variant="outline" onClick={() => notifyPreview("Exportación del reporte")}>
            <Download className="h-4 w-4" />
            Exportar
          </Button>
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="Inscripciones por estado">
          <BarList
            rows={statuses.map((status) => ({
              label: status.charAt(0).toUpperCase() + status.slice(1),
              value: applications.filter((item) => item.status === status).length,
            }))}
          />
        </Panel>
        <Panel title="Estudiantes por programa">
          <BarList rows={byProgram} />
        </Panel>
        <Panel title="Avance promedio por curso" flush className="lg:col-span-2">
          <ul className="divide-y">
            {courseProgress.map(({ course, count, progress }) => (
              <li
                key={course.slug}
                className="grid gap-2 px-5 py-3 sm:grid-cols-[1fr_7rem_14rem] sm:items-center"
              >
                <span className="text-sm font-semibold text-primary">{course.title}</span>
                <span className="text-xs text-muted-foreground">
                  {count} {count === 1 ? "estudiante" : "estudiantes"}
                </span>
                <ProgressLine value={progress} />
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Rendimiento">
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-xs text-muted-foreground">Avance promedio general</dt>
              <dd className="mt-1 font-heading text-2xl font-extrabold text-primary">{general}%</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Entregas aprobadas al primer intento
              </dt>
              <dd className="mt-1 font-heading text-2xl font-extrabold text-primary">
                {approvalRate}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Entregas corregidas</dt>
              <dd className="mt-1 font-heading text-2xl font-extrabold text-primary">
                {reviewed.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Esperando corrección</dt>
              <dd className="mt-1 font-heading text-2xl font-extrabold text-primary">
                {
                  submissions.filter(
                    (item) => item.status === "entregada" || item.status === "en revisión",
                  ).length
                }
              </dd>
            </div>
          </dl>
        </Panel>
        <Panel title="Estado de estudiantes">
          <BarList
            rows={(["activo", "pendiente de activación", "inactivo"] as const).map((status) => ({
              label: status.charAt(0).toUpperCase() + status.slice(1),
              value: students.filter((item) => item.status === status).length,
            }))}
          />
        </Panel>
      </div>
    </>
  );
}
