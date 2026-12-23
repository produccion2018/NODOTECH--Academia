import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldAlert, ShieldCheck, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Panel, PersonAvatar, PortalHeader, StatStrip } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getAdminTeachingContext } from "@/components/portal/teacher-context";
import { activityLog, admins, formatDate, getAdmin } from "@/data/academic-demo";

export const Route = createFileRoute("/institucional/equipo")({
  head: () => ({ meta: [{ title: "Equipo y actividad | Portal institucional" }] }),
  component: TeamPage,
});

function TeamPage() {
  const team = admins.map((admin) => ({ ...getAdminTeachingContext(admin.id), admin }));
  const withoutTwoFactor = admins.filter((admin) => !admin.twoFactor);
  return (
    <>
      <PortalHeader
        eyebrow="Institución"
        title="Equipo y actividad"
        description="Integrantes con acceso al portal institucional. Todos ven lo mismo; cada uno califica y acompaña solo los cursos de los avatares que graba."
        actions={
          <Button
            variant="outline"
            onClick={() => notifyPreview("Invitación de un nuevo integrante")}
          >
            <UserPlus className="h-4 w-4" />
            Agregar integrante
          </Button>
        }
      />
      <StatStrip
        items={[
          { label: "Integrantes", value: admins.length },
          {
            label: "Con verificación en dos pasos",
            value: `${admins.length - withoutTwoFactor.length} de ${admins.length}`,
            ...(withoutTwoFactor.length
              ? { hint: `Pendiente: ${withoutTwoFactor.map((admin) => admin.name).join(", ")}` }
              : {}),
          },
          {
            label: "Avatares asignados",
            value: team.reduce((sum, item) => sum + item.avatars.length, 0),
          },
          { label: "Acciones registradas", value: activityLog.length, hint: "Últimos 7 días" },
        ]}
      />

      <div className="mt-8 space-y-6">
        <Panel title="Integrantes" flush>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Integrante</TableHead>
                  <TableHead>Avatares y cursos a cargo</TableHead>
                  <TableHead>Por corregir</TableHead>
                  <TableHead>Dos pasos</TableHead>
                  <TableHead>Último acceso</TableHead>
                  <TableHead className="text-right">Espacio</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {team.map(({ admin, avatars, courses, toReview }) => (
                  <TableRow key={admin.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <PersonAvatar name={admin.name} size="sm" />
                        <div>
                          <p className="font-semibold text-primary">{admin.name}</p>
                          <p className="text-xs text-muted-foreground">{admin.role}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-72">
                      <p className="text-sm">
                        {avatars.map((avatar) => avatar.name).join(", ") || "Sin avatares"}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {courses.map((course) => course.title).join(" · ") || "Sin cursos"}
                      </p>
                    </TableCell>
                    <TableCell>{toReview.length}</TableCell>
                    <TableCell>
                      {admin.twoFactor ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
                          <ShieldCheck className="h-4 w-4" />
                          Activa
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            notifyPreview(`Recordatorio de activar la verificación a ${admin.name}`)
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-destructive hover:underline"
                        >
                          <ShieldAlert className="h-4 w-4" />
                          Sin activar
                        </button>
                      )}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm">
                      {formatDate(admin.lastAccess)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button asChild size="sm" variant="outline">
                        <Link to="/docente">Abrir</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="border-t px-5 py-3 text-xs text-muted-foreground">
            El acceso con usuario, contraseña y verificación en dos pasos se conecta en la etapa de
            backend. Esta vista muestra cómo se verá el control.
          </p>
        </Panel>

        <Panel
          title="Actividad del equipo"
          description="Lo que hizo cada integrante, visible para todos"
          flush
        >
          <ul className="divide-y">
            {activityLog.map((entry) => (
              <li key={entry.id} className="flex items-start gap-3 px-5 py-3 text-sm">
                <span className="w-28 shrink-0 text-xs text-muted-foreground">
                  {formatDate(entry.date)} · {entry.time}
                </span>
                <p className="min-w-0 flex-1">
                  <span className="font-semibold text-primary">
                    {getAdmin(entry.adminId)?.name}
                  </span>{" "}
                  {entry.action.charAt(0).toLowerCase() + entry.action.slice(1)}{" "}
                  <span className="text-foreground">{entry.target}</span>
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
