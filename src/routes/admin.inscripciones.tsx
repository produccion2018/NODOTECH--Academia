import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ConfirmAction, ResponsiveTable, StatusBadge, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/use-current-user";
import { supabase } from "@/integrations/supabase/client";
import { db, describeDbError } from "@/lib/admin";
import { isApproved } from "@/lib/learning-path";

export const Route = createFileRoute("/admin/inscripciones")({
  head: () => ({
    meta: [{ title: "Inscripciones | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: EnrollmentsAdmin,
});

type Row = {
  id: string;
  user_id: string;
  item_type: string;
  item_slug: string;
  item_title: string;
  status: string;
  availability: string;
  knowledge_level: string;
  residence_document_path: string | null;
  created_at: string;
};

function badge(status: string) {
  if (isApproved(status)) return "aprobado" as const;
  if (/rech|reject/i.test(status)) return "rechazado" as const;
  return "pendiente" as const;
}

function EnrollmentsAdmin() {
  const { user } = useCurrentUser();
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState<"todas" | "pendiente" | "aprobado" | "rechazado">(
    "pendiente",
  );

  const enrollments = useQuery({
    queryKey: ["admin-enrollments"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("enrollments")
        .select(
          "id,user_id,item_type,item_slug,item_title,status,availability,knowledge_level,residence_document_path,created_at",
        )
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Row[];
    },
  });
  const progress = useQuery({
    queryKey: ["admin-progress"],
    queryFn: async () => {
      const { data, error } = await supabase.from("lesson_progress").select("user_id,course_slug");
      if (error) throw error;
      return data;
    },
  });

  async function decide(row: Row, status: "approved" | "rejected") {
    setMessage("");
    const { error } = await supabase
      .from("enrollments")
      .update({ status, decided_at: new Date().toISOString(), decided_by: user?.id ?? null })
      .eq("id", row.id);
    if (error) {
      setMessage(`No se pudo guardar: ${describeDbError(error)}`);
      return;
    }
    await db.from("admin_audit_log").insert({
      actor_id: user?.id,
      action: status === "approved" ? "aprobar inscripción" : "rechazar inscripción",
      target: row.id,
      detail: { item: row.item_slug },
    });
    setMessage(
      status === "approved"
        ? `Inscripción aprobada: ${row.item_title}.`
        : `Inscripción rechazada: ${row.item_title}.`,
    );
    await queryClient.invalidateQueries({ queryKey: ["admin-enrollments"] });
  }

  async function openDocument(path: string) {
    const { data, error } = await supabase.storage
      .from("residence-documents")
      .createSignedUrl(path, 120);
    if (error || !data) setMessage(`No se pudo abrir el soporte: ${error?.message ?? ""}`);
    else window.open(data.signedUrl, "_blank", "noopener");
  }

  const rows = (enrollments.data ?? []).filter(
    (r) => filter === "todas" || badge(r.status) === filter,
  );
  const classesDone = (r: Row) =>
    (progress.data ?? []).filter((p) => p.user_id === r.user_id && p.course_slug === r.item_slug)
      .length;

  const columns: Column<Row>[] = [
    {
      key: "item",
      header: "Programa",
      primary: true,
      cell: (r) => `${r.item_title} (${r.item_type === "program" ? "carrera" : "curso"})`,
    },
    {
      key: "fecha",
      header: "Solicitud",
      cell: (r) => new Date(r.created_at).toLocaleDateString("es-CO"),
    },
    {
      key: "perfil",
      header: "Nivel y turno",
      cell: (r) => `${r.knowledge_level} · ${r.availability}`,
    },
    {
      key: "avance",
      header: "Clases completadas",
      cell: (r) => (progress.data ? classesDone(r) : "…"),
    },
    { key: "estado", header: "Estado", cell: (r) => <StatusBadge status={badge(r.status)} /> },
    {
      key: "acciones",
      header: "Acciones",
      cell: (r) => (
        <div className="flex flex-wrap gap-2">
          {r.residence_document_path && (
            <Button
              variant="outline"
              size="sm"
              className="min-h-11"
              onClick={() => openDocument(r.residence_document_path!)}
            >
              Ver soporte
            </Button>
          )}
          {!isApproved(r.status) && (
            <Button size="sm" className="min-h-11" onClick={() => decide(r, "approved")}>
              Aprobar
            </Button>
          )}
          {badge(r.status) !== "rechazado" && (
            <ConfirmAction
              trigger={
                <Button variant="outline" size="sm" className="min-h-11">
                  Rechazar
                </Button>
              }
              title="¿Rechazar esta inscripción?"
              description="La persona no podrá entrar al aula de este programa. Queda registrado en la auditoría."
              confirmLabel="Rechazar"
              onConfirm={() => decide(r, "rejected")}
            />
          )}
        </div>
      ),
    },
  ];

  return (
    <AdminShell title="Estudiantes e inscripciones">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
        {(["pendiente", "aprobado", "rechazado", "todas"] as const).map((f) => (
          <Button
            key={f}
            variant={filter === f ? "default" : "outline"}
            size="sm"
            className="min-h-11 capitalize"
            onClick={() => setFilter(f)}
          >
            {f}
          </Button>
        ))}
      </div>
      {message && (
        <p role="status" className="mt-4 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      {enrollments.error ? (
        <p className="mt-6 text-sm text-destructive">
          No se pudieron leer las inscripciones: {describeDbError(enrollments.error)}
        </p>
      ) : enrollments.isLoading ? (
        <p className="mt-6 text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <div className="mt-6">
          <ResponsiveTable
            caption="Solicitudes de inscripción"
            rows={rows}
            columns={columns}
            rowKey={(r) => r.id}
          />
        </div>
      )}
    </AdminShell>
  );
}
