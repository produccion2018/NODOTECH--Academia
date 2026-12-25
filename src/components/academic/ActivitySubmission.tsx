import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { StatusBadge } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import { openStoredFile, uploadFile } from "@/lib/files";

export type Submission = {
  id: string;
  status: "entregada" | "aprobada" | "devuelta";
  version: number;
  answer_text: string;
  link_url: string | null;
  file_id: string | null;
  feedback: string | null;
  grade: number | null;
  updated_at: string;
};

const statusLabel = {
  entregada: "pendiente",
  aprobada: "aprobado",
  devuelta: "rechazado",
} as const;
const statusText = {
  entregada: "Entregada, esperando revisión",
  aprobada: "Aprobada",
  devuelta: "Devuelta para corregir",
};

/**
 * Entrega de la actividad de una clase desde el aula. La base comprueba que la inscripción esté aprobada,
 * guarda cada versión y solo un docente del área o un propietario la aprueba o la devuelve.
 */
export function ActivitySubmission({
  itemSlug,
  classId,
  activityTitle,
  activityKey = "actividad",
  dueAt,
  acceptsLate = true,
  heading,
}: {
  itemSlug: string;
  classId: string;
  activityTitle: string;
  /** «actividad» (clase), «guia:<módulo>», «preentrega:<id>» o «proyecto-final». */
  activityKey?: string;
  /** Fecha límite ya calculada para esta inscripción. */
  dueAt?: string | null;
  acceptsLate?: boolean;
  heading?: string;
}) {
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();
  const key = ["activity-submission", user?.id, itemSlug, classId, activityKey];
  const current = useQuery({
    queryKey: key,
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await db
        .from("activity_submissions")
        .select("id,status,version,answer_text,link_url,file_id,feedback,grade,updated_at")
        .eq("user_id", user!.id)
        .eq("item_slug", itemSlug)
        .eq("class_id", classId)
        .eq("activity_key", activityKey)
        .maybeSingle();
      if (error) throw error;
      return (data ?? null) as Submission | null;
    },
  });
  const [answer, setAnswer] = useState("");
  const [link, setLink] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const sub = current.data;
  const domId = `${classId}-${activityKey}`.replace(/[^\w-]/g, "-");
  const due = dueAt ? new Date(dueAt) : null;
  const overdue = Boolean(due && due.getTime() < Date.now());
  const canSubmit = !sub || sub.status !== "aprobada";

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      let fileId: string | null = null;
      if (file) {
        const stored = await uploadFile("activity-submissions", file.name, file);
        fileId = stored.startsWith("neon:") ? stored.slice(5) : null;
      }
      const { error: rpcError } = await db.rpc("submit_activity", {
        _item_slug: itemSlug,
        _class_id: classId,
        _activity_key: activityKey,
        _activity_title: activityTitle,
        _answer: answer,
        _link: link,
        _file_id: fileId,
      });
      if (rpcError) throw rpcError;
      setMessage("Entrega guardada. Te avisamos cuando la revisen.");
      setAnswer("");
      setLink("");
      setFile(null);
      await queryClient.invalidateQueries({ queryKey: key });
    } catch (err) {
      setError(describeDbError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-labelledby={`entrega-${domId}`}
      className="mt-8 rounded-xl border border-border p-4 sm:p-6"
    >
      <h2 id={`entrega-${domId}`} className="text-lg font-bold text-foreground">
        {heading ?? "Entrega de la actividad"}
      </h2>
      {due && (
        <p className="mt-1 text-sm" data-due>
          Fecha límite:{" "}
          <strong>
            {due.toLocaleString("es-CO", { dateStyle: "long", timeStyle: "short" })}
          </strong>
          {overdue && (acceptsLate ? " · ya pasó: si entregas ahora queda como tarde" : " · ya pasó: no se aceptan entregas")}
        </p>
      )}
      {current.isLoading ? (
        <p className="mt-2 text-sm text-muted-foreground">Cargando tu entrega…</p>
      ) : current.error ? (
        <p className="mt-2 text-sm text-destructive">{describeDbError(current.error)}</p>
      ) : sub ? (
        <div className="mt-3 space-y-2 text-sm">
          <p className="flex flex-wrap items-center gap-2">
            <StatusBadge status={statusLabel[sub.status]} /> {statusText[sub.status]} · versión{" "}
            {sub.version}
          </p>
          {sub.grade !== null && <p>Nota: {Number(sub.grade).toFixed(1)} de 5.0</p>}
          {sub.feedback && (
            <p className="rounded-lg bg-muted p-3">
              <strong>Comentario del docente:</strong> {sub.feedback}
            </p>
          )}
          {sub.answer_text && (
            <p className="whitespace-pre-wrap text-muted-foreground">{sub.answer_text}</p>
          )}
          {sub.link_url && (
            <a
              href={sub.link_url}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all text-teal underline"
            >
              {sub.link_url}
            </a>
          )}
          {sub.file_id && (
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => void openStoredFile("activity-submissions", `neon:${sub.file_id}`)}
            >
              Ver archivo entregado
            </Button>
          )}
        </div>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">Todavía no entregaste esta actividad.</p>
      )}

      {canSubmit && !(overdue && !acceptsLate) && !current.isLoading && !current.error && (
        <form onSubmit={(e) => void submit(e)} className="mt-4 space-y-3">
          <div className="space-y-1">
            <Label htmlFor={`respuesta-${domId}`}>
              {sub ? "Nueva versión: tu respuesta" : "Tu respuesta"}
            </Label>
            <Textarea
              id={`respuesta-${domId}`}
              rows={5}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor={`enlace-${domId}`}>
              Enlace (opcional, por ejemplo tu repositorio)
            </Label>
            <Input
              id={`enlace-${domId}`}
              type="url"
              inputMode="url"
              placeholder="https://"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              className="min-h-11"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor={`archivo-${domId}`}>
              Archivo (opcional, PDF o imagen de hasta 4 MB)
            </Label>
            <Input
              id={`archivo-${domId}`}
              type="file"
              accept="application/pdf,image/png,image/jpeg,image/webp"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="min-h-11"
            />
          </div>
          <Button
            type="submit"
            className="min-h-11"
            disabled={busy || (!answer.trim() && !link.trim() && !file)}
          >
            <Upload className="size-4" />{" "}
            {busy ? "Enviando…" : sub ? "Enviar nueva versión" : "Entregar actividad"}
          </Button>
          {message && (
            <p role="status" className="text-sm text-teal">
              {message}
            </p>
          )}
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
