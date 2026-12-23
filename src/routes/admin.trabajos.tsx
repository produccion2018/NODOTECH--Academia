import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { db as supabase } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import { processEmailOutbox } from "@/lib/email.functions";
import { openStoredFile } from "@/lib/files";

export const Route = createFileRoute("/admin/trabajos")({
  head: () => ({
    meta: [{ title: "Trabajos finales | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: FinalProjectsAdmin,
});

type Project = {
  id: string;
  enrollment_id: string;
  item_slug: string;
  title: string;
  description: string | null;
  repository_url: string | null;
  demo_url: string | null;
  file_id: string | null;
  status: string;
  feedback: string | null;
  grade: number | null;
  submitted_at: string;
  reviewed_at: string | null;
  version: number;
};
type EnrollmentInfo = {
  id: string;
  full_name: string | null;
  item_title: string;
  reference_code: string | null;
};

const statusText: Record<string, string> = {
  entregado: "Entregado",
  en_revision: "En revisión",
  aprobado: "Aprobado",
  devuelto: "Devuelto con observaciones",
};

function FinalProjectsAdmin() {
  const queryClient = useQueryClient();
  const [openId, setOpenId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const projects = useQuery({
    queryKey: ["admin-final-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("final_projects")
        .select("*")
        .order("submitted_at", { ascending: false });
      if (error) throw error;
      return data as Project[];
    },
  });
  const enrollments = useQuery({
    queryKey: ["admin-enrollment-names"],
    queryFn: async () => {
      // Nombres de los estudiantes del área (propietarios: todos), sin datos personales de más.
      const { data, error } = await supabase.rpc("teacher_students");
      if (error) throw error;
      return ((data ?? []) as { enrollment_id: string; full_name: string; item_title: string; reference_code: string | null }[]).map(
        (r) => ({ id: r.enrollment_id, full_name: r.full_name, item_title: r.item_title, reference_code: r.reference_code }),
      ) as EnrollmentInfo[];
    },
  });
  const who = (p: Project) => enrollments.data?.find((e) => e.id === p.enrollment_id);
  const columns: Column<Project>[] = [
    { key: "titulo", header: "Trabajo", primary: true, cell: (p) => `${p.title} (v${p.version})` },
    { key: "persona", header: "Estudiante", cell: (p) => who(p)?.full_name ?? "—" },
    { key: "programa", header: "Programa", cell: (p) => who(p)?.item_title ?? p.item_slug },
    {
      key: "fecha",
      header: "Entregado",
      cell: (p) => new Date(p.submitted_at).toLocaleDateString("es-CO"),
    },
    { key: "estado", header: "Estado", cell: (p) => statusText[p.status] ?? p.status },
    {
      key: "acciones",
      header: "Acciones",
      cell: (p) => (
        <Button
          variant="outline"
          size="sm"
          className="min-h-11"
          onClick={() => setOpenId(openId === p.id ? null : p.id)}
        >
          {openId === p.id ? "Cerrar" : "Revisar"}
        </Button>
      ),
    },
  ];
  const open = projects.data?.find((p) => p.id === openId);
  return (
    <AdminShell title="Trabajos finales">
      {message && (
        <p role="status" className="mb-4 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      {projects.error ? (
        <p className="text-sm text-destructive">{describeDbError(projects.error)}</p>
      ) : projects.isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <ResponsiveTable
          caption="Trabajos finales entregados"
          rows={projects.data ?? []}
          columns={columns}
          rowKey={(p) => p.id}
        />
      )}
      {open && (
        <Review
          key={open.id}
          project={open}
          onDone={async (text) => {
            setMessage(text);
            void processEmailOutbox().catch(() => undefined);
            await queryClient.invalidateQueries({ queryKey: ["admin-final-projects"] });
          }}
        />
      )}
    </AdminShell>
  );
}

function Review({
  project,
  onDone,
}: {
  project: Project;
  onDone: (text: string) => Promise<void>;
}) {
  const [feedback, setFeedback] = useState(project.feedback ?? "");
  const [grade, setGrade] = useState(project.grade?.toString() ?? "");
  const [error, setError] = useState("");
  async function decide(status: "en_revision" | "aprobado" | "devuelto") {
    setError("");
    const value = grade.trim() === "" ? null : Number(grade.replace(",", "."));
    if (value !== null && (Number.isNaN(value) || value < 0 || value > 5))
      return setError("La nota va de 0.0 a 5.0");
    const { error: e } = await supabase.rpc("owner_review_final_project", {
      _id: project.id,
      _status: status,
      _feedback: feedback,
      _grade: value,
    });
    if (e) return setError(describeDbError(e));
    await onDone(`Trabajo ${statusText[status]?.toLowerCase()}.`);
  }
  return (
    <section
      aria-label="Revisión del trabajo"
      className="mt-8 rounded-2xl border bg-card p-5 sm:p-6"
    >
      <h2 className="text-lg font-bold text-foreground">{project.title}</h2>
      {project.description && (
        <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">
          {project.description}
        </p>
      )}
      <ul className="mt-3 space-y-1 text-sm">
        {project.repository_url && (
          <li>
            Repositorio:{" "}
            <a
              className="text-teal underline"
              href={project.repository_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.repository_url}
            </a>
          </li>
        )}
        {project.demo_url && (
          <li>
            Demo:{" "}
            <a
              className="text-teal underline"
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.demo_url}
            </a>
          </li>
        )}
      </ul>
      {project.file_id && (
        <Button
          variant="outline"
          className="mt-3 min-h-11"
          onClick={() => openStoredFile("final-projects", `neon:${project.file_id}`)}
        >
          Abrir archivo entregado
        </Button>
      )}
      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_10rem]">
        <div className="space-y-1">
          <Label htmlFor="devolucion">Observaciones para el estudiante</Label>
          <Textarea
            id="devolucion"
            rows={4}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="nota-trabajo">Nota (0.0 a 5.0)</Label>
          <Input
            id="nota-trabajo"
            inputMode="decimal"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="min-h-11"
          />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="outline" className="min-h-11" onClick={() => decide("en_revision")}>
          Marcar en revisión
        </Button>
        <Button className="min-h-11" onClick={() => decide("aprobado")}>
          Aprobar
        </Button>
        <Button variant="outline" className="min-h-11" onClick={() => decide("devuelto")}>
          Devolver con observaciones
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </section>
  );
}
