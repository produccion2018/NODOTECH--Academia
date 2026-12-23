import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { db as supabase } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import { processEmailOutbox } from "@/lib/email.functions";

export const Route = createFileRoute("/admin/correos")({
  head: () => ({ meta: [{ title: "Correos | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: EmailsAdmin,
});

type Email = {
  id: string;
  event: string;
  to_address: string | null;
  to_admins: boolean;
  subject: string;
  status: string;
  attempts: number;
  last_error: string | null;
  created_at: string;
  sent_at: string | null;
};

const statusText: Record<string, string> = {
  pendiente: "Pendiente",
  enviado: "Enviado",
  error: "Error",
  sin_configurar: "Sin configurar",
  desactivado: "Desactivado en Configuración",
};

/** Registro de avisos. La solicitud o el cambio de estado existen aunque el correo falle. */
function EmailsAdmin() {
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");
  const emails = useQuery({
    queryKey: ["admin-outbox"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("email_outbox")
        .select(
          "id,event,to_address,to_admins,subject,status,attempts,last_error,created_at,sent_at",
        )
        .order("created_at", { ascending: false })
        .limit(300);
      if (error) throw error;
      return data as Email[];
    },
  });
  async function processNow() {
    setMessage("Procesando…");
    try {
      const result = await processEmailOutbox();
      setMessage(
        "reason" in result && result.reason
          ? `No se pudo procesar: ${result.reason}.`
          : result.processed === 0
            ? "No había correos pendientes."
            : `Procesados ${result.processed}. Enviados: ${"sent" in result ? result.sent : 0}.`,
      );
    } catch (error) {
      setMessage(`No se pudo procesar: ${error instanceof Error ? error.message : "error"}`);
    }
    await queryClient.invalidateQueries({ queryKey: ["admin-outbox"] });
  }
  async function retry(row: Email) {
    const { error } = await supabase.rpc("owner_retry_email", { _id: row.id });
    if (error) return setMessage(describeDbError(error));
    await processNow();
  }
  const columns: Column<Email>[] = [
    { key: "asunto", header: "Asunto", primary: true, cell: (r) => r.subject },
    {
      key: "para",
      header: "Para",
      cell: (r) => (r.to_admins ? "Propietarios" : (r.to_address ?? "—")),
    },
    { key: "fecha", header: "Creado", cell: (r) => new Date(r.created_at).toLocaleString("es-CO") },
    { key: "estado", header: "Estado", cell: (r) => statusText[r.status] ?? r.status },
    {
      key: "detalle",
      header: "Detalle",
      cell: (r) =>
        r.last_error ??
        (r.sent_at ? `Enviado ${new Date(r.sent_at).toLocaleString("es-CO")}` : "—"),
    },
    {
      key: "acciones",
      header: "Acciones",
      cell: (r) =>
        r.status === "error" || r.status === "sin_configurar" ? (
          <Button variant="outline" size="sm" className="min-h-11" onClick={() => retry(r)}>
            Reintentar
          </Button>
        ) : null,
    },
  ];
  return (
    <AdminShell title="Correos">
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
        Cada aviso (nueva inscripción, cambio de estado, trabajo final, certificado) queda
        registrado aquí. Se envía con Resend cuando el servidor tiene la clave y un remitente
        verificado; si faltan, el aviso queda “Sin configurar” y no se da por enviado.
      </p>
      <Button className="mt-4 min-h-11" onClick={processNow}>
        Enviar pendientes ahora
      </Button>
      {message && (
        <p role="status" className="mt-3 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      <div className="mt-6">
        {emails.error ? (
          <p className="text-sm text-destructive">{describeDbError(emails.error)}</p>
        ) : (
          <ResponsiveTable
            caption="Registro de correos"
            rows={emails.data ?? []}
            columns={columns}
            rowKey={(r) => r.id}
          />
        )}
      </div>
    </AdminShell>
  );
}
