import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DetailList, Panel, PortalHeader } from "@/components/portal/PortalUi";
import { aiPolicy, quizTiming } from "@/data/quizzes";
import { courses } from "@/data/catalog";
import { notifyPreview } from "@/components/portal/notify";
import {
  academicRules,
  attendanceRules,
  shifts,
  cities,
  enrollmentWindow,
  formatDate,
  formatGrade,
} from "@/data/academic-demo";

export const Route = createFileRoute("/institucional/configuracion")({
  head: () => ({ meta: [{ title: "Configuración | Portal institucional" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(cities.map((city) => [city.id, city.active])),
  );
  const [channel, setChannel] = useState("");
  const [channelId, setChannelId] = useState("");
  const [windowDraft, setWindowDraft] = useState({
    opensAt: enrollmentWindow.opensAt,
    closesAt: enrollmentWindow.closesAt,
    capacity: String(enrollmentWindow.capacity),
  });

  function toggle(id: string, name: string, value: boolean) {
    setEnabled((current) => ({ ...current, [id]: value }));
    notifyPreview(`${value ? "Habilitación" : "Cierre"} de inscripciones en ${name}`);
  }

  return (
    <>
      <PortalHeader
        eyebrow="Institución"
        title="Configuración"
        description="Ciudades habilitadas, reglas de inscripción y de evaluación, y canal de publicación de las clases."
      />
      <div className="space-y-6">
        <Panel
          title="Periodo de inscripción"
          description={`${enrollmentWindow.term} · ${enrollmentWindow.received.toLocaleString("es-CO")} de ${enrollmentWindow.capacity.toLocaleString("es-CO")} cupos usados`}
        >
          <form
            className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end"
            onSubmit={(event) => {
              event.preventDefault();
              notifyPreview("Cambio del periodo de inscripción");
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="window-open">Abre</Label>
              <Input
                id="window-open"
                type="date"
                value={windowDraft.opensAt}
                onChange={(event) =>
                  setWindowDraft({ ...windowDraft, opensAt: event.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="window-close">Cierra</Label>
              <Input
                id="window-close"
                type="date"
                value={windowDraft.closesAt}
                onChange={(event) =>
                  setWindowDraft({ ...windowDraft, closesAt: event.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="window-capacity">Cupo máximo</Label>
              <Input
                id="window-capacity"
                type="number"
                min={1}
                value={windowDraft.capacity}
                onChange={(event) =>
                  setWindowDraft({ ...windowDraft, capacity: event.target.value })
                }
              />
            </div>
            <Button type="submit" variant="outline">
              Guardar
            </Button>
          </form>
          <p className="mt-3 text-xs text-muted-foreground">
            El sitio muestra "Inscripciones abiertas hasta" la fecha de cierre y los días que
            faltan. Al cerrar o completar el cupo, el formulario deja de recibir solicitudes.
          </p>
        </Panel>

        <Panel
          title="Ciudades habilitadas"
          description="Solo se aceptan inscripciones de personas que residen en una ciudad habilitada"
          flush
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ciudad</TableHead>
                  <TableHead>Departamento</TableHead>
                  <TableHead>Habilitada desde</TableHead>
                  <TableHead className="text-right">Inscripciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cities.map((city) => (
                  <TableRow key={city.id}>
                    <TableCell className="font-semibold text-primary">{city.name}</TableCell>
                    <TableCell className="text-muted-foreground">{city.department}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {enabled[city.id] ? (city.since ? formatDate(city.since) : "Hoy") : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {enabled[city.id] ? "Abiertas" : "Cerradas"}
                        </span>
                        <Switch
                          checked={enabled[city.id] ?? false}
                          onCheckedChange={(value) => toggle(city.id, city.name, value)}
                          aria-label={`Inscripciones en ${city.name}`}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Panel>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Panel title="Reglas de inscripción">
            <DetailList
              columns={1}
              items={[
                {
                  label: "Cursos activos por cédula",
                  value:
                    "Uno. Una misma cédula no puede estar en dos cursos o programas a la vez; se inscribe en otro al finalizar el actual.",
                },
                {
                  label: "Verificación de residencia",
                  value:
                    "Certificado de residencia o recibo de servicio público a nombre del aspirante. El número de cédula no indica la ciudad donde vive.",
                },
                {
                  label: "Lugar de expedición",
                  value:
                    "Se registra y se compara con las ciudades habilitadas como señal de alerta, no como prueba de residencia.",
                },
              ]}
            />
          </Panel>
          <Panel title="Reglas de evaluación">
            <DetailList
              columns={1}
              items={[
                {
                  label: "Entregas",
                  value:
                    "Fecha fija y tiempo límite. Mismo tema para todos, con ejercicios distintos para cada estudiante.",
                },
                {
                  label: "Entregas fuera de plazo",
                  value: academicRules.lateSubmissionsAccepted
                    ? "Se aceptan"
                    : "No se califican. La fecha límite es la que figura en el aula.",
                },
                {
                  label: "Reentregas",
                  value: `${academicRules.resubmissionsAllowed} por actividad cuando la corrección pide cambios, dentro de los 7 días siguientes`,
                },
                {
                  label: "Nota de aprobación",
                  value: `${formatGrade(academicRules.passingGrade)} sobre 5.0`,
                },
                { label: "Certificado", value: academicRules.certificateRequires },
              ]}
            />
          </Panel>
        </div>

        <Panel
          title="Turnos y asistencia"
          description="Cada clase se habilita a la hora del turno que eligió el estudiante. Después queda disponible para repasar."
        >
          <DetailList
            columns={3}
            items={[
              ...Object.entries(shifts).map(([name, time]) => ({
                label: `Turno ${name.toLowerCase()}`,
                value: `Se habilita a las ${time}`,
              })),
              {
                label: "Presente",
                value: `Conectarse y responder el cuestionario dentro de las ${attendanceRules.windowHours} horas siguientes`,
              },
              {
                label: "Fuera de horario",
                value: "Ver la clase después de la ventana cuenta como ausente",
              },
              {
                label: "Asistencia mínima",
                value: `${attendanceRules.minimumPercent}% para obtener el certificado`,
              },
            ]}
          />
        </Panel>

        <Panel
          title="Cuestionarios después de cada clase"
          description="Individuales, con tiempo límite y nota inmediata que suma al seguimiento"
        >
          <DetailList
            columns={3}
            items={[
              {
                label: "Sin IA",
                value: `${quizTiming.withoutAi} segundos por pregunta (10 preguntas = ${(quizTiming.withoutAi * 10) / 60} min)`,
              },
              {
                label: "Con IA permitida",
                value: `${quizTiming.withAi / 60} minutos por pregunta`,
              },
              {
                label: "Intentos",
                value: `${quizTiming.attempts}, sin volver a preguntas anteriores`,
              },
            ]}
          />
          <div className="mt-5 overflow-x-auto rounded-xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Curso</TableHead>
                  <TableHead>Uso de IA en cuestionarios y entregas</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <TableRow key={course.slug}>
                    <TableCell className="font-medium text-primary">{course.title}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {aiPolicy(course.slug)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Panel>

        <Panel
          title="Canal de YouTube"
          description="Al abrir una clase, el estudiante va al video en este canal"
        >
          <form
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
            onSubmit={(event) => {
              event.preventDefault();
              notifyPreview("Cambio del canal de YouTube");
            }}
          >
            <div className="flex-1 space-y-2">
              <Label htmlFor="youtube-channel">Dirección del canal</Label>
              <Input
                id="youtube-channel"
                type="url"
                value={channel}
                onChange={(event) => setChannel(event.target.value)}
                placeholder="https://www.youtube.com/@nodotech"
              />
              <Label htmlFor="youtube-channel-id" className="pt-2">
                ID del canal (para el botón oficial de suscripción)
              </Label>
              <Input
                id="youtube-channel-id"
                value={channelId}
                onChange={(event) => setChannelId(event.target.value)}
                placeholder="UC…"
              />
              <p className="text-xs text-muted-foreground">
                El canal todavía no está creado. Mientras tanto, los botones de video abren YouTube.
              </p>
            </div>
            <Button type="submit" variant="outline">
              Guardar
            </Button>
          </form>
        </Panel>
      </div>
    </>
  );
}
