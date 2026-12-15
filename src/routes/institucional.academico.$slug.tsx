import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ExternalLink, FileText, Link2, Pencil } from "lucide-react";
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
import { DetailList, Panel, PortalHeader, StatStrip } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import {
  assessmentsForCourse,
  formatDate,
  getCourseTeacher,
  getStudentsForCourse,
  materialsForCourse,
} from "@/data/academic-demo";
import { countCourseLessons, getCourse, programs } from "@/data/catalog";

export const Route = createFileRoute("/institucional/academico/$slug")({
  loader: ({ params }) => {
    if (!getCourse(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: () => ({ meta: [{ title: "Estructura del curso | Portal institucional" }] }),
  component: CourseStructurePage,
});

function CourseStructurePage() {
  const { slug } = Route.useLoaderData();
  const course = getCourse(slug);
  if (!course) return null;
  const teacher = getCourseTeacher(slug);
  const assessments = assessmentsForCourse(course);
  const materials = materialsForCourse(course);
  const inPrograms = programs.filter((program) => program.courseSlugs.includes(slug));

  return (
    <>
      <PortalHeader
        back={{ to: "/institucional/academico", label: "Programas y cursos" }}
        eyebrow={course.category}
        title={course.title}
        description={course.summary}
        actions={
          <>
            <Button asChild variant="outline">
              <Link to="/cursos/$slug" params={{ slug }}>
                <ExternalLink className="h-4 w-4" />
                Ver en el sitio
              </Link>
            </Button>
            <Button variant="outline" onClick={() => notifyPreview("Edición del curso")}>
              <Pencil className="h-4 w-4" />
              Editar
            </Button>
          </>
        }
      />
      <StatStrip
        items={[
          { label: "Módulos", value: course.modules.length },
          { label: "Clases", value: countCourseLessons(course) },
          { label: "Actividades y evaluaciones", value: assessments.length },
          { label: "Estudiantes", value: getStudentsForCourse(slug).length },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_18rem]">
        <Tabs defaultValue="estructura" className="min-w-0">
          <TabsList className="h-auto flex-wrap justify-start bg-mist">
            <TabsTrigger value="estructura">Módulos y clases</TabsTrigger>
            <TabsTrigger value="evaluacion">Actividades, evaluaciones y proyectos</TabsTrigger>
            <TabsTrigger value="materiales">Materiales</TabsTrigger>
          </TabsList>
          <TabsContent value="estructura" className="mt-5 space-y-4">
            {course.modules.map((module, index) => (
              <Panel key={module.id} title={`Módulo ${index + 1}. ${module.title}`} flush>
                <ol className="divide-y">
                  {module.lessons.map((lesson, lessonIndex) => (
                    <li key={lesson.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                      <span className="w-8 text-xs font-semibold text-teal">
                        {index + 1}.{lessonIndex + 1}
                      </span>
                      <span className="min-w-0 flex-1">{lesson.title}</span>
                      <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                    </li>
                  ))}
                </ol>
              </Panel>
            ))}
          </TabsContent>
          <TabsContent value="evaluacion" className="mt-5">
            <div className="overflow-hidden rounded-2xl border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="bg-mist/60 hover:bg-mist/60">
                    <TableHead>Nombre</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead className="hidden sm:table-cell">Fecha límite</TableHead>
                    <TableHead className="text-right">Peso</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assessments.map((assessment) => (
                    <TableRow key={assessment.id}>
                      <TableCell className="font-medium text-primary">{assessment.title}</TableCell>
                      <TableCell className="capitalize text-muted-foreground">
                        {assessment.kind}
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">
                        {formatDate(assessment.dueDate)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {assessment.weight}%
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
          <TabsContent value="materiales" className="mt-5">
            <ul className="divide-y rounded-2xl border bg-card">
              {materials.map((material) => (
                <li key={material.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                  {material.kind === "enlace" ? (
                    <Link2 className="h-4 w-4 text-teal" />
                  ) : (
                    <FileText className="h-4 w-4 text-teal" />
                  )}
                  <span className="min-w-0 flex-1 truncate">{material.title}</span>
                  <span className="text-xs capitalize text-muted-foreground">{material.kind}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>

        <aside className="space-y-6">
          <Panel title="Ficha">
            <DetailList
              columns={1}
              items={[
                {
                  label: "Docente",
                  value: teacher ? (
                    <Link
                      to="/institucional/docentes/$id"
                      params={{ id: teacher.id }}
                      className="text-primary hover:text-teal"
                    >
                      {teacher.name}
                    </Link>
                  ) : (
                    "Por asignar"
                  ),
                },
                { label: "Duración", value: `${course.duration} · ${course.hours} horas` },
                { label: "Nivel", value: course.level },
                {
                  label: "Programas",
                  value: inPrograms.length
                    ? inPrograms.map((program) => program.shortTitle).join(", ")
                    : "Curso independiente",
                },
                {
                  label: "Certificado",
                  value: "Finalización: todas las clases, entregas y proyecto integrador aprobados",
                },
              ]}
            />
          </Panel>
        </aside>
      </div>
    </>
  );
}
