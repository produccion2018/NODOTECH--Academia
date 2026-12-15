import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  FileText,
  Link2,
  Plus,
  CalendarClock,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Panel,
  PersonAvatar,
  PortalHeader,
  ProgressLine,
  StatStrip,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { useTeachingContext } from "@/components/portal/teacher-context";
import {
  assessmentsForCourse,
  attendanceFor,
  attendancePercent,
  attendanceRules,
  flattenLessons,
  shifts,
  studentShift,
  averageGrade,
  enrollmentProgress,
  formatDate,
  formatGrade,
  classReleases,
  isReleased,
  materialsForCourse,
  submissionsForStudent,
  type Material,
} from "@/data/academic-demo";
import { countCourseLessons, getCourse } from "@/data/catalog";

export const Route = createFileRoute("/docente/cursos/$slug")({
  loader: ({ params }) => {
    if (!getCourse(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: () => ({ meta: [{ title: "Gestión del curso | Portal docente" }] }),
  component: TeacherCoursePage,
});

function TeacherCoursePage() {
  const { slug } = Route.useLoaderData();
  const { roster, reviews } = useTeachingContext();
  const entry = roster.find((item) => item.course.slug === slug);
  const [materials, setMaterials] = useState<Array<Material & { visible: boolean }>>(() =>
    entry
      ? materialsForCourse(entry.course).map((material) => ({ ...material, visible: true }))
      : [],
  );
  const [draft, setDraft] = useState({ title: "", moduleId: entry?.course.modules[0]?.id ?? "" });
  if (!entry)
    return (
      <EmptyState
        title="Este curso no pertenece a tu espacio"
        description="Lo graba el avatar de otro integrante del equipo. Puedes verlo desde el portal institucional."
      />
    );
  const { course, students, averageProgress } = entry;
  const assessments = assessmentsForCourse(course);
  const courseReviews = reviews.filter((item) => item.course.slug === slug);
  const pending = courseReviews.filter(
    (item) => item.submission.status === "entregada" || item.submission.status === "en revisión",
  );
  const releases = classReleases.filter((release) => release.courseSlug === slug);

  function move(id: string, direction: -1 | 1) {
    setMaterials((list) => {
      const index = list.findIndex((item) => item.id === id);
      const target = index + direction;
      const current = list[index];
      const other = list[target];
      if (!current || !other || current.moduleId !== other.moduleId) return list;
      const copy = [...list];
      copy[index] = other;
      copy[target] = current;
      return copy;
    });
  }

  function addMaterial(event: React.FormEvent) {
    event.preventDefault();
    if (!draft.title.trim()) return;
    setMaterials((list) => [
      ...list,
      {
        id: `nuevo-${list.length}`,
        title: draft.title.trim(),
        kind: "guía",
        moduleId: draft.moduleId,
        size: "PDF",
        visible: false,
      },
    ]);
    setDraft({ ...draft, title: "" });
    notifyPreview("Material agregado como borrador");
  }

  return (
    <>
      <PortalHeader
        back={{ to: "/docente/cursos", label: "Mis cursos" }}
        eyebrow={course.category}
        title={course.title}
        description={course.summary}
      />
      <StatStrip
        items={[
          { label: "Estudiantes", value: students.length },
          { label: "Progreso promedio", value: `${averageProgress}%` },
          {
            label: "Estructura",
            value: `${course.modules.length} · ${countCourseLessons(course)}`,
            hint: "módulos · clases",
          },
          { label: "Entregas por corregir", value: pending.length },
        ]}
      />

      <Tabs defaultValue="estudiantes" className="mt-8">
        <TabsList className="h-auto flex-wrap justify-start bg-mist">
          <TabsTrigger value="estudiantes">Estudiantes</TabsTrigger>
          <TabsTrigger value="asistencia">Asistencia</TabsTrigger>
          <TabsTrigger value="clases">Módulos y clases</TabsTrigger>
          <TabsTrigger value="materiales">Materiales</TabsTrigger>
          <TabsTrigger value="actividades">Actividades</TabsTrigger>
        </TabsList>

        <TabsContent value="estudiantes" className="mt-5">
          <div className="overflow-hidden rounded-2xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-mist/60 hover:bg-mist/60">
                  <TableHead>Estudiante</TableHead>
                  <TableHead className="w-44">Progreso</TableHead>
                  <TableHead className="hidden md:table-cell">Entregas aprobadas</TableHead>
                  <TableHead className="hidden sm:table-cell">Promedio</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => {
                  const enrollment = student.enrollments.find((item) => item.courseSlug === slug);
                  const own = submissionsForStudent(student.id, slug);
                  return (
                    <TableRow key={student.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <PersonAvatar name={student.name} size="sm" />
                          <div>
                            <p className="font-semibold text-primary">{student.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {enrollment?.completedLessons ?? 0} clases completadas
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <ProgressLine value={enrollment ? enrollmentProgress(enrollment) : 0} />
                      </TableCell>
                      <TableCell className="hidden tabular-nums md:table-cell">
                        {own.filter((item) => item.status === "aprobada").length} de{" "}
                        {assessments.length}
                      </TableCell>
                      <TableCell className="hidden font-semibold tabular-nums sm:table-cell">
                        {formatGrade(averageGrade(own))}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={enrollment?.status ?? "por iniciar"} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="asistencia" className="mt-5">
          <div className="overflow-x-auto rounded-2xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-mist/60 hover:bg-mist/60">
                  <TableHead>Estudiante</TableHead>
                  <TableHead>Turno</TableHead>
                  {flattenLessons(course).map(({ lesson }, index) => (
                    <TableHead key={lesson.id} className="text-center" title={lesson.title}>
                      {index + 1}
                    </TableHead>
                  ))}
                  <TableHead className="text-right">Asistencia</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => {
                  const entries = attendanceFor(student.id, slug);
                  const rate = attendancePercent(entries);
                  return (
                    <TableRow key={student.id}>
                      <TableCell className="font-semibold text-primary">{student.name}</TableCell>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {studentShift(student.id)} · {shifts[studentShift(student.id)]}
                      </TableCell>
                      {flattenLessons(course).map(({ lesson }) => {
                        const entry = entries.find((item) => item.lessonId === lesson.id);
                        return (
                          <TableCell key={lesson.id} className="text-center">
                            {entry ? (
                              <span
                                title={`${entry.mark}${entry.connectedAt ? ` · ${entry.connectedAt}` : ""}`}
                                className={
                                  entry.mark === "presente"
                                    ? "font-bold text-success"
                                    : entry.mark === "ausente"
                                      ? "font-bold text-destructive"
                                      : "font-bold text-gold"
                                }
                              >
                                {entry.mark === "presente"
                                  ? "P"
                                  : entry.mark === "ausente"
                                    ? "A"
                                    : "F"}
                              </span>
                            ) : (
                              <span className="text-muted-foreground">·</span>
                            )}
                          </TableCell>
                        );
                      })}
                      <TableCell
                        className={`text-right font-semibold tabular-nums ${
                          rate < attendanceRules.minimumPercent
                            ? "text-destructive"
                            : "text-primary"
                        }`}
                      >
                        {entries.length ? `${rate}%` : "—"}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            P: presente (se conectó y respondió el cuestionario dentro de las{" "}
            {attendanceRules.windowHours} horas). F: vio la clase fuera de horario, cuenta como
            ausente. A: ausente. Mínimo {attendanceRules.minimumPercent}% para el certificado.
          </p>
        </TabsContent>

        <TabsContent value="clases" className="mt-5 space-y-4">
          {course.modules.map((module, moduleIndex) => (
            <Panel key={module.id} title={`Módulo ${moduleIndex + 1}. ${module.title}`} flush>
              <ul className="divide-y">
                {module.lessons.map((lesson) => {
                  const release = releases.find((item) => item.lessonId === lesson.id);
                  return (
                    <li
                      key={lesson.id}
                      className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm"
                    >
                      <span className="min-w-0 flex-1 font-medium text-foreground">
                        {lesson.title}
                      </span>
                      {release &&
                        (isReleased(release) ? (
                          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <Video className="h-3.5 w-3.5" />
                            Publicada el {formatDate(release.date)}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal">
                            <CalendarClock className="h-3.5 w-3.5" />
                            Se publica el {formatDate(release.date, true)}
                          </span>
                        ))}
                      <span className="w-14 text-right text-xs text-muted-foreground">
                        {lesson.duration}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          ))}
        </TabsContent>

        <TabsContent value="materiales" className="mt-5 space-y-6">
          <form
            onSubmit={addMaterial}
            className="grid gap-3 rounded-2xl border bg-card p-5 sm:grid-cols-[1fr_14rem_auto] sm:items-end"
          >
            <div className="space-y-2">
              <Label htmlFor="material-title">Nuevo material</Label>
              <Input
                id="material-title"
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                placeholder="Ej.: Guía de ejercicios adicionales"
              />
            </div>
            <div className="space-y-2">
              <Label>Módulo</Label>
              <Select
                value={draft.moduleId}
                onValueChange={(value) => setDraft({ ...draft, moduleId: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {course.modules.map((module, index) => (
                    <SelectItem key={module.id} value={module.id}>
                      Módulo {index + 1}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="bg-primary text-primary-foreground">
              <Plus className="h-4 w-4" />
              Agregar
            </Button>
          </form>
          {course.modules.map((module, index) => (
            <Panel key={module.id} title={`Módulo ${index + 1}. ${module.title}`} flush>
              <ul className="divide-y">
                {materials
                  .filter((material) => material.moduleId === module.id)
                  .map((material) => (
                    <li key={material.id} className="flex items-center gap-2 px-5 py-2.5 text-sm">
                      {material.kind === "enlace" ? (
                        <Link2 className="h-4 w-4 shrink-0 text-teal" />
                      ) : (
                        <FileText className="h-4 w-4 shrink-0 text-teal" />
                      )}
                      <span
                        className={
                          material.visible
                            ? "min-w-0 flex-1 truncate"
                            : "min-w-0 flex-1 truncate text-muted-foreground"
                        }
                      >
                        {material.title}
                      </span>
                      {!material.visible && (
                        <span className="text-xs text-muted-foreground">Borrador</span>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => move(material.id, -1)}
                        aria-label="Subir"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => move(material.id, 1)}
                        aria-label="Bajar"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        aria-label={
                          material.visible ? "Ocultar a estudiantes" : "Publicar para estudiantes"
                        }
                        onClick={() =>
                          setMaterials((list) =>
                            list.map((item) =>
                              item.id === material.id ? { ...item, visible: !item.visible } : item,
                            ),
                          )
                        }
                      >
                        {material.visible ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4" />
                        )}
                      </Button>
                    </li>
                  ))}
              </ul>
            </Panel>
          ))}
        </TabsContent>

        <TabsContent value="actividades" className="mt-5">
          <div className="overflow-hidden rounded-2xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-mist/60 hover:bg-mist/60">
                  <TableHead>Actividad</TableHead>
                  <TableHead className="hidden sm:table-cell">Tipo</TableHead>
                  <TableHead className="hidden md:table-cell">Fecha límite</TableHead>
                  <TableHead>Entregas</TableHead>
                  <TableHead className="text-right">Por corregir</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assessments.map((assessment) => {
                  const items = courseReviews.filter(
                    (item) => item.assessment.id === assessment.id,
                  );
                  const waiting = items.filter(
                    (item) =>
                      item.submission.status === "entregada" ||
                      item.submission.status === "en revisión",
                  ).length;
                  return (
                    <TableRow key={assessment.id}>
                      <TableCell className="font-medium text-primary">{assessment.title}</TableCell>
                      <TableCell className="hidden capitalize text-muted-foreground sm:table-cell">
                        {assessment.kind}
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground md:table-cell">
                        {formatDate(assessment.dueDate)}
                      </TableCell>
                      <TableCell className="tabular-nums">
                        {items.filter((item) => item.submission.status !== "pendiente").length}/
                        {students.length}
                      </TableCell>
                      <TableCell className="text-right">
                        {waiting ? (
                          <Link
                            to="/docente/entregas"
                            className="font-semibold text-teal hover:underline"
                          >
                            {waiting}
                          </Link>
                        ) : (
                          <span className="text-muted-foreground">0</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
