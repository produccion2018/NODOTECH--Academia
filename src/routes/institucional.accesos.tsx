import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, RotateCw, Send } from "lucide-react";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FilterPills,
  Panel,
  PortalHeader,
  StatStrip,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import {
  DEMO_TODAY,
  applicationItemTitle,
  applications,
  formatDate,
  invitations as seed,
  students,
  type Invitation,
} from "@/data/academic-demo";
import { courses, getCourse } from "@/data/catalog";

export const Route = createFileRoute("/institucional/accesos")({
  head: () => ({ meta: [{ title: "Accesos e invitaciones | Portal institucional" }] }),
  component: AccessPage,
});

type Filter = "todas" | Invitation["status"];

function AccessPage() {
  const [list, setList] = useState<Invitation[]>(seed);
  const [filter, setFilter] = useState<Filter>("todas");
  const [draft, setDraft] = useState({ name: "", email: "", course: "" });
  const approvedWithoutInvite = applications.filter(
    (item) => item.status === "aprobada" && !list.some((invite) => invite.email === item.email),
  );
  const withAccess = students.filter((item) => item.status === "activo");
  const pendingActivation = students.filter((item) => item.status === "pendiente de activación");
  const visible = list.filter((item) => filter === "todas" || item.status === filter);

  function create(event: React.FormEvent) {
    event.preventDefault();
    const expires = new Date(`${DEMO_TODAY}T12:00:00Z`);
    expires.setUTCDate(expires.getUTCDate() + 14);
    setList([
      {
        id: `INV-${311 + list.length - seed.length}`,
        name: draft.name,
        email: draft.email,
        courseSlug: draft.course,
        status: "enviada",
        sentAt: DEMO_TODAY,
        expiresAt: expires.toISOString().slice(0, 10),
      },
      ...list,
    ]);
    setDraft({ name: "", email: "", course: "" });
    notifyPreview("Invitación creada (no se envió ningún correo)");
  }

  function resend(id: string) {
    setList(
      list.map((item) =>
        item.id === id ? { ...item, status: "enviada", sentAt: DEMO_TODAY } : item,
      ),
    );
    notifyPreview("Reenvío simulado de la invitación");
  }

  return (
    <>
      <PortalHeader
        eyebrow="Comunidad"
        title="Accesos e invitaciones"
        description="Cuando una inscripción se aprueba, el estudiante recibe una invitación para activar su cuenta y entrar a su aula."
      />
      <StatStrip
        items={[
          { label: "Estudiantes con acceso", value: withAccess.length },
          { label: "Pendientes de activación", value: pendingActivation.length },
          {
            label: "Invitaciones enviadas",
            value: list.filter((item) => item.status === "enviada").length,
          },
          {
            label: "Invitaciones vencidas",
            value: list.filter((item) => item.status === "vencida").length,
          },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.6fr]">
        <div className="space-y-6">
          <Panel title="Crear invitación">
            <form onSubmit={create} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="i-name">Nombre del estudiante</Label>
                <Input
                  id="i-name"
                  required
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="i-email">Correo electrónico</Label>
                <Input
                  id="i-email"
                  type="email"
                  required
                  value={draft.email}
                  onChange={(event) => setDraft({ ...draft, email: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Curso de ingreso</Label>
                <Select
                  value={draft.course}
                  onValueChange={(value) => setDraft({ ...draft, course: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Elige un curso" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.slug} value={course.slug}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="submit"
                disabled={!draft.course}
                className="w-full bg-primary text-primary-foreground"
              >
                <Send className="h-4 w-4" />
                Crear invitación
              </Button>
              <p className="text-xs text-muted-foreground">
                Vista previa: no se envían correos reales en esta etapa.
              </p>
            </form>
          </Panel>
          {approvedWithoutInvite.length > 0 && (
            <Panel title="Aprobados sin invitación" flush>
              <ul className="divide-y">
                {approvedWithoutInvite.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-primary">{item.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {applicationItemTitle(item)}
                      </span>
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setDraft({
                          name: item.name,
                          email: item.email,
                          course: item.itemType === "course" ? item.itemSlug : "",
                        })
                      }
                    >
                      Usar datos
                    </Button>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <FilterPills<Filter>
              value={filter}
              onChange={setFilter}
              options={(["todas", "enviada", "aceptada", "vencida"] as const).map((value) => ({
                value,
                label:
                  value === "todas"
                    ? "Todas"
                    : value.charAt(0).toUpperCase() + value.slice(1) + "s",
                count: list.filter((item) => value === "todas" || item.status === value).length,
              }))}
            />
            <div className="mt-4 overflow-hidden rounded-2xl border bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="bg-mist/60 hover:bg-mist/60">
                    <TableHead>Invitado</TableHead>
                    <TableHead className="hidden md:table-cell">Curso</TableHead>
                    <TableHead className="hidden sm:table-cell">Enviada</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">
                      <span className="sr-only">Acción</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visible.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <p className="font-semibold text-primary">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.email}</p>
                      </TableCell>
                      <TableCell className="hidden text-sm md:table-cell">
                        {getCourse(item.courseSlug)?.title}
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">
                        {formatDate(item.sentAt)}
                        <p className="text-xs">vence {formatDate(item.expiresAt)}</p>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={item.status} />
                      </TableCell>
                      <TableCell className="text-right">
                        {item.status !== "aceptada" && (
                          <Button size="sm" variant="ghost" onClick={() => resend(item.id)}>
                            <RotateCw className="h-4 w-4" />
                            <span className="sr-only sm:not-sr-only">Reenviar</span>
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <Panel title="Pendientes de activación" flush>
            <ul className="divide-y">
              {pendingActivation.map((item) => (
                <li key={item.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                  <Mail className="h-4 w-4 text-teal" />
                  <Link
                    to="/institucional/estudiantes/$id"
                    params={{ id: item.id }}
                    className="min-w-0 flex-1 font-semibold text-primary hover:text-teal"
                  >
                    {item.name}
                  </Link>
                  <span className="text-xs text-muted-foreground">
                    desde {formatDate(item.joinedAt)}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
