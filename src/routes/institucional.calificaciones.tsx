import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState, PortalHeader, StatStrip, StatusBadge } from "@/components/portal/PortalUi";
import {
  assessmentsForCourse,
  averageGrade,
  enrollmentProgress,
  formatGrade,
  getAssessment,
  getStudentsForCourse,
  PASSING_GRADE,
  submissionsForStudent,
} from "@/data/academic-demo";
import { courses } from "@/data/catalog";

export const Route = createFileRoute("/institucional/calificaciones")({
  head: () => ({ meta: [{ title: "Calificaciones | Portal institucional" }] }),
  component: GradesPage,
});

function GradesPage() {
  const withStudents = courses.filter((course) => getStudentsForCourse(course.slug).length > 0);
  const [slug, setSlug] = useState(withStudents[0]?.slug ?? "");
  const course = courses.find((item) => item.slug === slug);
  const rows = getStudentsForCourse(slug).map((student) => {
    const own = submissionsForStudent(student.id, slug);
    const enrollment = student.enrollments.find((item) => item.courseSlug === slug);
    const byKind = (kind: string) =>
      averageGrade(own.filter((item) => getAssessment(item.assessmentId)?.kind === kind));
    const average = averageGrade(own);
    const result =
      enrollment?.status === "finalizado"
        ? (average ?? 0) >= PASSING_GRADE
          ? "aprobado"
          : "no aprobado"
        : (enrollment?.status ?? "por iniciar");
    return {
      student,
      activities: byKind("actividad"),
      evaluations: byKind("evaluación"),
      project: byKind("proyecto"),
      average,
      progress: enrollment ? enrollmentProgress(enrollment) : 0,
      result,
    };
  });
  const courseAverage = averageGrade(
    rows.flatMap((row) => submissionsForStudent(row.student.id, slug)),
  );

  return (
    <>
      <PortalHeader
        eyebrow="Académico"
        title="Calificaciones"
        description={`Consolidado por curso. Escala de 0.0 a 5.0; se aprueba con ${PASSING_GRADE.toFixed(1)}.`}
        actions={
          <Select value={slug} onValueChange={setSlug}>
            <SelectTrigger className="w-64">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {withStudents.map((item) => (
                <SelectItem key={item.slug} value={item.slug}>
                  {item.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />
      <StatStrip
        items={[
          { label: "Estudiantes", value: rows.length },
          { label: "Promedio del curso", value: formatGrade(courseAverage) },
          {
            label: "Actividades evaluables",
            value: course ? assessmentsForCourse(course).length : 0,
          },
          { label: "Finalizados", value: rows.filter((row) => row.result === "aprobado").length },
        ]}
      />
      <div className="mt-6 overflow-hidden rounded-2xl border bg-card">
        {rows.length === 0 ? (
          <EmptyState title="Este curso no tiene estudiantes" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-mist/60 hover:bg-mist/60">
                <TableHead>Estudiante</TableHead>
                <TableHead className="hidden text-right md:table-cell">Actividades</TableHead>
                <TableHead className="hidden text-right md:table-cell">Evaluaciones</TableHead>
                <TableHead className="hidden text-right sm:table-cell">Proyecto</TableHead>
                <TableHead className="text-right">Promedio</TableHead>
                <TableHead className="hidden text-right lg:table-cell">Avance</TableHead>
                <TableHead>Resultado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.student.id}>
                  <TableCell>
                    <Link
                      to="/institucional/estudiantes/$id"
                      params={{ id: row.student.id }}
                      className="font-semibold text-primary hover:text-teal"
                    >
                      {row.student.name}
                    </Link>
                  </TableCell>
                  <TableCell className="hidden text-right tabular-nums md:table-cell">
                    {formatGrade(row.activities)}
                  </TableCell>
                  <TableCell className="hidden text-right tabular-nums md:table-cell">
                    {formatGrade(row.evaluations)}
                  </TableCell>
                  <TableCell className="hidden text-right tabular-nums sm:table-cell">
                    {formatGrade(row.project)}
                  </TableCell>
                  <TableCell className="text-right font-bold tabular-nums text-primary">
                    {formatGrade(row.average)}
                  </TableCell>
                  <TableCell className="hidden text-right tabular-nums lg:table-cell">
                    {row.progress}%
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={row.result} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </>
  );
}
