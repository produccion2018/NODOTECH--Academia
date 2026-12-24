import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ConfirmAction, ResponsiveTable, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { courses, programs } from "@/data/catalog";
import { db as supabase } from "@/integrations/db/client";
import { describeDbError, logAudit } from "@/lib/admin";
import { downloadCertificatePdf, type CertificateData } from "@/lib/certificate-pdf";
import { processEmailOutbox } from "@/lib/email.functions";
import { uploadFile } from "@/lib/files";

export const Route = createFileRoute("/admin/certificados")({
  head: () => ({
    meta: [{ title: "Certificados | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: CertificatesAdmin,
});

type Request = { id: string; enrollment_id: string; status: string; requested_at: string };
type EnrollmentInfo = {
  id: string;
  full_name: string | null;
  item_title: string;
  item_slug: string;
  item_type: string;
  reference_code: string | null;
};
type Certificate = CertificateData & {
  id: string;
  status: string;
  revoked_reason: string | null;
  course_slug: string;
};
type Signer = {
  id: string;
  full_name: string;
  role_title: string;
  scope: string;
  signature_file_id: string | null;
  active: boolean;
  sort_order: number;
};

/** Horas y duración del catálogo, para proponerlas al emitir (el propietario puede corregirlas). */
function catalogIntensity(type: string, slug: string) {
  const item =
    type === "program"
      ? programs.find((p) => p.slug === slug)
      : courses.find((c) => c.slug === slug);
  const raw = item as { hours?: number; duration?: string } | undefined;
  return { hours: raw?.hours ?? 0, duration: raw?.duration ?? "" };
}

function CertificatesAdmin() {
  const [tab, setTab] = useState<"solicitudes" | "emitidos" | "firmas">("solicitudes");
  return (
    <AdminShell title="Certificados">
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
        Se emite un certificado de finalización (no es un título oficial) cuando la inscripción está
        aprobada y el trabajo final fue aprobado. Las firmas se cargan con datos reales de cada
        responsable.
      </p>
      <div
        className="mt-4 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Secciones de certificados"
      >
        {(["solicitudes", "emitidos", "firmas"] as const).map((t) => (
          <Button
            key={t}
            role="tab"
            aria-selected={tab === t}
            variant={tab === t ? "default" : "outline"}
            size="sm"
            className="min-h-11 capitalize"
            onClick={() => setTab(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      <div className="mt-6">
        {tab === "solicitudes" ? <Requests /> : tab === "emitidos" ? <Issued /> : <Signers />}
      </div>
    </AdminShell>
  );
}

function useEnrollmentInfo() {
  return useQuery({
    queryKey: ["admin-enrollment-info"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("enrollments")
        .select("id,full_name,item_title,item_slug,item_type,reference_code");
      if (error) throw error;
      return data as EnrollmentInfo[];
    },
  });
}

function Requests() {
  const queryClient = useQueryClient();
  const info = useEnrollmentInfo();
  const [message, setMessage] = useState("");
  const [hours, setHours] = useState<Record<string, string>>({});
  const [duration, setDuration] = useState<Record<string, string>>({});
  const requests = useQuery({
    queryKey: ["admin-cert-requests"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("certificate_requests")
        .select("*")
        .order("requested_at", { ascending: false });
      if (error) throw error;
      return data as Request[];
    },
  });
  const e = (r: Request) => info.data?.find((x) => x.id === r.enrollment_id);
  async function issue(r: Request) {
    setMessage("");
    const en = e(r);
    const base = en ? catalogIntensity(en.item_type, en.item_slug) : { hours: 0, duration: "" };
    const h = Number(hours[r.id] ?? base.hours);
    const { data, error } = await supabase.rpc("owner_issue_certificate", {
      _enrollment_id: r.enrollment_id,
      _hours: Number.isFinite(h) && h > 0 ? h : null,
      _duration: duration[r.id] ?? base.duration,
    });
    if (error) return setMessage(`No se pudo emitir: ${describeDbError(error)}`);
    setMessage(`Certificado emitido con el código ${String(data)}.`);
    void processEmailOutbox().catch(() => undefined);
    await queryClient.invalidateQueries({ queryKey: ["admin-cert-requests"] });
    await queryClient.invalidateQueries({ queryKey: ["admin-certificates"] });
  }
  const columns: Column<Request>[] = [
    { key: "persona", header: "Estudiante", primary: true, cell: (r) => e(r)?.full_name ?? "—" },
    { key: "programa", header: "Programa", cell: (r) => e(r)?.item_title ?? "—" },
    {
      key: "fecha",
      header: "Solicitado",
      cell: (r) => new Date(r.requested_at).toLocaleDateString("es-CO"),
    },
    { key: "estado", header: "Estado", cell: (r) => r.status },
    {
      key: "emitir",
      header: "Emitir",
      cell: (r) => {
        if (r.status !== "solicitado") return null;
        const en = e(r);
        const base = en ? catalogIntensity(en.item_type, en.item_slug) : { hours: 0, duration: "" };
        return (
          <div className="flex flex-wrap items-end gap-2">
            <Input
              aria-label="Horas"
              className="min-h-11 w-20"
              inputMode="numeric"
              value={hours[r.id] ?? String(base.hours || "")}
              onChange={(ev) => setHours({ ...hours, [r.id]: ev.target.value })}
            />
            <Input
              aria-label="Duración"
              className="min-h-11 w-32"
              value={duration[r.id] ?? base.duration}
              onChange={(ev) => setDuration({ ...duration, [r.id]: ev.target.value })}
            />
            <Button size="sm" className="min-h-11" onClick={() => issue(r)}>
              Emitir
            </Button>
          </div>
        );
      },
    },
  ];
  return (
    <>
      {message && (
        <p role="status" className="mb-4 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      {requests.error ? (
        <p className="text-sm text-destructive">{describeDbError(requests.error)}</p>
      ) : (
        <ResponsiveTable
          caption="Solicitudes de certificado"
          rows={requests.data ?? []}
          columns={columns}
          rowKey={(r) => r.id}
        />
      )}
    </>
  );
}

function Issued() {
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");
  const [reason, setReason] = useState("");
  const certs = useQuery({
    queryKey: ["admin-certificates"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("certificates")
        .select(
          "id,holder_name,course_title,course_slug,item_type,hours,duration,issued_at,verification_code,signers,status,revoked_reason",
        )
        .order("issued_at", { ascending: false });
      if (error) throw error;
      return data as Certificate[];
    },
  });
  async function revoke(c: Certificate) {
    const { error } = await supabase.rpc("owner_revoke_certificate", {
      _code: c.verification_code,
      _reason: reason,
    });
    if (error) return setMessage(describeDbError(error));
    setMessage(`Certificado ${c.verification_code} anulado.`);
    await queryClient.invalidateQueries({ queryKey: ["admin-certificates"] });
  }
  const columns: Column<Certificate>[] = [
    { key: "persona", header: "Estudiante", primary: true, cell: (c) => c.holder_name ?? "—" },
    { key: "programa", header: "Programa", cell: (c) => c.course_title },
    { key: "codigo", header: "Código", cell: (c) => c.verification_code },
    {
      key: "fecha",
      header: "Emitido",
      cell: (c) => new Date(c.issued_at).toLocaleDateString("es-CO"),
    },
    {
      key: "estado",
      header: "Estado",
      cell: (c) => (c.status === "emitido" ? "Emitido" : `Anulado: ${c.revoked_reason ?? ""}`),
    },
    {
      key: "acciones",
      header: "Acciones",
      cell: (c) => (
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            className="min-h-11"
            onClick={() => downloadCertificatePdf(c)}
          >
            Descargar PDF
          </Button>
          {c.status === "emitido" && (
            <ConfirmAction
              trigger={
                <Button variant="outline" size="sm" className="min-h-11">
                  Anular
                </Button>
              }
              title="¿Anular este certificado?"
              description="La verificación pública mostrará que está anulado. Escribe el motivo en el campo de arriba antes de confirmar."
              confirmLabel="Anular"
              onConfirm={() => revoke(c)}
            />
          )}
        </div>
      ),
    },
  ];
  return (
    <>
      <div className="mb-4 max-w-md space-y-1">
        <Label htmlFor="motivo-anulacion">Motivo para anular (obligatorio al anular)</Label>
        <Input
          id="motivo-anulacion"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="min-h-11"
        />
      </div>
      {message && (
        <p role="status" className="mb-4 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      {certs.error ? (
        <p className="text-sm text-destructive">{describeDbError(certs.error)}</p>
      ) : (
        <ResponsiveTable
          caption="Certificados emitidos"
          rows={certs.data ?? []}
          columns={columns}
          rowKey={(c) => c.id}
        />
      )}
    </>
  );
}

function Signers() {
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [scope, setScope] = useState("todos");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const signers = useQuery({
    queryKey: ["admin-signers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("certificate_signers")
        .select("*")
        .order("sort_order");
      if (error) throw error;
      return data as Signer[];
    },
  });
  async function add() {
    setMessage("Guardando la firma… no cierres esta página.");
    setSaving(true);
    try {
      let fileId: string | null = null;
      if (file) fileId = (await uploadFile("signatures", file.name, file)).replace(/^neon:/, "");
      const { error } = await supabase.from("certificate_signers").insert({
        full_name: name.trim(),
        role_title: role.trim(),
        scope,
        signature_file_id: fileId,
        sort_order: (signers.data?.length ?? 0) + 1,
      });
      if (error) throw error;
      await logAudit("firma.creada", name.trim(), { cargo: role.trim(), alcance: scope });
      setName("");
      setRole("");
      setFile(null);
      setMessage("Firma guardada.");
      await queryClient.invalidateQueries({ queryKey: ["admin-signers"] });
    } catch (error) {
      setMessage(`No se pudo guardar: ${describeDbError(error)}`);
    } finally {
      setSaving(false);
    }
  }
  async function toggle(s: Signer) {
    const { error } = await supabase
      .from("certificate_signers")
      .update({ active: !s.active })
      .eq("id", s.id);
    if (error) return setMessage(describeDbError(error));
    await logAudit(s.active ? "firma.desactivada" : "firma.activada", s.full_name);
    await queryClient.invalidateQueries({ queryKey: ["admin-signers"] });
  }
  const scopes = [
    { value: "todos", label: "Todos los programas" },
    ...programs.filter((p) => p.published).map((p) => ({ value: p.slug, label: p.title })),
    ...courses.filter((c) => c.published).map((c) => ({ value: c.slug, label: c.title })),
  ];
  const columns: Column<Signer>[] = [
    { key: "nombre", header: "Nombre", primary: true, cell: (s) => s.full_name },
    { key: "cargo", header: "Cargo", cell: (s) => s.role_title },
    {
      key: "alcance",
      header: "Programas",
      cell: (s) => scopes.find((x) => x.value === s.scope)?.label ?? s.scope,
    },
    {
      key: "imagen",
      header: "Imagen de firma",
      cell: (s) => (s.signature_file_id ? "Cargada" : "Sin imagen"),
    },
    {
      key: "estado",
      header: "Estado",
      cell: (s) => (
        <Button variant="outline" size="sm" className="min-h-11" onClick={() => toggle(s)}>
          {s.active ? "Activa · desactivar" : "Inactiva · activar"}
        </Button>
      ),
    },
  ];
  return (
    <>
      <section className="rounded-2xl border bg-card p-5">
        <h2 className="font-bold text-foreground">Agregar firma</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Usa el nombre y el cargo reales de la persona responsable. No cargues firmas ni títulos
          que no estén confirmados.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="firma-nombre">Nombre completo</Label>
            <Input
              id="firma-nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-h-11"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="firma-cargo">Cargo en NODOTECH</Label>
            <Input
              id="firma-cargo"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="min-h-11"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="firma-alcance">Firma en</Label>
            <select
              id="firma-alcance"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
            >
              {scopes.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="firma-imagen">Imagen o foto de la firma (opcional; las fotos grandes se achican solas)</Label>
            <Input
              id="firma-imagen"
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="min-h-11"
            />
          </div>
        </div>
        <Button
          className="mt-4 min-h-11"
          onClick={add}
          disabled={saving || name.trim().length < 3 || role.trim().length < 3}
        >
          {saving ? "Guardando…" : "Guardar firma"}
        </Button>
        {(name.trim().length < 3 || role.trim().length < 3) && (
          <p className="mt-2 text-xs text-muted-foreground">
            Escribe el nombre y el cargo para poder guardar.
          </p>
        )}
        {message && (
          <p role="status" className="mt-3 text-sm font-semibold text-foreground">
            {message}
          </p>
        )}
      </section>
      <div className="mt-6">
        {signers.error ? (
          <p className="text-sm text-destructive">{describeDbError(signers.error)}</p>
        ) : (
          <ResponsiveTable
            caption="Firmas"
            rows={signers.data ?? []}
            columns={columns}
            rowKey={(s) => s.id}
          />
        )}
      </div>
    </>
  );
}
