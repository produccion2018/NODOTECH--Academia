import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { Stat } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { courses, programs } from "@/data/catalog";
import { supabase } from "@/integrations/supabase/client";
import { describeDbError, useContentOverrides } from "@/lib/admin";
import { isApproved } from "@/lib/learning-path";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Panel | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: AdminHome,
});

function AdminHome() {
  const enrollments = useQuery({
    queryKey: ["admin-enrollment-status"],
    queryFn: async () => {
      const { data, error } = await supabase.from("enrollments").select("status");
      if (error) throw error;
      return data;
    },
  });
  const content = useContentOverrides();
  const rows = enrollments.data;
  return (
    <AdminShell title="Resumen">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Inscripciones" value={rows ? rows.length : null} />
        <Stat
          label="Pendientes de revisión"
          value={
            rows
              ? rows.filter((r) => !isApproved(r.status) && !/rech|reject/i.test(r.status)).length
              : null
          }
        />
        <Stat label="Carreras publicadas" value={programs.length} />
        <Stat label="Cursos publicados" value={courses.length} />
      </div>
      {enrollments.error && (
        <p className="mt-4 text-sm text-destructive">
          No se pudieron leer las inscripciones: {describeDbError(enrollments.error)}
        </p>
      )}
      {content.error && (
        <p className="mt-4 rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm text-foreground">
          {describeDbError(content.error)}
        </p>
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
