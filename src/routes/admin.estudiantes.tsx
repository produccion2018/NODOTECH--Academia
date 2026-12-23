import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, StatusBadge, type Column } from "@/components/ds";
import { Input } from "@/components/ui/input";
import { db as supabase } from "@/integrations/db/client";
import { db, describeDbError } from "@/lib/admin";
import { isApproved } from "@/lib/learning-path";
import { useStaff } from "@/lib/staff";

export const Route = createFileRoute("/admin/estudiantes")({
  head: () => ({ meta: [{ title: "Estudiantes | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: StudentsAdmin,
});

type Profile = { id: string; full_name: string | null; document_number: string | null; municipality: string | null; phone: string | null };
type Enrollment = { user_id: string; item_slug: string; item_title: string; status: string };
type Progress = { user_id: string; course_slug: string };
type Attempt = { user_id: string; item_slug: string; grade: number };

type Row = Profile & { enrollments: Enrollment[]; classesDone: number; attempts: number; best: number | null };

/** Estudiantes con sus inscripciones, avance y evaluaciones. Lectura permitida a propietarios por RLS. */
function StudentsAdmin() {
  const [query, setQuery] = useState("");
  const staff = useStaff();
  const data = useQuery({
    queryKey: ["admin-students", staff.isOwner],
    enabled: !staff.loading,
    queryFn: async () => {
      if (!staff.isOwner) {
        // Docente: solo estudiantes de su área, sin documento ni datos de contacto (la base filtra).
        const [students, progress, attempts] = await Promise.all([
          db.rpc("teacher_students"),
          supabase.from("lesson_progress").select("user_id,course_slug"),
          db.from("evaluation_attempts").select("user_id,item_slug,grade"),
        ]);
        if (students.error) throw students.error;
        if (progress.error) throw progress.error;
        const list = (students.data ?? []) as { user_id: string; full_name: string | null; item_slug: string; item_title: string; status: string }[];
        const profiles = [...new Map(list.map((r) => [r.user_id, r])).values()].map(
          (r): Profile => ({ id: r.user_id, full_name: r.full_name, document_number: null, municipality: null, phone: null }),
        );
        return {
          profiles,
          enrollments: list.map((r): Enrollment => ({ user_id: r.user_id, item_slug: r.item_slug, item_title: r.item_title, status: r.status })),
          progress: progress.data as Progress[],
          attempts: attempts.error ? null : (attempts.data as Attempt[]),
        };
      }
      const [profiles, enrollments, progress] = await Promise.all([
        supabase.from("profiles").select("id,full_name,document_number,municipality,phone"),
        supabase.from("enrollments").select("user_id,item_slug,item_title,status"),
        supabase.from("lesson_progress").select("user_id,course_slug"),
      ]);
      if (profiles.error) throw profiles.error;
      if (enrollments.error) throw enrollments.error;
      if (progress.error) throw progress.error;
      // Los intentos dependen de la migración del panel; si todavía no existe, se muestra sin ese dato.
      const attempts = await db.from("evaluation_attempts").select("user_id,item_slug,grade");
      return {
        profiles: profiles.data as Profile[],
        enrollments: enrollments.data as Enrollment[],
        progress: progress.data as Progress[],
        attempts: attempts.error ? null : (attempts.data as Attempt[]),
      };
    },
  });

  const rows: Row[] = (data.data?.profiles ?? []).map((p) => {
    const mine = (data.data?.attempts ?? []).filter((a) => a.user_id === p.id);
    return {
      ...p,
      enrollments: (data.data?.enrollments ?? []).filter((e) => e.user_id === p.id),
      classesDone: (data.data?.progress ?? []).filter((x) => x.user_id === p.id).length,
      attempts: mine.length,
      best: mine.length ? Math.max(...mine.map((a) => Number(a.grade))) : null,
    };
  });
  const filtered = rows.filter((r) => `${r.full_name ?? ""} ${r.document_number ?? ""}`.toLowerCase().includes(query.toLowerCase()));

  const columns: Column<Row>[] = [
    { key: "name", header: "Estudiante", primary: true, cell: (r) => r.full_name || "Sin nombre" },
    { key: "doc", header: "Documento", cell: (r) => r.document_number ?? "—" },
    { key: "city", header: "Municipio", cell: (r) => r.municipality ?? "—" },
    {
      key: "programs",
      header: "Inscripciones",
      cell: (r) =>
        r.enrollments.length === 0 ? (
          "—"
        ) : (
          <ul className="space-y-1">
            {r.enrollments.map((e) => (
              <li key={e.item_slug} className="flex flex-wrap items-center gap-2">
                <span>{e.item_title}</span>
                <StatusBadge status={isApproved(e.status) ? "aprobado" : /rech|reject/i.test(e.status) ? "rechazado" : "pendiente"} />
              </li>
            ))}
          </ul>
        ),
    },
    { key: "done", header: "Clases completadas", cell: (r) => r.classesDone },
    {
      key: "eval",
      header: "Evaluaciones",
      cell: (r) => (data.data?.attempts ? (r.attempts ? `${r.attempts} intentos · mejor ${r.best?.toFixed(1)}` : "Sin intentos") : "Sin datos"),
    },
  ];

  return (
    <AdminShell title="Estudiantes">
      <div className="flex flex-wrap items-end gap-4">
        <div className="w-full max-w-sm">
          <label htmlFor="buscar-estudiante" className="text-sm font-semibold">
            Buscar por nombre o documento
          </label>
          <Input id="buscar-estudiante" className="mt-1 h-11" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <Link to="/admin/inscripciones" className="inline-flex min-h-11 items-center text-sm font-semibold text-teal underline-offset-4 hover:underline">
          Aprobar o rechazar inscripciones →
        </Link>
      </div>
      {data.error ? (
        <p className="mt-6 text-sm text-destructive">No se pudieron leer los estudiantes: {describeDbError(data.error)}</p>
      ) : data.isLoading ? (
        <p className="mt-6 text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <div className="mt-6">
          <ResponsiveTable caption={`${filtered.length} estudiantes`} rows={filtered} columns={columns} rowKey={(r) => r.id} />
        </div>
      )}
    </AdminShell>
  );
}
