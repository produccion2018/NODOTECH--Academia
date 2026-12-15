import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PortalHeader, ProgressLine } from "@/components/portal/PortalUi";
import { useTeachingContext } from "@/components/portal/teacher-context";
import { countCourseLessons } from "@/data/catalog";

export const Route = createFileRoute("/docente/cursos/")({
  head: () => ({ meta: [{ title: "Mis cursos | Portal docente" }] }),
  component: TeacherCoursesPage,
});

function TeacherCoursesPage() {
  const { roster, toReview } = useTeachingContext();
  return (
    <>
      <PortalHeader
        eyebrow="Enseñanza"
        title="Mis cursos"
        description="Cursos que tienes asignados, con su grupo de estudiantes y el avance promedio."
      />
      <div className="overflow-hidden rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-mist/60 hover:bg-mist/60">
              <TableHead>Curso</TableHead>
              <TableHead className="hidden md:table-cell">Estructura</TableHead>
              <TableHead className="hidden sm:table-cell">Estudiantes</TableHead>
              <TableHead className="hidden lg:table-cell">Por corregir</TableHead>
              <TableHead className="w-44">Progreso promedio</TableHead>
              <TableHead className="text-right">
                <span className="sr-only">Acciones</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roster.map(({ course, students, averageProgress }) => (
              <TableRow key={course.slug}>
                <TableCell>
                  <Link
                    to="/docente/cursos/$slug"
                    params={{ slug: course.slug }}
                    className="font-semibold text-primary hover:text-teal"
                  >
                    {course.title}
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {course.category} · {course.level}
                  </p>
                </TableCell>
                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {course.modules.length} módulos · {countCourseLessons(course)} clases
                </TableCell>
                <TableCell className="hidden tabular-nums sm:table-cell">
                  {students.length}
                </TableCell>
                <TableCell className="hidden tabular-nums lg:table-cell">
                  {toReview.filter((item) => item.course.slug === course.slug).length}
                </TableCell>
                <TableCell>
                  <ProgressLine value={averageProgress} />
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild size="sm" variant="outline">
                    <Link to="/docente/cursos/$slug" params={{ slug: course.slug }}>
                      Abrir
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
