import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FilterPills,
  Panel,
  PortalHeader,
  ProgressLine,
  StatStrip,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { getStudentContext } from "@/components/portal/student-context";
import {
  attendanceFor,
  attendancePercent,
  attendanceRules,
  averageGrade,
  completedLessonIds,
  flattenLessons,
  formatDate,
  formatGrade,
  moduleProgress,
  PASSING_GRADE,
  shifts,
  studentShift,
} from "@/data/academic-demo";

export const Route = createFileRoute("/aula/progreso")({
  head: () => ({ meta: [{ title: "Seguimiento académico | NODOTECH" }] }),
  component: StudentProgressPage,
});

function StudentProgressPage() {
  const { courses, work, student } = getStudentContext();
  const [slug, setSlug] = useState(courses[0]?.course.slug ?? "");
  const item = courses.find((entry) => entry.course.slug === slug);
  if (!item) return null;
  const completed = completedLessonIds(item.enrollment);
  const total = flattenLessons(item.course).length;
  const courseWork = work.filter((entry) => entry.course.slug === slug);
  const delivered = courseWork.filter(
    (entry) => entry.submission && entry.submission.status !== "pendiente",
  );
  const evaluations = courseWork.filter(
    (entry) => entry.assessment.kind === "evaluación" && entry.submission?.status === "aprobada",
  );
  const graded = courseWork.filter((entry) => typeof entry.submission?.grade === "number");
  const average = averageGrade(
    courseWork.flatMap((entry) => (entry.submission ? [entry.submission] : [])),
  );
  const feedback = courseWork.filter((entry) => entry.submission?.feedback);
  const attendance = attendanceFor(student?.id ?? "", slug);
  const attendanceRate = attendancePercent(attendance);
  const shift = studentShift(student?.id ?? "");
  const approval = item.enrollment.status === "finalizado" ? "aprobado" : item.enrollment.status;

  return (
    <>
      <PortalHeader
        eyebrow="Mi aprendizaje"
        title="Seguimiento académico"
        description="Tu avance por curso y por módulo, las entregas realizadas y las observaciones de tus docentes."
      />
      <FilterPills
        value={slug}
        onChange={setSlug}
        options={courses.map((entry) => ({ value: entry.course.slug, label: entry.course.title }))}
      />

      <div className="mt-6">
        <StatStrip
          items={[
            {
              label: "Clases completadas",
              value: `${completed.size}/${total}`,
              hint: `${total - completed.size} pendientes`,
            },
            {
              label: "Asistencia",
              value: `${attendanceRate}%`,
              hint: `Mínimo ${attendanceRules.minimumPercent}% para el certificado`,
            },
            { label: "Actividades entregadas", value: delivered.length },
            { label: "Evaluaciones aprobadas", value: evaluations.length },
            {
              label: "Promedio",
              value: formatGrade(average),
              hint: `Aprueba con ${PASSING_GRADE.toFixed(1)}`,
            },
            { label: "Estado", value: <StatusBadge status={approval} className="mt-1 text-sm" /> },
          ]}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Panel title="Progreso por módulo">
          <ProgressLine value={item.progress} />
          <ul className="mt-5 space-y-4">
            {moduleProgress(item.course, completed).map(
              ({ module, done, total: count, percent }, index) => (
                <li key={module.id}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-primary">
                      Módulo {index + 1}. {module.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {done}/{count}
                    </span>
                  </div>
                  <ProgressLine value={percent} showLabel={false} className="mt-2" />
                </li>
              ),
            )}
          </ul>
        </Panel>

        <Panel title="Observaciones del docente" flush>
          {feedback.length ? (
            <ul className="divide-y">
              {feedback.map(({ assessment, submission }) => (
                <li key={assessment.id} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-primary">{assessment.title}</p>
                    <span className="font-heading font-extrabold tabular-nums text-primary">
                      {formatGrade(submission?.grade)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {submission?.feedback}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{submission?.reviewedBy}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-4 text-sm text-muted-foreground">
              Aún no hay observaciones para este curso.
            </p>
          )}
        </Panel>
      </div>

      <Panel
        title="Asistencia"
        description={`Turno ${shift.toLowerCase()}: las clases se habilitan a las ${shifts[shift]}. Presente si te conectas y respondes el cuestionario dentro de las ${attendanceRules.windowHours} horas siguientes.`}
        className="mt-6"
        flush
      >
        {attendance.length ? (
          <ul className="divide-y">
            {attendance.map((entry) => (
              <li
                key={entry.lessonId}
                className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm"
              >
                <span className="w-24 shrink-0 text-xs text-muted-foreground">
                  {formatDate(entry.date)}
                </span>
                <span className="min-w-0 flex-1">{entry.title}</span>
                <span className="text-xs text-muted-foreground">
                  {entry.connectedAt ? `Conexión ${entry.connectedAt}` : "Sin conexión"}
                </span>
                <StatusBadge status={entry.mark} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-4 text-sm text-muted-foreground">
            La asistencia se registra desde la primera clase habilitada.
          </p>
        )}
      </Panel>

      <Panel title="Calificaciones" className="mt-6" flush>
        <Table>
          <TableHeader>
            <TableRow className="bg-mist/60 hover:bg-mist/60">
              <TableHead>Actividad</TableHead>
              <TableHead className="hidden sm:table-cell">Tipo</TableHead>
              <TableHead className="hidden md:table-cell">Entregada</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Nota</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(graded.length ? graded : courseWork).map(({ assessment, submission }) => (
              <TableRow key={assessment.id}>
                <TableCell className="font-medium text-primary">{assessment.title}</TableCell>
                <TableCell className="hidden capitalize text-muted-foreground sm:table-cell">
                  {assessment.kind}
                </TableCell>
                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {submission?.submittedAt ? formatDate(submission.submittedAt) : "—"}
                </TableCell>
                <TableCell>
                  <StatusBadge status={submission?.status ?? "pendiente"} />
                </TableCell>
                <TableCell className="text-right font-semibold tabular-nums text-primary">
                  {formatGrade(submission?.grade)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
    </>
  );
}
