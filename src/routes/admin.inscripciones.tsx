import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ConfirmAction, ResponsiveTable, StatusBadge, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { db as supabase, usesNeon } from "@/integrations/db/client";
import { openStoredFile } from "@/lib/files";
import { describeDbError } from "@/lib/admin";
import { processEmailOutbox } from "@/lib/email.functions";
import { isApproved } from "@/lib/learning-path";

export const Route = createFileRoute("/admin/inscripciones")({
  head: () => ({
    meta: [{ title: "Inscripciones | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: EnrollmentsAdmin,
});

// El número de documento completo nunca llega al navegador: la base solo entrega tipo y últimos 4 dígitos.
const COLUMNS =
  "id,user_id,item_type,item_slug,item_title,status,availability,knowledge_level,residence_document_path,created_at," +
  "reference_code,full_name,email,phone,city,neighborhood,birth_date,document_type,document_last4,issue_place," +
  "motivation,decision_reason,decided_at,data_consent_at";

type Row = {
  id: string;
  user_id: string | null;
  item_type: string;
  item_slug: string;
  item_title: string;
  status: string;
  availability: string;
  knowledge_level: string;
  residence_document_path: string | null;
  created_at: string;
  reference_code: string | null;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  neighborhood: string | null;
  birth_date: string | null;
  document_type: string | null;
  document_last4: string | null;
  issue_place: string | null;
  motivation: string | null;
  decision_reason: string | null;
  decided_at: string | null;
  admin_notes: string | null;
  data_consent_at: string | null;
};

type AuditRow = {
  id: string;
  action: string;
  detail: Record<string, unknown> | null;
  created_at: string;
};

type Filter = "pendiente" | "en revisión" | "aprobado" | "rechazado" | "todas";

function badge(status: string) {
  if (isApproved(status)) return "aprobado" as const;
  if (/rech|reject/i.test(status)) return "rechazado" as const;
  if (status === "documentation") return "en revisión" as const;
  return "pendiente" as const;
}

const statusLabel: Record<string, string> = {
  pending: "Pendiente",
  documentation: "Documentación pendiente",
  approved: "Aprobada",
  rejected: "Rechazada",
};

function documentLabel(r: Row) {
  return r.document_last4 ? `${r.document_type ?? ""} ****${r.document_last4}` : "Sin registrar";
}

function csvCell(value: unknown) {
  const text = value == null ? "" : String(value);
  return /[",\n;]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function EnrollmentsAdmin() {
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState<Filter>("pendiente");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const enrollments = useQuery({
    queryKey: ["admin-enrollments"],
    queryFn: async () => {
      // Las observaciones internas no se leen con la tabla (la persona inscrita no debe verlas):
      // en Neon llegan por una función solo para propietarios con doble factor.
      const { data, error } = await supabase
        .from("enrollments")
        .select(usesNeon ? COLUMNS : `${COLUMNS},admin_notes`)
        .order("created_at", { ascending: false });
      if (error) throw error;
      const rows = data as unknown as Row[];
      if (!usesNeon) return rows;
      const notes = await supabase.rpc("enrollment_admin_notes");
      if (notes.error) throw notes.error;
      const byId = new Map(
        ((notes.data ?? []) as { id: string; admin_notes: string | null }[]).map((n) => [
          n.id,
          n.admin_notes,
        ]),
      );
      return rows.map((r) => ({ ...r, admin_notes: byId.get(r.id) ?? null }));
    },
  });
  const progress = useQuery({
    queryKey: ["admin-progress"],
    queryFn: async () => {
      const { data, error } = await supabase.from("lesson_progress").select("user_id,course_slug");
      if (error) throw error;
      return data as { user_id: string; course_slug: string }[];
    },
  });

  async function refresh() {
    await queryClient.invalidateQueries({ queryKey: ["admin-enrollments"] });
    await queryClient.invalidateQueries({ queryKey: ["enrollment-history"] });
  }

  async function decide(
    row: Row,
    status: "approved" | "rejected" | "documentation" | "pending",
    reason = "",
  ) {
    setMessage("");
    const { error } = await supabase.rpc("owner_decide_enrollment", {
      _id: row.id,
      _status: status,
      _reason: reason || null,
    });
    if (error) {
      setMessage(`No se pudo guardar: ${describeDbError(error)}`);
      return;
    }
    void processEmailOutbox().catch(() => undefined);
    setMessage(
      status === "approved"
        ? `Inscripción aprobada: ${row.item_title}.`
        : status === "rejected"
          ? `Inscripción rechazada: ${row.item_title}.`
          : `Estado actualizado: ${statusLabel[status]}.`,
    );
    await refresh();
  }

  async function openDocument(path: string) {
    try {
      await openStoredFile("residence-documents", path);
    } catch (error) {
      setMessage(`No se pudo abrir el soporte: ${error instanceof Error ? error.message : ""}`);
    }
  }

  const term = search.trim().toLowerCase();
  const rows = (enrollments.data ?? []).filter((r) => {
    if (filter !== "todas" && badge(r.status) !== filter) return false;
    if (!term) return true;
    return [
      r.reference_code,
      r.full_name,
      r.email,
      r.phone,
      r.item_title,
      r.neighborhood,
      r.document_last4,
    ]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(term));
  });
  const classesDone = (r: Row) =>
    (progress.data ?? []).filter((p) => p.user_id === r.user_id && p.course_slug === r.item_slug)
      .length;

  // Exportación con los mismos datos que ve el panel (documento enmascarado). No sale el número completo.
  function exportCsv() {
    const header = [
      "Código",
      "Fecha",
      "Nombre",
      "Documento",
      "Correo",
      "Teléfono",
      "Ciudad",
      "Barrio",
      "Programa",
      "Tipo",
      "Estado",
      "Motivo de la decisión",
    ];
    const lines = rows.map((r) =>
      [
        r.reference_code,
        new Date(r.created_at).toISOString(),
        r.full_name,
        documentLabel(r),
        r.email,
        r.phone,
        r.city,
        r.neighborhood,
        r.item_title,
        r.item_type === "program" ? "carrera" : "curso",
        statusLabel[r.status] ?? r.status,
        r.decision_reason,
      ]
        .map(csvCell)
        .join(";"),
    );
    const blob = new Blob([`\uFEFF${[header.join(";"), ...lines].join("\n")}`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `inscripciones-nodotech-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const columns: Column<Row>[] = [
    {
      key: "item",
      header: "Programa",
      primary: true,
      cell: (r) => `${r.item_title} (${r.item_type === "program" ? "carrera" : "curso"})`,
    },
    {
      key: "persona",
      header: "Persona",
      cell: (r) => r.full_name ?? "Solicitud anterior sin nombre",
    },
    { key: "codigo", header: "Código", cell: (r) => r.reference_code ?? "" },
    {
      key: "fecha",
      header: "Solicitud",
      cell: (r) => new Date(r.created_at).toLocaleDateString("es-CO"),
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
          <Button
            variant="outline"
            size="sm"
            className="min-h-11"
            aria-expanded={openId === r.id}
            onClick={() => setOpenId(openId === r.id ? null : r.id)}
          >
            {openId === r.id ? "Cerrar ficha" : "Ver ficha"}
          </Button>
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
              description="La persona no podrá entrar al aula. El documento sigue registrado: no podrá inscribirse de nuevo. Queda en la auditoría."
              confirmLabel="Rechazar"
              onConfirm={() => decide(r, "rejected")}
            />
          )}
        </div>
      ),
    },
  ];

  const open = (enrollments.data ?? []).find((r) => r.id === openId) ?? null;

  return (
    <AdminShell title="Estudiantes e inscripciones">
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
        Cada documento admite una sola inscripción para siempre, en cualquier estado. Desde aquí se
        aprueba o se rechaza; no existe la opción de liberar un documento.
      </p>
      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
          {(["pendiente", "en revisión", "aprobado", "rechazado", "todas"] as const).map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              className="min-h-11 capitalize"
              onClick={() => setFilter(f)}
            >
              {f === "en revisión" ? "documentación" : f}
            </Button>
          ))}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <Label htmlFor="buscar-inscripcion">Buscar</Label>
            <Input
              id="buscar-inscripcion"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Nombre, correo, código o últimos 4 dígitos"
              className="min-h-11 sm:w-72"
            />
          </div>
          <Button
            variant="outline"
            className="min-h-11"
            onClick={exportCsv}
            disabled={!rows.length}
          >
            Exportar CSV
          </Button>
        </div>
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
      {open && (
        <EnrollmentDetail
          key={open.id}
          row={open}
          onDecide={decide}
          onOpenDocument={openDocument}
          onSaved={async (text) => {
            setMessage(text);
            await refresh();
          }}
        />
      )}
    </AdminShell>
  );
}

const correctable = [
  { value: "full_name", label: "Nombre" },
  { value: "document", label: "Documento (TIPO:NÚMERO)" },
  { value: "email", label: "Correo" },
  { value: "phone", label: "Teléfono" },
  { value: "city", label: "Ciudad" },
  { value: "neighborhood", label: "Barrio" },
  { value: "birth_date", label: "Fecha de nacimiento (AAAA-MM-DD)" },
];

function EnrollmentDetail({
  row,
  onDecide,
  onOpenDocument,
  onSaved,
}: {
  row: Row;
  onDecide: (
    row: Row,
    status: "approved" | "rejected" | "documentation" | "pending",
    reason?: string,
  ) => Promise<void>;
  onOpenDocument: (path: string) => Promise<void>;
  onSaved: (message: string) => Promise<void>;
}) {
  const [reason, setReason] = useState(row.decision_reason ?? "");
  const [note, setNote] = useState(row.admin_notes ?? "");
  const [field, setField] = useState("full_name");
  const [value, setValue] = useState("");
  const [why, setWhy] = useState("");
  const [error, setError] = useState("");

  const history = useQuery({
    queryKey: ["enrollment-history", row.reference_code],
    enabled: Boolean(row.reference_code),
    queryFn: async () => {
      const { data, error: e } = await supabase
        .from("admin_audit_log")
        .select("id,action,detail,created_at")
        .eq("target", row.reference_code!)
        .order("created_at", { ascending: false });
      if (e) throw e;
      return data as AuditRow[];
    },
  });

  async function saveNote() {
    setError("");
    const { error: e } = await supabase.rpc("owner_note_enrollment", { _id: row.id, _note: note });
    if (e) return setError(describeDbError(e));
    await onSaved("Observación guardada.");
  }

  async function correct() {
    setError("");
    const { error: e } = await supabase.rpc("owner_correct_enrollment", {
      _id: row.id,
      _field: field,
      _value: value,
      _reason: why,
    });
    if (e) return setError(describeDbError(e));
    setValue("");
    setWhy("");
    await onSaved(
      "Corrección guardada y registrada en el historial. No habilita otra inscripción.",
    );
  }

  const facts: [string, string][] = [
    ["Código", row.reference_code ?? ""],
    ["Estado", statusLabel[row.status] ?? row.status],
    ["Nombre", row.full_name ?? ""],
    ["Documento", documentLabel(row)],
    ["Lugar de expedición", row.issue_place ?? ""],
    ["Correo", row.email ?? ""],
    ["Teléfono", row.phone ?? ""],
    ["Ciudad y barrio", [row.city, row.neighborhood].filter(Boolean).join(" · ")],
    ["Nacimiento", row.birth_date ?? ""],
    ["Nivel y turno", `${row.knowledge_level} · ${row.availability}`],
    ["Motivación", row.motivation ?? ""],
    [
      "Autorización de datos",
      row.data_consent_at ? new Date(row.data_consent_at).toLocaleString("es-CO") : "Sin registro",
    ],
    ["Cuenta", row.user_id ? "Activa" : "Cuenta eliminada (la solicitud se conserva)"],
  ];

  return (
    <section
      aria-label="Ficha de la solicitud"
      className="mt-8 rounded-2xl border bg-card p-5 sm:p-6"
    >
      <h2 className="text-lg font-bold text-foreground">
        {row.full_name ?? "Solicitud"} · {row.item_title}
      </h2>
      <dl className="mt-4 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        {facts.map(([k, v]) => (
          <div key={k} className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {k}
            </dt>
            <dd className="break-words text-foreground">{v || "—"}</dd>
          </div>
        ))}
      </dl>
      {row.residence_document_path && (
        <Button
          variant="outline"
          className="mt-4 min-h-11"
          onClick={() => onOpenDocument(row.residence_document_path!)}
        >
          Ver soporte de residencia
        </Button>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="motivo-decision">
            Motivo o detalle para la persona (se envía en el correo)
          </Label>
          <Textarea
            id="motivo-decision"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
          />
          <p className="text-xs text-muted-foreground">
            Para pedir documentación, escribe qué documento falta: la persona lo recibe por correo y
            en su cuenta.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              className="min-h-11"
              onClick={() => onDecide(row, "approved", reason)}
            >
              Aprobar
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="min-h-11"
              disabled={!reason.trim()}
              title={reason.trim() ? undefined : "Escribe arriba qué documento falta"}
              onClick={() => onDecide(row, "documentation", reason)}
            >
              Pedir documentación
            </Button>
            {row.status === "documentation" && (
              <Button
                size="sm"
                variant="outline"
                className="min-h-11"
                onClick={() => onDecide(row, "pending", reason)}
              >
                Marcar en revisión
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              className="min-h-11"
              onClick={() => onDecide(row, "rejected", reason)}
            >
              Rechazar con motivo
            </Button>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="nota-interna">Observaciones internas (no las ve la persona)</Label>
          <Textarea
            id="nota-interna"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
          />
          <Button size="sm" variant="outline" className="min-h-11" onClick={saveNote}>
            Guardar observación
          </Button>
        </div>
      </div>

      <div className="mt-6 space-y-2 border-t pt-6">
        <h3 className="font-semibold text-foreground">Corregir un error en los datos</h3>
        <p className="text-sm text-muted-foreground">
          Solo para errores materiales. Queda en el historial con el motivo. Si se corrige el
          documento, el número anterior sigue registrado: no se libera ni habilita otra inscripción.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <Label htmlFor="campo-correccion">Dato</Label>
            <select
              id="campo-correccion"
              value={field}
              onChange={(e) => setField(e.target.value)}
              className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
            >
              {correctable.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="valor-correccion">Valor correcto</Label>
            <Input
              id="valor-correccion"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="min-h-11"
              autoComplete="off"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="motivo-correccion">Motivo</Label>
            <Input
              id="motivo-correccion"
              value={why}
              onChange={(e) => setWhy(e.target.value)}
              className="min-h-11"
            />
          </div>
        </div>
        <Button
          size="sm"
          variant="outline"
          className="min-h-11"
          onClick={correct}
          disabled={!value.trim() || why.trim().length < 5}
        >
          Guardar corrección
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="mt-6 border-t pt-6">
        <h3 className="font-semibold text-foreground">Historial</h3>
        <ol className="mt-2 space-y-1 text-sm">
          <li>{new Date(row.created_at).toLocaleString("es-CO")} · Solicitud recibida</li>
          {(history.data ?? []).map((h) => (
            <li key={h.id}>
              {new Date(h.created_at).toLocaleString("es-CO")} ·{" "}
              {h.action.replace("enrollment.", "")}
              {h.detail && typeof h.detail["motivo"] === "string" ? ` · ${h.detail["motivo"]}` : ""}
              {h.detail && typeof h.detail["reason"] === "string" && h.detail["reason"]
                ? ` · ${h.detail["reason"]}`
                : ""}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
