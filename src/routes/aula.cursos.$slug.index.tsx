import { YouTubeSubscribe } from "@/components/portal/YouTubeSubscribe";
import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Download,
  FileText,
  Link2,
  PlayCircle,
  Video,
} from "lucide-react";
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
import { CourseOutline, type OutlineFilter } from "@/components/portal/CourseOutline";
import {
  FilterPills,
  Panel,
  PortalHeader,
  PersonAvatar,
  ProgressLine,
  StatStrip,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getStudentContext } from "@/components/portal/student-context";
import {
  assessmentsForCourse,
  completedLessonIds,
  findLesson,
  flattenLessons,
  formatDate,
  formatGrade,
  getCourseTeacher,
  classReleases,
  isReleased,
  lessonVideoUrl,
  upcomingReleases,
  materialsForCourse,
  PASSING_GRADE,
} from "@/data/academic-demo";
import { getProgram } from "@/data/catalog";

export const Route = createFileRoute("/aula/cursos/$slug/")({
  loader: ({ params }) => {
    const item = getStudentContext().courses.find((entry) => entry.course.slug === params.slug);
    if (!item) throw notFound();
    return { slug: params.slug };
  },
  head: () => ({ meta: [{ title: "Aula virtual | NODOTECH" }] }),
  component: VirtualClassroomPage,
});

