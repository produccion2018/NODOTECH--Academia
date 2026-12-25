import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { db } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import { processEmailOutbox } from "@/lib/email.functions";
import { openStoredFile } from "@/lib/files";

export const Route = createFileRoute("/admin/entregas")({
  head: () => ({
    meta: [{ title: "Entregas de actividades | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: SubmissionsAdmin,
});

type Row = {
  id: string;
  enrollment_id: string | null;
  item_slug: string;
  class_id: string;
  activity_title: string;
  answer_text: string;
  link_url: string | null;
  file_id: string | null;
  status: "entregada" | "aprobada" | "devuelta";
  version: number;
  feedback: string | null;
  grade: number | null;
  updated_at: string;
  kind: "actividad" | "guia" | "preentrega" | "proyecto_final";
  due_at: string | null;
  late: boolean;
};
type Student = { enrollment_id: string; full_name: string; item_title: string };

const kindText = {
  actividad: "Actividad de clase",
  guia: "Guía de actividades",
  preentrega: "Preentrega",
  proyecto_final: "Proyecto final",
} as const;

const statusText = {
  entregada: "Por revisar",
  aprobada: "Aprobada",
  devuelta: "Devuelta",
} as const;

/** Revisión de las actividades entregadas desde el aula. La base solo muestra las del área del docente. */
function SubmissionsAdmin() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<"entregada" | "todas">("entregada");
  const [kind, setKind] = useState<"todas" | Row["kind"]>("todas");
  const [openId, setOpenId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const rows = useQuery({
    queryKey: ["admin-activity-submissions"],
    queryFn: async () => {
      const { data, error } = await db
        .from("activity_submissions")
        .select(
          "id,enrollment_id,item_slug,class_id,activity_title,answer_text,link_url,file_id,status,version,feedback,grade,updated_at,kind,due_at,late",
        )
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data as Row[];
    },
  });
  const students = useQuery({
    queryKey: ["admin-enrollment-names"],
    queryFn: async () => {
      const { data, error } = await db.rpc("teacher_students");
      if (error) throw error;
      return (data ?? []) as Student[];
    },
  });
  const who = (r: Row) => students.data?.find((s) => s.enrollment_id === r.enrollment_id);
  const visible = (rows.data ?? []).filter((r) => filter === "todas" || r.status === "entregada")
    .filter((r) => kind === "todas" || r.kind === kind);
  const columns: Column<Row>[] = [
    {
      key: "actividad",
      header: "Actividad",
      primary: true,
      cell: (r) => `${r.activity_title} (v${r.version})`,
    },
    { key: "tipo", header: "Tipo", cell: (r) => kindText[r.kind] ?? r.kind },
    { key: "persona", header: "Estudiante", cell: (r) => who(r)?.full_name ?? "—" },
    { key: "programa", header: "Programa", cell: (r) => who(r)?.item_title ?? r.item_slug },
    {
      key: "fecha",
      header: "Última entrega",
      cell: (r) => (
        <span>
          {new Date(r.updated_at).toLocaleDateString("es-CO")}
          {r.late && <span className="ml-2 font-semibold text-destructive">Tarde</span>}
        </span>
      ),
    },
    {
      key: "limite",
      header: "Fecha límite",
      cell: (r) => (r.due_at ? new Date(r.due_at).toLocaleDateString("es-CO") : "Sin fecha"),
    },
    { key: "estado", header: "Estado", cell: (r) => statusText[r.status] },
    {
      key: "acciones",
      header: "Acciones",
      cell: (r) => (
        <Button
          variant="outline"
          size="sm"
          className="min-h-11"
          onClick={() => setOpenId(openId === r.id ? null : r.id)}
        >
          {openId === r.id ? "Cerrar" : "Revisar"}
        </Button>
      ),
    },
  ];
  const open = rows.data?.find((r) => r.id === openId);

  return (
    <AdminShell title="Entregas de actividades">
      <div className="mb-4 flex flex-wrap gap-2">
        <Button
          variant={filter === "entregada" ? "default" : "outline"}
          className="min-h-11"
          onClick={() => setFilter("entregada")}
        >
          Por revisar
        </Button>
        <Button
          variant={filter === "todas" ? "default" : "outline"}
          className="min-h-11"
          onClick={() => setFilter("todas")}
        >
          Todas
        </Button>
        <label className="sr-only" htmlFor="tipo-entrega">
          Tipo de entrega
        </label>
        <select
          id="tipo-entrega"
          name="tipo-entrega"
          className="h-11 rounded-md border border-input bg-background px-3 text-sm"
          value={kind}
          onChange={(e) => setKind(e.target.value as typeof kind)}
        >
          <option value="todas">Todos los tipos</option>
          {Object.entries(kindText).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
      </div>
      {message && (
        <p role="status" className="mb-4 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      {rows.error ? (
        <p className="text-sm text-destructive">{describeDbError(rows.error)}</p>
      ) : rows.isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <ResponsiveTable
          caption="Actividades entregadas"
          rows={visible}
          columns={columns}
          rowKey={(r) => r.id}
        />
      )}
      {open && (
        <Review
          key={`${open.id}-${open.version}`}
          row={open}
          onDone={async (text) => {
            setMessage(text);
            setOpenId(null);
            void processEmailOutbox().catch(() => undefined);
            await queryClient.invalidateQueries({ queryKey: ["admin-activity-submissions"] });
          }}
        />
      )}
    </AdminShell>
  );
}

function Review({ row, onDone }: { row: Row; onDone: (text: string) => Promise<void> }) {
  const [feedback, setFeedback] = useState(row.feedback ?? "");
  const [grade, setGrade] = useState(row.grade?.toString() ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function decide(status: "aprobada" | "devuelta") {
    setError("");
    const value = grade.trim() === "" ? null : Number(grade.replace(",", "."));
    if (value !== null && (Number.isNaN(value) || value < 0 || value > 5))
      return setError("La nota va de 0.0 a 5.0");
    if (status === "devuelta" && !feedback.trim())
      return setError("Escribe qué debe corregir antes de devolverla.");
    setBusy(true);
    const { error: e } = await db.rpc("review_activity", {
      _id: row.id,
      _status: status,
      _feedback: feedback,
      _grade: value,
    });
    setBusy(false);
    if (e) return setError(describeDbError(e));
    await onDone(
      status === "aprobada" ? "Actividad aprobada." : "Actividad devuelta con comentarios.",
    );
  }
  return (
    <section
      aria-label="Revisión de la actividad"
      className="mt-8 rounded-2xl border bg-card p-5 sm:p-6"
    >
      <h2 className="text-lg font-bold text-foreground">{row.activity_title}</h2>
      <p className="text-sm text-muted-foreground">
        {kindText[row.kind] ?? row.kind} · Versión {row.version}
        {row.due_at && ` · Fecha límite ${new Date(row.due_at).toLocaleString("es-CO", { timeZone: "America/Bogota" })}`}
        {row.late && " · Entregada tarde"}
      </p>
      {row.answer_text && <p className="mt-3 whitespace-pre-wrap text-sm">{row.answer_text}</p>}
      {row.link_url && (
        <a
          className="mt-2 block break-all text-sm text-teal underline"
          href={row.link_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {row.link_url}
        </a>
      )}
      {row.file_id && (
        <Button
          variant="outline"
          className="mt-3 min-h-11"
          onClick={() => void openStoredFile("activity-submissions", `neon:${row.file_id}`)}
        >
          Ver archivo
        </Button>
      )}
      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_10rem]">
        <div className="space-y-1">
          <Label htmlFor="comentario">Comentario para el estudiante</Label>
          <Textarea
            id="comentario"
            rows={4}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="nota">Nota (0.0 a 5.0)</Label>
          <Input
            id="nota"
            inputMode="decimal"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="min-h-11"
          />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          className="min-h-11"
          disabled={busy || row.status === "aprobada"}
          onClick={() => void decide("aprobada")}
        >
          Aprobar
        </Button>
        <Button
          variant="outline"
          className="min-h-11"
          disabled={busy || row.status === "aprobada"}
          onClick={() => void decide("devuelta")}
        >
          Devolver para corregir
        </Button>
      </div>
      {row.status === "aprobada" && (
        <p className="mt-2 text-sm text-muted-foreground">Ya está aprobada; no se cambia.</p>
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </section>
  );
}
