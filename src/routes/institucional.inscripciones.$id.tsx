import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, FileWarning, FileCheck2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DetailList,
  Panel,
  PersonAvatar,
  PortalHeader,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import {
  applicationItemTitle,
  formatDate,
  getApplication,
  type ApplicationStatus,
} from "@/data/academic-demo";

export const Route = createFileRoute("/institucional/inscripciones/$id")({
  loader: ({ params }) => {
    if (!getApplication(params.id)) throw notFound();
    return { id: params.id };
  },
  head: () => ({ meta: [{ title: "Ficha de inscripción | Portal institucional" }] }),
  component: ApplicationDetailPage,
});

function ApplicationDetailPage() {
  const { id } = Route.useLoaderData();
  const application = getApplication(id);
  const [status, setStatus] = useState<ApplicationStatus>(application?.status ?? "nueva");
  const [reason, setReason] = useState(application?.decisionReason ?? "");
  if (!application) return null;
  const closed = status === "aprobada" || status === "rechazada";

  function decide(next: ApplicationStatus, label: string) {
    setStatus(next);
    notifyPreview(label);
  }

  return (
    <>
      <PortalHeader
        back={{ to: "/institucional/inscripciones", label: "Inscripciones" }}
        eyebrow={`Solicitud ${application.id}`}
        title={application.name}
        description={`Recibida el ${formatDate(application.createdAt)} para ${applicationItemTitle(application)}.`}
        actions={<StatusBadge status={status} className="text-sm" />}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Panel title="Datos personales">
            <div className="mb-5 flex items-center gap-3">
              <PersonAvatar name={application.name} />
              <div>
                <p className="font-bold text-primary">{application.name}</p>
                <p className="text-xs text-muted-foreground">{application.email}</p>
              </div>
            </div>
            <DetailList
              items={[
                {
                  label: "Documento",
                  value: `${application.documentType} ${application.documentNumber}`,
                },
                { label: "Teléfono", value: application.phone },
                { label: "Barrio", value: application.neighborhood },
                { label: "Municipio", value: "Cartagena de Indias, Bolívar" },
              ]}
            />
          </Panel>
          <Panel title="Formación solicitada">
            <DetailList
              items={[
                {
                  label: application.itemType === "program" ? "Programa" : "Curso",
                  value: applicationItemTitle(application),
                },
                { label: "Conocimientos previos", value: application.knowledgeLevel },
                { label: "Disponibilidad", value: application.availability },
              ]}
            />
            <p className="mt-5 text-xs font-medium text-muted-foreground">Motivación</p>
            <p className="mt-1 text-sm leading-6">{application.motivation}</p>
          </Panel>
          <Panel title="Documentación">
            <div className="flex items-center gap-3 text-sm">
              {application.residenceDocument ? (
                <FileCheck2 className="h-5 w-5 text-success" />
              ) : (
                <FileWarning className="h-5 w-5 text-destructive" />
              )}
              <span className="flex-1">Certificado de residencia</span>
              {application.residenceDocument ? (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => notifyPreview("Visor de documentos")}
                >
                  Ver documento
                </Button>
              ) : (
                <span className="text-xs text-destructive">No cargado</span>
              )}
            </div>
          </Panel>
        </div>

        <aside className="space-y-6">
          <Panel title="Decisión">
            <div className="space-y-2">
              <Label htmlFor="reason">Observación para el aspirante</Label>
              <Textarea
                id="reason"
                rows={4}
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                placeholder="Motivo de la decisión o documento faltante."
                disabled={closed}
              />
            </div>
            {closed ? (
              <div className="mt-4 space-y-3">
                <p className="text-sm text-muted-foreground">
                  Solicitud {status}.
                  {status === "aprobada"
                    ? " El siguiente paso es enviar la invitación de acceso."
                    : ""}
                </p>
                {status === "aprobada" && (
                  <Button asChild className="w-full bg-primary text-primary-foreground">
                    <Link to="/institucional/accesos">Crear invitación de acceso</Link>
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full"
                  onClick={() => setStatus("pendiente")}
                >
                  Reabrir solicitud
                </Button>
              </div>
            ) : (
              <div className="mt-4 grid gap-2">
                <Button
                  className="bg-success text-success-foreground hover:bg-success/90"
                  onClick={() => decide("aprobada", "Solicitud aprobada")}
                >
                  <Check className="h-4 w-4" />
                  Aprobar
                </Button>
                <Button
                  variant="outline"
                  onClick={() => decide("requiere documentación", "Documentación solicitada")}
                >
                  <FileWarning className="h-4 w-4" />
                  Solicitar documentación
                </Button>
                <Button
                  variant="outline"
                  className="text-destructive hover:text-destructive"
                  disabled={!reason.trim()}
                  onClick={() => decide("rechazada", "Solicitud rechazada")}
                >
                  <X className="h-4 w-4" />
                  Rechazar
                </Button>
                {!reason.trim() && (
                  <p className="text-xs text-muted-foreground">
                    Para rechazar, escribe primero el motivo.
                  </p>
                )}
              </div>
            )}
          </Panel>
          <Panel title="Requisitos">
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-success" />
                Formulario completo
              </li>
              <li className="flex items-center gap-2">
                {application.residenceDocument ? (
                  <Check className="h-4 w-4 text-success" />
                ) : (
                  <X className="h-4 w-4 text-destructive" />
                )}
                Residencia en Cartagena de Indias
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-success" />
                Autorización de tratamiento de datos
              </li>
            </ul>
          </Panel>
        </aside>
      </div>
    </>
  );
}
