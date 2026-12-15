import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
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
import {
  EmptyState,
  FilterPills,
  PersonAvatar,
  PortalHeader,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { useTeachingContext } from "@/components/portal/teacher-context";
import { formatDate, formatGrade, type SubmissionStatus } from "@/data/academic-demo";

export const Route = createFileRoute("/docente/entregas/")({
  head: () => ({ meta: [{ title: "Entregas | Portal docente" }] }),
  component: TeacherSubmissionsPage,
});

type Filter = "por corregir" | "requiere cambios" | "aprobadas" | "todas";

const groups: Record<Filter, SubmissionStatus[]> = {
  "por corregir": ["entregada", "en revisión"],
  "requiere cambios": ["requiere cambios"],
  aprobadas: ["aprobada"],
  todas: ["entregada", "en revisión", "requiere cambios", "aprobada"],
};

function TeacherSubmissionsPage() {
  const { reviews, courses } = useTeachingContext();
  const [filter, setFilter] = useState<Filter>("por corregir");
  const [course, setCourse] = useState("todos");
  const scoped = reviews.filter((item) => course === "todos" || item.course.slug === course);
  const visible = scoped
    .filter((item) => groups[filter].includes(item.submission.status))
    .sort((a, b) => (b.submission.submittedAt ?? "").localeCompare(a.submission.submittedAt ?? ""));

  return (
    <>
      <PortalHeader
        eyebrow="Seguimiento"
        title="Entregas"
        description="Actividades, evaluaciones y proyectos enviados por tus estudiantes. Abre una entrega para calificarla y dejar observaciones."
      />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <FilterPills<Filter>
          value={filter}
          onChange={setFilter}
          options={(Object.keys(groups) as Filter[]).map((value) => ({
            value,
            label: value.charAt(0).toUpperCase() + value.slice(1),
            count: scoped.filter((item) => groups[value].includes(item.submission.status)).length,
          }))}
        />
        <Select value={course} onValueChange={setCourse}>
          <SelectTrigger className="w-full sm:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="todos">Todos los cursos</SelectItem>
            {courses.map((item) => (
              <SelectItem key={item.slug} value={item.slug}>
                {item.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border bg-card">
        {visible.length === 0 ? (
          <EmptyState title="No hay entregas en este estado" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-mist/60 hover:bg-mist/60">
                <TableHead>Estudiante</TableHead>
                <TableHead>Actividad</TableHead>
                <TableHead className="hidden lg:table-cell">Curso</TableHead>
                <TableHead className="hidden md:table-cell">Enviada</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="hidden sm:table-cell text-right">Nota</TableHead>
                <TableHead className="text-right">
                  <span className="sr-only">Acción</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map(({ submission, assessment, course: itemCourse, student }) => (
                <TableRow key={submission.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <PersonAvatar name={student.name} size="sm" />
                      <span className="hidden font-medium text-primary sm:inline">
                        {student.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="max-w-64">
                    <p className="truncate font-medium text-primary">{assessment.title}</p>
                    <p className="text-xs capitalize text-muted-foreground">{assessment.kind}</p>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
                    {itemCourse.title}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {submission.submittedAt ? formatDate(submission.submittedAt) : "—"}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={submission.status} />
                  </TableCell>
                  <TableCell className="hidden text-right font-semibold tabular-nums sm:table-cell">
                    {formatGrade(submission.grade)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild size="sm" variant="outline">
                      <Link to="/docente/entregas/$id" params={{ id: submission.id }}>
                        {submission.status === "aprobada" ? "Ver" : "Revisar"}
                      </Link>
                    </Button>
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