function VirtualClassroomPage() {
  const { slug } = Route.useLoaderData();
  const { courses, submissions } = getStudentContext();
  const item = courses.find((entry) => entry.course.slug === slug);
  const [filter, setFilter] = useState<OutlineFilter>("todas");
  if (!item) return null;
  const { course, enrollment } = item;
  const completed = completedLessonIds(enrollment);
  const totalLessons = flattenLessons(course).length;
  const teacher = getCourseTeacher(course.slug);
  const program = course.programSlug ? getProgram(course.programSlug) : undefined;
  const assessments = assessmentsForCourse(course);
  const own = submissions.filter((submission) =>
    submission.assessmentId.startsWith(`${course.slug}--`),
  );
  const approved = own.filter((submission) => submission.status === "aprobada").length;
  const project = assessments.find((assessment) => assessment.kind === "proyecto");
  const projectApproved = own.some(
    (submission) => submission.assessmentId === project?.id && submission.status === "aprobada",
  );
  const nextRelease = upcomingReleases([course.slug])[0];
  const videos = flattenLessons(course).filter(({ lesson }) => {
    const release = classReleases.find(
      (item) => item.courseSlug === course.slug && item.lessonId === lesson.id,
    );
    return !release || isReleased(release);
  });
  const materials = materialsForCourse(course);
  const requirements = [
    {
      label: `Completar las ${totalLessons} clases`,
      done: completed.size === totalLessons,
      detail: `${completed.size} de ${totalLessons}`,
    },
    {
      label: "Aprobar las actividades y evaluaciones",
      done: approved >= assessments.length - 1,
      detail: `${approved} de ${assessments.length - 1}`,
    },
    {
      label: "Aprobar el proyecto integrador",
      done: projectApproved,
      detail: projectApproved ? "Aprobado" : "Pendiente",
    },
  ];

  return (
    <>
      <PortalHeader
        back={{ to: "/aula/cursos", label: "Mis cursos" }}
        eyebrow={course.category}
        title={course.title}
        description={course.description}
        actions={
          item.nextLessonId && (
            <Button asChild className="bg-primary text-primary-foreground">
              <Link
                to="/aula/cursos/$slug/clases/$lessonId"
                params={{ slug: course.slug, lessonId: item.nextLessonId }}
              >
                <PlayCircle className="h-4 w-4" />
                Continuar: {item.nextLessonTitle}
              </Link>
            </Button>
          )
        }
      />

      <StatStrip
        items={[
          { label: "Progreso", value: `${item.progress}%` },
          { label: "Clases completadas", value: `${completed.size}/${totalLessons}` },
          { label: "Entregas aprobadas", value: approved },
          {
            label: "Próxima clase nueva",
            value: nextRelease
              ? formatDate(nextRelease.date).split(" ").slice(0, 2).join(" ")
              : "—",
            hint: nextRelease ? "Clase grabada" : "Todo publicado",
          },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
        <Tabs defaultValue="temario" className="min-w-0">
          <TabsList className="h-auto flex-wrap justify-start bg-mist">
            <TabsTrigger value="temario">Temario</TabsTrigger>
            <TabsTrigger value="entregas">Actividades y evaluaciones</TabsTrigger>
            <TabsTrigger value="materiales">Materiales</TabsTrigger>
            <TabsTrigger value="informacion">Información del curso</TabsTrigger>
          </TabsList>

          <TabsContent value="temario" className="mt-5">
            <FilterPills<OutlineFilter>
              value={filter}
              onChange={setFilter}
              options={[
                { value: "todas", label: "Todas las clases" },
                { value: "pendientes", label: "Por ver" },
                { value: "proximas", label: "Próximas a publicarse" },
                { value: "entregas", label: "Con entrega" },
              ]}
            />
            <div className="mt-4">
              <CourseOutline
                course={course}
                completed={completed}
                {...(item.nextLessonId ? { currentLessonId: item.nextLessonId } : {})}
                filter={filter}
              />
            </div>
          </TabsContent>

          <TabsContent value="entregas" className="mt-5">
            <div className="overflow-hidden rounded-2xl border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="bg-mist/60 hover:bg-mist/60">
                    <TableHead>Actividad</TableHead>
                    <TableHead className="hidden sm:table-cell">Tipo</TableHead>
                    <TableHead className="hidden md:table-cell">Fecha límite</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Nota</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assessments.map((assessment) => {
                    const submission = own.find((entry) => entry.assessmentId === assessment.id);
                    return (
                      <TableRow key={assessment.id}>
                        <TableCell className="max-w-64">
                          {assessment.lessonId ? (
                            <Link
                              to="/aula/cursos/$slug/clases/$lessonId"
                              params={{ slug: course.slug, lessonId: assessment.lessonId }}
                              className="font-semibold text-primary hover:text-teal"
                            >
                              {assessment.title}
                            </Link>
                          ) : (
                            <span className="font-semibold text-primary">{assessment.title}</span>
                          )}
                        </TableCell>
                        <TableCell className="hidden capitalize text-muted-foreground sm:table-cell">
                          {assessment.kind}
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground md:table-cell">
                          {formatDate(assessment.dueDate)}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={submission?.status ?? "por iniciar"} />
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums text-primary">
                          {formatGrade(submission?.grade)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Escala de 0.0 a 5.0. Cada entrega se aprueba con {PASSING_GRADE.toFixed(1)} o más. Las
              entregas marcadas con “Requiere cambios” pueden reenviarse una vez.
            </p>
          </TabsContent>

          <TabsContent value="materiales" className="mt-5 space-y-6">
            <Panel
              title="Videos de las clases"
              description="Cada clase grabada se ve en nuestro canal de YouTube"
              action={<YouTubeSubscribe />}
              flush
            >
              <ul className="divide-y">
                {videos.map(({ lesson }) => (
                  <li key={lesson.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                    <Video className="h-4 w-4 shrink-0 text-teal" />
                    <span className="min-w-0 flex-1 truncate font-medium text-primary">
                      {lesson.title}
                    </span>
                    <span className="hidden text-xs text-muted-foreground sm:inline">
                      {lesson.duration}
                    </span>
                    <Button asChild variant="ghost" size="sm">
                      <a
                        href={lessonVideoUrl(course.slug, lesson.id)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Ver en YouTube
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </li>
                ))}
              </ul>
            </Panel>
            {course.modules.map((module, index) => (
              <Panel key={module.id} title={`Módulo ${index + 1}: ${module.title}`} flush>
                <ul className="divide-y">
                  {materials
                    .filter((material) => material.moduleId === module.id)
                    .map((material) => (
                      <li key={material.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                        {material.kind === "enlace" ? (
                          <Link2 className="h-4 w-4 text-teal" />
                        ) : (
                          <FileText className="h-4 w-4 text-teal" />
                        )}
                        <span className="min-w-0 flex-1 truncate text-foreground">
                          {material.title}
                        </span>
                        <span className="hidden text-xs capitalize text-muted-foreground sm:inline">
                          {material.kind}
                          {material.size ? ` · ${material.size}` : ""}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => notifyPreview(`Descarga de “${material.title}”`)}
                        >
                          <Download className="h-4 w-4" />
                          <span className="sr-only">Descargar</span>
                        </Button>
                      </li>
                    ))}
                </ul>
              </Panel>
            ))}
          </TabsContent>

          <TabsContent value="informacion" className="mt-5 space-y-6">
            <Panel title="Presentación">
              <p className="text-sm leading-7 text-muted-foreground">
                {course.summary} {course.description}
              </p>
              <h3 className="mt-5 text-sm font-bold text-primary">Habilidades que practicarás</h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {course.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-teal" />
                    {skill}
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Programa académico">
              <ol className="space-y-3 text-sm">
                {course.modules.map((module, index) => (
                  <li key={module.id}>
                    <p className="font-semibold text-primary">
                      Módulo {index + 1}. {module.title}
                    </p>
                    <p className="mt-0.5 text-muted-foreground">
                      {module.lessons.map((lesson) => lesson.title).join(" · ")}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 border-t pt-4 text-xs text-muted-foreground">
                {course.duration} · {course.hours} horas · Nivel {course.level.toLowerCase()}
                {program ? ` · Hace parte de ${program.title}` : ""}
              </p>
            </Panel>
          </TabsContent>
        </Tabs>

        <aside className="space-y-6">
          <Panel title="Tu avance">
            <ProgressLine value={item.progress} />
            <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Para obtener el certificado
            </h3>
            <ul className="mt-3 space-y-3">
              {requirements.map((requirement) => (
                <li key={requirement.label} className="flex gap-3 text-sm">
                  <span
                    className={
                      requirement.done
                        ? "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground"
                        : "mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 border-border"
                    }
                  >
                    {requirement.done && <Check className="h-3 w-3" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-foreground">{requirement.label}</span>
                    <span className="text-xs text-muted-foreground">{requirement.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Docente (avatar)">
            <div className="flex items-center gap-3">
              <PersonAvatar name={teacher?.name ?? "Docente"} />
              <div>
                <p className="font-bold text-primary">{teacher?.name ?? "Por asignar"}</p>
                <p className="text-xs text-muted-foreground">{teacher?.specialty}</p>
              </div>
            </div>
            <Button asChild variant="outline" size="sm" className="mt-4 w-full">
              <Link to="/aula/avisos">
                Escribir al docente
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </Panel>
        </aside>
      </div>
    </>
  );
}
