import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, Stat, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { courses, programs } from "@/data/catalog";
import { db as supabase } from "@/integrations/db/client";
import { describeDbError, useContentOverrides } from "@/lib/admin";
import { useStaff, type StaffArea } from "@/lib/staff";
import { hiddenItemKeys, panelOnlyItems } from "@/lib/content-overrides";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Panel | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: AdminHome,
});

type Dashboard = {
  inscripciones: number;
  pendientes: number;
  aprobadas: number;
  rechazadas: number;
  estudiantes_activos: number;
  clases_completadas: number;
  evaluaciones_rendidas: number;
  repasos_rendidos: number;
  trabajos_pendientes: number;
  certificados_solicitados: number;
  certificados_emitidos: number;
  correos_pendientes: number;
  por_programa: { titulo: string; tipo: string; total: number; aprobadas: number }[];
};

type ProgramRow = Dashboard["por_programa"][number];

/** Todos los indicadores salen de la base (owner_dashboard). Si la base no responde se muestra "Sin datos". */
function AdminHome() {
  const staff = useStaff();
  if (!staff.loading && !staff.isOwner && staff.isTeacher) return <TeacherHome areas={staff.areas} />;
  return <OwnerHome />;
}

/** Resumen del docente: sus carreras o cursos y accesos a lo que puede revisar. */
function TeacherHome({ areas }: { areas: StaffArea[] }) {
  const title = (a: StaffArea) =>
    (a.type === "program" ? programs : courses).find((p) => p.slug === a.slug)?.title ?? a.slug;
  return (
    <AdminShell title="Resumen">
      <h2 className="text-lg font-bold text-foreground">Tus áreas</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {areas.map((a) => (
          <li key={`${a.type}:${a.slug}`} className="rounded-lg border p-3">
            {a.type === "program" ? "Carrera" : "Curso"} · {title(a)}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild className="min-h-11">
          <Link to="/admin/estudiantes">Estudiantes y progreso</Link>
        </Button>
        <Button asChild variant="outline" className="min-h-11">
          <Link to="/admin/trabajos">Trabajos finales</Link>
        </Button>
        <Button asChild variant="outline" className="min-h-11">
          <Link to="/admin/repasos">Repasos</Link>
        </Button>
      </div>
    </AdminShell>
  );
}

function OwnerHome() {
  const dashboard = useQuery({
    queryKey: ["owner-dashboard"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("owner_dashboard");
      if (error) throw error;
      return data as Dashboard;
    },
  });
  const content = useContentOverrides();
  const pendingActivities = useQuery({
    queryKey: ["admin-activities-pending"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("activity_submissions")
        .select("id", { count: "exact", head: true })
        .eq("status", "entregada");
      if (error) throw error;
      return count ?? 0;
    },
  });
  // Publicadas = catálogo menos lo despublicado o archivado en el panel, más lo creado y publicado en el panel.
  const hidden = hiddenItemKeys(content.data);
  const extra = panelOnlyItems(content.data);
  const publishedPrograms = programs.filter((p) => !hidden.has(`program:${p.slug}`)).length + extra.filter((i) => i.type === "program").length;
  const publishedCourses = courses.filter((c) => !hidden.has(`course:${c.slug}`)).length + extra.filter((i) => i.type === "course").length;
  const d = dashboard.data;
  const v = (n: number | undefined) => (d ? Number(n ?? 0) : null);
  const columns: Column<ProgramRow>[] = [
    { key: "titulo", header: "Programa", primary: true, cell: (r) => r.titulo },
    { key: "tipo", header: "Tipo", cell: (r) => (r.tipo === "program" ? "Carrera" : "Curso") },
    { key: "total", header: "Solicitudes", cell: (r) => r.total },
    { key: "aprobadas", header: "Aprobadas", cell: (r) => r.aprobadas },
  ];
  return (
    <AdminShell title="Resumen">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        <Stat label="Inscripciones" value={v(d?.inscripciones)} />
        <Stat label="Pendientes de revisión" value={v(d?.pendientes)} />
        <Stat label="Aprobadas" value={v(d?.aprobadas)} />
        <Stat label="Rechazadas" value={v(d?.rechazadas)} />
        <Stat
          label="Estudiantes activos"
          value={v(d?.estudiantes_activos)}
          hint="Con clases completadas en los últimos 30 días"
        />
        <Stat label="Clases completadas" value={v(d?.clases_completadas)} />
        <Stat label="Evaluaciones rendidas" value={v(d?.evaluaciones_rendidas)} />
        <Stat label="Repasos rendidos" value={v(d?.repasos_rendidos)} />
        <Stat label="Actividades por revisar" value={pendingActivities.data ?? null} />
        <Stat label="Trabajos finales por revisar" value={v(d?.trabajos_pendientes)} />
        <Stat label="Certificados solicitados" value={v(d?.certificados_solicitados)} />
        <Stat label="Certificados emitidos" value={v(d?.certificados_emitidos)} />
        <Stat label="Correos sin enviar" value={v(d?.correos_pendientes)} />
        <Stat label="Carreras publicadas" value={content.isLoading ? null : publishedPrograms} />
        <Stat label="Cursos publicados" value={content.isLoading ? null : publishedCourses} />
      </div>
      {dashboard.error && (
        <p className="mt-4 text-sm text-destructive">
          No se pudieron leer los indicadores: {describeDbError(dashboard.error)}
        </p>
      )}
      {content.error && (
        <p className="mt-4 rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm text-foreground">
          {describeDbError(content.error)}
        </p>
      )}
      {d && d.por_programa.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-lg font-bold text-foreground">Solicitudes por programa</h2>
          <ResponsiveTable
            caption="Solicitudes por programa"
            rows={d.por_programa}
            columns={columns}
            rowKey={(r) => `${r.tipo}-${r.titulo}`}
          />
        </div>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild className="min-h-11">
          <Link to="/admin/academico">Gestión académica</Link>
        </Button>
        <Button asChild variant="outline" className="min-h-11">
          <Link to="/admin/inscripciones">Revisar inscripciones</Link>
        </Button>
      </div>
    </AdminShell>
  );
}
