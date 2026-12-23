import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Plus } from "lucide-react";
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
  DetailList,
  Panel,
  PersonAvatar,
  PortalHeader,
  ProgressLine,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import {
  applications,
  averageGrade,
  certificates,
  enrollmentProgress,
  formatDate,
  formatGrade,
  getAssessment,
  getCourseTeacher,
  getStudent,
  submissionsForStudent,
  activityForStudent,
  enrollmentEligibility,
} from "@/data/academic-demo";
import { courses, getCourse, getProgram } from "@/data/catalog";

export const Route = createFileRoute("/institucional/estudiantes/$id")({
  loader: ({ params }) => {
    if (!getStudent(params.id)) throw notFound();
    return { id: params.id };
  },
  head: () => ({ meta: [{ title: "Ficha del estudiante | Portal institucional" }] }),
  component: StudentRecordPage,
});

function StudentRecordPage() {
  const { id } = Route.useLoaderData();
  const student = getStudent(id);
  const [assign, setAssign] = useState("");
  if (!student) return null;
  const program = student.programSlug ? getProgram(student.programSlug) : undefined;
  const history = submissionsForStudent(student.id).filter(
    (item) => typeof item.grade === "number",
  );
  const own = certificates.filter((item) => item.studentId === student.id);
  const application = applications.find((item) => item.email === student.email);
  const eligibility = enrollmentEligibility(student.documentNumber);
  const activity = activityForStudent(student.id);
  const available = courses.filter(
    (course) => !student.enrollments.some((item) => item.courseSlug === course.slug),
  );

  return (
    <>
      <PortalHeader
        back={{ to: "/institucional/estudiantes", label: "Estudiantes" }}
        eyebrow="Ficha del estudiante"
        title={student.name}
        description={`${student.email} · estudiante desde ${formatDate(student.joinedAt)}`}
        actions={<StatusBadge status={student.status} className="text-sm" />}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Panel title="Cursos asignados" flush>
            <ul className="divide-y">
              {student.enrollments.map((enrollment) => {
                const course = getCourse(enrollment.courseSlug);
                return (
                  <li
                    key={enrollment.courseSlug}
                    className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto_11rem] sm:items-center"
                  >
                    <div>
                      <Link
                        to="/institucional/academico/$slug"
                        params={{ slug: enrollment.courseSlug }}
                        className="font-semibold text-primary hover:text-teal"
                      >
                        {course?.title}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        Avatar: {getCourseTeacher(enrollment.courseSlug)?.name} · inicio{" "}
                        {formatDate(enrollment.startedAt)}
                      </p>
                    </div>
                    <StatusBadge status={enrollment.status} />
                    <ProgressLine value={enrollmentProgress(enrollment)} />
                  </li>
                );
              })}
            </ul>
            {!eligibility.eligible ? (
              <p className="border-t px-5 py-4 text-sm text-muted-foreground">
                {eligibility.reason}. Podrá inscribirse en otro curso cuando lo finalice (una
                cédula, un curso activo).
              </p>
            ) : (
              <div className="flex flex-col gap-2 border-t px-5 py-4 sm:flex-row">
                <Select value={assign} onValueChange={setAssign}>
                  <SelectTrigger className="sm:w-72">
                    <SelectValue placeholder="Asignar otro curso" />
                  </SelectTrigger>
                  <SelectContent>
                    {available.map((course) => (
                      <SelectItem key={course.slug} value={course.slug}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  disabled={!assign}
                  onClick={() => {
                    notifyPreview("Curso asignado");
                    setAssign("");
                  }}
                >
                  <Plus className="h-4 w-4" />
                  Asignar
                </Button>
              </div>
            )}
          </Panel>

          <Panel
            title="Historial académico"
            description={`Promedio general ${formatGrade(averageGrade(history))}`}
            flush
          >
            <Table>
              <TableHeader>
                <TableRow className="bg-mist/60 hover:bg-mist/60">
                  <TableHead>Actividad</TableHead>
                  <TableHead className="hidden md:table-cell">Curso</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Nota</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.map((item) => {
                  const assessment = getAssessment(item.assessmentId);
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="max-w-64 truncate">{assessment?.title}</TableCell>
                      <TableCell className="hidden text-muted-foreground md:table-cell">
                        {getCourse(assessment?.courseSlug ?? "")?.title}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        {formatGrade(item.grade)}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Panel>
        </div>

        <aside className="space-y-6">
          <Panel title="Datos personales">
            <div className="mb-5 flex items-center gap-3">
              <PersonAvatar name={student.name} size="lg" />
              <div>
                <p className="font-bold text-primary">{student.name}</p>
                <p className="text-xs text-muted-foreground">{student.phone}</p>
              </div>
            </div>
            <DetailList
              columns={1}
              items={[
                { label: "Documento", value: `${student.documentType} ${student.documentNumber}` },
                { label: "Fecha de nacimiento", value: formatDate(student.birthDate) },
                { label: "Residencia", value: `${student.neighborhood}, ${student.municipality}` },
                { label: "Programa", value: program?.title ?? "Cursos individuales" },
              ]}
            />
          </Panel>
          <Panel title="Inscripción y documentación">
            <DetailList
              columns={1}
              items={[
                {
                  label: "Solicitud de inscripción",
                  value: application ? (
                    <Link
                      to="/institucional/inscripciones/$id"
                      params={{ id: application.id }}
                      className="text-primary hover:text-teal"
                    >
                      {application.id} · {application.status}
                    </Link>
                  ) : (
                    "Registrada antes del formulario en línea"
                  ),
                },
                { label: "Documentación", value: <StatusBadge status={student.documentation} /> },
                { label: "Acceso a la plataforma", value: <StatusBadge status={student.status} /> },
              ]}
            />
            {student.documentation !== "completa" && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4 w-full"
                onClick={() => notifyPreview("Recordatorio de documentación")}
              >
                Solicitar documentación
              </Button>
            )}
          </Panel>
          <Panel title="Actividad en la plataforma" flush>
            <div className="px-5 py-4">
              <DetailList
                columns={2}
                items={[
                  {
                    label: "Registro",
                    value: activity?.registeredAt
                      ? `${formatDate(activity.registeredAt.date)} · ${activity.registeredAt.time}`
                      : "Sin registrarse",
                  },
                  {
                    label: "Último ingreso",
                    value: activity?.lastLogin
                      ? `${formatDate(activity.lastLogin.date)} · ${activity.lastLogin.time}`
                      : "Nunca",
                  },
                  { label: "Ingresos", value: activity?.loginCount ?? 0 },
                  { label: "Videos abiertos", value: activity?.videoOpens ?? 0 },
                ]}
              />
            </div>
            {activity?.events.length ? (
              <ul className="divide-y border-t">
                {activity.events.slice(0, 7).map((event, index) => (
                  <li
                    key={`${event.date}-${event.time}-${index}`}
                    className="flex gap-3 px-5 py-2.5 text-sm"
                  >
                    <span className="w-24 shrink-0 text-xs text-muted-foreground">
                      {formatDate(event.date)} · {event.time}
                    </span>
                    <span className="min-w-0 flex-1">{event.detail}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </Panel>
          <Panel title="Certificados" flush>
            {own.length ? (
              <ul className="divide-y">
                {own.map((item) => (
                  <li key={item.code} className="px-5 py-3 text-sm">
                    <p className="font-semibold text-primary">
                      {getCourse(item.courseSlug)?.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.code} · {item.status}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-4 text-sm text-muted-foreground">Sin certificados emitidos.</p>
            )}
          </Panel>
        </aside>
      </div>
    </>
  );
}
