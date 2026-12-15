import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PortalHeader, StatusBadge } from "@/components/portal/PortalUi";
import { getCourseTeacher, getStudentsForCourse, students } from "@/data/academic-demo";
import { countCourseLessons, courses, getCoursesForProgram, programs } from "@/data/catalog";

export const Route = createFileRoute("/institucional/academico/")({
  head: () => ({ meta: [{ title: "Programas y cursos | Portal institucional" }] }),
  component: AcademicPage,
});

function AcademicPage() {
  return (
    <>
      <PortalHeader
        eyebrow="Académico"
        title="Programas y cursos"
        description="Oferta académica publicada en el sitio. Abre un curso para ver sus módulos, clases, materiales y evaluaciones."
      />
      <Tabs defaultValue="cursos">
        <TabsList className="bg-mist">
          <TabsTrigger value="cursos">Cursos ({courses.length})</TabsTrigger>
          <TabsTrigger value="programas">Programas ({programs.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="cursos" className="mt-5">
          <div className="overflow-hidden rounded-2xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-mist/60 hover:bg-mist/60">
                  <TableHead>Curso</TableHead>
                  <TableHead className="hidden lg:table-cell">Área</TableHead>
                  <TableHead className="hidden md:table-cell">Estructura</TableHead>
                  <TableHead className="hidden sm:table-cell">Docente</TableHead>
                  <TableHead className="hidden sm:table-cell">Estudiantes</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <TableRow key={course.slug}>
                    <TableCell>
                      <Link
                        to="/institucional/academico/$slug"
                        params={{ slug: course.slug }}
                        className="font-semibold text-primary hover:text-teal"
                      >
                        {course.title}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {course.duration} · {course.hours} h · {course.level}
                      </p>
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground lg:table-cell">
                      {course.category}
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                      {course.modules.length} módulos · {countCourseLessons(course)} clases
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {getCourseTeacher(course.slug)?.name ?? "Por asignar"}
                    </TableCell>
                    <TableCell className="hidden tabular-nums sm:table-cell">
                      {getStudentsForCourse(course.slug).length}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status="publicado" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
        <TabsContent value="programas" className="mt-5">
          <div className="overflow-hidden rounded-2xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-mist/60 hover:bg-mist/60">
                  <TableHead>Programa</TableHead>
                  <TableHead className="hidden md:table-cell">Cursos iniciales</TableHead>
                  <TableHead className="hidden sm:table-cell">Duración</TableHead>
                  <TableHead className="hidden sm:table-cell">Estudiantes</TableHead>
                  <TableHead className="text-right">
                    <span className="sr-only">Ver en el sitio</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {programs.map((program) => (
                  <TableRow key={program.slug}>
                    <TableCell>
                      <p className="font-semibold text-primary">{program.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {program.area} · {program.level}
                      </p>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                        {getCoursesForProgram(program).map((course) => (
                          <Link
                            key={course.slug}
                            to="/institucional/academico/$slug"
                            params={{ slug: course.slug }}
                            className="text-muted-foreground hover:text-teal"
                          >
                            {course.title}
                          </Link>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground sm:table-cell">
                      {program.duration}
                    </TableCell>
                    <TableCell className="hidden tabular-nums sm:table-cell">
                      {students.filter((student) => student.programSlug === program.slug).length}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild size="sm" variant="ghost">
                        <Link to="/programas/$slug" params={{ slug: program.slug }}>
                          <ExternalLink className="h-4 w-4" />
                          <span className="sr-only">Ver en el sitio</span>
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
