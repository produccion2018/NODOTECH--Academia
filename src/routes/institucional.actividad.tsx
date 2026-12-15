import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  Panel,
  PortalHeader,
  StatStrip,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import {
  DEMO_TODAY,
  attendanceFor,
  attendancePercent,
  attendanceRules,
  daysUntil,
  formatDate,
  invitations,
  studentActivity,
  students,
  type StudentActivity,
} from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

export const Route = createFileRoute("/institucional/actividad")({
  head: () => ({ meta: [{ title: "Actividad de estudiantes | Portal institucional" }] }),
  component: StudentActivityPage,
});

type Filter = "todos" | "semana" | "inactivos" | "sin-registro";

function activityState(activity: StudentActivity | undefined) {
  if (!activity?.registeredAt) return "sin registrarse";
  const days = activity.lastLogin ? daysUntil(activity.lastLogin.date, DEMO_TODAY) : 99;
  if (days === 0) return "ingresó hoy";
  if (days <= 7) return "activo esta semana";
  return `sin ingresar hace ${days} días`;
}

function StateBadge({ state }: { state: string }) {
  const status = state.startsWith("sin ingresar")
    ? "vencida"
    : state === "sin registrarse"
      ? "pendiente"
      : "activo";
  return (
    <span
      className={
        status === "activo"
          ? "whitespace-nowrap rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-semibold text-success"
          : status === "pendiente"
            ? "whitespace-nowrap rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-graphite"
            : "whitespace-nowrap rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-semibold text-destructive"
      }
    >
      {state.charAt(0).toUpperCase() + state.slice(1)}
    </span>
  );
}

function StudentActivityPage() {
  const [filter, setFilter] = useState<Filter>("todos");
  const rows = students.map((student) => {
    const activity = studentActivity.find((item) => item.studentId === student.id);
    const current =
      student.enrollments.find((item) => item.status === "en curso") ?? student.enrollments[0];
    const entries = current ? attendanceFor(student.id, current.courseSlug) : [];
    return {
      student,
      activity,
      state: activityState(activity),
      attendance: entries.length ? attendancePercent(entries) : undefined,
    };
  });
  const registered = rows.filter((row) => row.activity?.registeredAt);
  const today = rows.filter((row) => row.state === "ingresó hoy");
  const week = rows.filter(
    (row) => row.state === "ingresó hoy" || row.state === "activo esta semana",
  );
  const inactive = rows.filter((row) => row.state.startsWith("sin ingresar"));
  const unregistered = rows.filter((row) => row.state === "sin registrarse");
  const visible =
    filter === "semana"
      ? week
      : filter === "inactivos"
        ? inactive
        : filter === "sin-registro"
          ? unregistered
          : rows;
  const pendingInvites = invitations.filter((item) => item.status !== "aceptada");
  const videoOpens = studentActivity.reduce((sum, item) => sum + item.videoOpens, 0);

  return (
    <>
      <PortalHeader
        eyebrow="Comunidad"
        title="Actividad de estudiantes"
        description="Cuándo se registró cada estudiante, cuándo y cuántas veces entró, y qué clases abrió. Para hacer el balance del cuatrimestre."
        actions={
          <Button
            variant="outline"
            onClick={() => notifyPreview("Exportación de la actividad a Excel")}
          >
            <Download className="h-4 w-4" />
            Exportar
          </Button>
        }
      />
      <StatStrip
        items={[
          {
            label: "Registrados",
            value: `${registered.length} de ${rows.length}`,
            hint: `${unregistered.length} con invitación sin usar`,
          },
          { label: "Ingresaron hoy", value: today.length },
          { label: "Activos esta semana", value: week.length },
          {
            label: "Videos abiertos",
            value: videoOpens,
            hint: `${inactive.length} sin ingresar hace más de 7 días`,
          },
        ]}
      />

      <div className="mt-8 space-y-6">
        <FilterPills
          value={filter}
          onChange={setFilter}
          options={[
            { value: "todos", label: "Todos", count: rows.length },
            { value: "semana", label: "Activos esta semana", count: week.length },
            { value: "inactivos", label: "Sin ingresar", count: inactive.length },
            { value: "sin-registro", label: "Sin registrarse", count: unregistered.length },
          ]}
        />
        <div className="overflow-x-auto rounded-2xl border bg-card">
          {visible.length ? (
            <Table>
              <TableHeader>
                <TableRow className="bg-mist/60 hover:bg-mist/60">
                  <TableHead>Estudiante</TableHead>
                  <TableHead>Registro</TableHead>
                  <TableHead>Último ingreso</TableHead>
                  <TableHead className="text-right">Ingresos</TableHead>
                  <TableHead className="text-right">Videos abiertos</TableHead>
                  <TableHead className="text-right">Cuestionarios</TableHead>
                  <TableHead className="text-right">Asistencia</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visible.map(({ student, activity, state, attendance }) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <Link
                        to="/institucional/estudiantes/$id"
                        params={{ id: student.id }}
                        className="font-semibold text-primary hover:text-teal"
                      >
                        {student.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {student.documentType} {student.documentNumber}
                      </p>
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm">
                      {activity?.registeredAt
                        ? `${formatDate(activity.registeredAt.date)} · ${activity.registeredAt.time}`
                        : "—"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm">
                      {activity?.lastLogin
                        ? `${formatDate(activity.lastLogin.date)} · ${activity.lastLogin.time}`
                        : "Nunca"}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {activity?.loginCount ?? 0}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {activity?.videoOpens ?? 0}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {activity?.quizzesTaken ?? 0}
                    </TableCell>
                    <TableCell
                      className={`text-right font-semibold tabular-nums ${
                        attendance !== undefined && attendance < attendanceRules.minimumPercent
                          ? "text-destructive"
                          : ""
                      }`}
                    >
                      {attendance !== undefined ? `${attendance}%` : "—"}
                    </TableCell>
                    <TableCell>
                      <StateBadge state={state} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState title="No hay estudiantes en este filtro" />
          )}
        </div>

        <Panel
          title="Invitaciones sin usar"
          description="Inscripciones aprobadas que todavía no crearon su cuenta"
          flush
        >
          <ul className="divide-y">
            {pendingInvites.map((invite) => (
              <li key={invite.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                <span className="min-w-0 flex-1">
                  <span className="font-semibold text-primary">{invite.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {getCourse(invite.courseSlug)?.title} · enviada el {formatDate(invite.sentAt)}
                  </span>
                </span>
                <StatusBadge status={invite.status} />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => notifyPreview(`Reenvío de la invitación a ${invite.name}`)}
                >
                  Reenviar
                </Button>
              </li>
            ))}
          </ul>
        </Panel>

        <p className="text-xs leading-5 text-muted-foreground">
          La plataforma registra cada ingreso y cada clic en "Ver la clase en YouTube". Cuánto
          tiempo se vio cada video lo informa YouTube Analytics del canal en totales, no por
          persona. Por eso el avance de cada estudiante se confirma con los cuestionarios.
        </p>
      </div>
    </>
  );
}
