import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { db } from "@/integrations/db/client";
import { downloadCertificatePdf, type CertificateData } from "@/lib/certificate-pdf";
import { processEmailOutbox } from "@/lib/email.functions";
import { uploadFile } from "@/lib/files";

type Project = {
  id: string;
  title: string;
  status: string;
  feedback: string | null;
  grade: number | null;
  version: number;
  submitted_at: string;
};
type Request = { status: string; requested_at: string };

const statusText: Record<string, string> = {
  entregado: "Entregado: espera revisión",
  en_revision: "En revisión",
  aprobado: "Aprobado",
  devuelto: "Devuelto con observaciones: corrige y vuelve a entregar",
};

function msg(error: unknown) {
  return error && typeof error === "object" && "message" in error
    ? String((error as { message: unknown }).message)
    : "Error";
}

/** Trabajo final, solicitud y descarga del certificado. Todas las reglas las valida la base. */
export function FinalStage({
  itemSlug,
  completed,
  total,
}: {
  itemSlug: string;
  completed: number;
  total: number;
}) {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [repo, setRepo] = useState("");
  const [demo, setDemo] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");

  const projects = useQuery({
    queryKey: ["my-final-projects", itemSlug],
    queryFn: async () => {
      const { data, error } = await db
        .from("final_projects")
        .select("id,title,status,feedback,grade,version,submitted_at")
        .eq("item_slug", itemSlug)
        .order("version", { ascending: false });
      if (error) throw error;
      return data as Project[];
    },
  });
  const request = useQuery({
    queryKey: ["my-cert-request"],
    queryFn: async () => {
      const { data, error } = await db
        .from("certificate_requests")
        .select("status,requested_at")
        .limit(1);
      if (error) throw error;
      return ((data ?? [])[0] ?? null) as Request | null;
    },
  });
  const certificate = useQuery({
    queryKey: ["my-certificate", itemSlug],
    queryFn: async () => {
      const { data, error } = await db
        .from("certificates")
        .select(
          "holder_name,course_title,item_type,hours,duration,issued_at,verification_code,signers,status",
        )
        .eq("course_slug", itemSlug)
        .eq("status", "emitido")
        .limit(1);
      if (error) throw error;
      return ((data ?? [])[0] ?? null) as (CertificateData & { status: string }) | null;
    },
  });

  const latest = projects.data?.[0];
  const canSubmit = !latest || latest.status === "devuelto";

  async function submit() {
    setSending(true);
    setMessage("");
    try {
      let fileId: string | null = null;
      if (file)
        fileId = (await uploadFile("final-projects", file.name, file)).replace(/^neon:/, "");
      const { error } = await db.rpc("submit_final_project", {
        _title: title,
        _description: description,
        _repository_url: repo,
        _demo_url: demo,
        _file_id: fileId,
      });
      if (error) throw error;
      void processEmailOutbox().catch(() => undefined);
      setMessage("Trabajo final entregado.");
      setTitle("");
      setDescription("");
      setRepo("");
      setDemo("");
      setFile(null);
      await queryClient.invalidateQueries({ queryKey: ["my-final-projects", itemSlug] });
    } catch (error) {
      setMessage(`No se pudo entregar: ${msg(error)}`);
    } finally {
      setSending(false);
    }
  }

  async function askCertificate() {
    setMessage("");
    const { error } = await db.rpc("request_certificate");
    if (error) return setMessage(msg(error));
    void processEmailOutbox().catch(() => undefined);
    setMessage("Solicitud de certificado enviada.");
    await queryClient.invalidateQueries({ queryKey: ["my-cert-request"] });
  }

  return (
    <section
      aria-label="Trabajo final y certificado"
      className="mt-10 rounded-2xl border bg-card p-5 sm:p-6"
    >
      <h2 className="text-lg font-bold text-foreground">Trabajo final y certificado</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Para el certificado de finalización necesitas completar las clases ({completed} de {total}),
        aprobar las evaluaciones, entregar el trabajo final y que el equipo académico lo apruebe.
      </p>

      {latest && (
        <div className="mt-4 rounded-xl border bg-mist p-4 text-sm">
          <p className="font-semibold text-foreground">
            {latest.title} (versión {latest.version}) · {statusText[latest.status] ?? latest.status}
          </p>
          {latest.grade != null && (
            <p className="mt-1 text-muted-foreground">Nota: {latest.grade}</p>
          )}
          {latest.feedback && (
            <p className="mt-1 whitespace-pre-line text-muted-foreground">
              Comentarios: {latest.feedback}
            </p>
          )}
        </div>
      )}

      {canSubmit && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="tf-titulo">Título del trabajo</Label>
            <Input
              id="tf-titulo"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="min-h-11"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="tf-descripcion">Descripción</Label>
            <Textarea
              id="tf-descripcion"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="tf-repo">Enlace al repositorio</Label>
            <Input
              id="tf-repo"
              type="url"
              value={repo}
              onChange={(e) => setRepo(e.target.value)}
              className="min-h-11"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="tf-demo">Enlace a la demo</Label>
            <Input
              id="tf-demo"
              type="url"
              value={demo}
              onChange={(e) => setDemo(e.target.value)}
              className="min-h-11"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="tf-archivo">Archivo (PDF o imagen, hasta 4 MB)</Label>
            <Input
              id="tf-archivo"
              type="file"
              accept="application/pdf,image/png,image/jpeg,image/webp"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="min-h-11"
            />
          </div>
          <Button
            className="min-h-11 sm:w-fit"
            onClick={submit}
            disabled={sending || title.trim().length < 3}
          >
            {sending ? "Entregando…" : "Entregar trabajo final"}
          </Button>
        </div>
      )}

      {latest?.status === "aprobado" && !certificate.data && (
        <div className="mt-4">
          {request.data && request.data.status === "solicitado" ? (
            <p className="text-sm font-semibold text-foreground">
              Solicitaste tu certificado. El equipo lo está revisando.
            </p>
          ) : (
            <Button className="min-h-11" onClick={askCertificate}>
              Solicitar certificado
            </Button>
          )}
        </div>
      )}

      {certificate.data && (
        <div className="mt-4 rounded-xl border border-teal/40 bg-teal/5 p-4">
          <p className="font-semibold text-foreground">
            Tu certificado de finalización está emitido.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Código de verificación: {certificate.data.verification_code}
          </p>
          <Button
            className="mt-3 min-h-11"
            onClick={() => downloadCertificatePdf(certificate.data!)}
          >
            Descargar certificado (PDF)
          </Button>
        </div>
      )}
      {message && (
        <p role="status" className="mt-3 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
    </section>
  );
}
