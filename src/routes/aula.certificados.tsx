import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Download, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  EmptyState,
  Panel,
  PortalHeader,
  ProgressLine,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getStudentContext } from "@/components/portal/student-context";
import { certificates, demoStudentId, formatDate } from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

export const Route = createFileRoute("/aula/certificados")({
  head: () => ({ meta: [{ title: "Certificados | NODOTECH" }] }),
  component: StudentCertificatesPage,
});

function StudentCertificatesPage() {
  const { courses } = getStudentContext();
  const own = certificates.filter((item) => item.studentId === demoStudentId);
  const inProgress = courses.filter((item) => item.enrollment.status !== "finalizado");

  return (
    <>
      <PortalHeader
        eyebrow="Mi cuenta"
        title="Certificados"
        description="Certificados de finalización de tus cursos. Cada uno tiene un código que cualquier persona puede verificar."
      />
      <Panel title="Certificados emitidos" flush>
        {own.length ? (
          <ul className="divide-y">
            {own.map((item) => (
              <li
                key={item.code}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"
              >
                <Award className="hidden h-8 w-8 shrink-0 text-gold sm:block" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-primary">{getCourse(item.courseSlug)?.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Código {item.code} · emitido el {formatDate(item.issuedAt)}
                  </p>
                </div>
                <StatusBadge status={item.status} />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => notifyPreview("Descarga del certificado")}
                  >
                    <Download className="h-4 w-4" />
                    PDF
                  </Button>
                  <Button asChild size="sm" variant="ghost">
                    <Link to="/verificar" search={{ codigo: item.code }}>
                      <ShieldCheck className="h-4 w-4" />
                      Verificar
                    </Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="Todavía no tienes certificados"
            description="Completa un curso para obtener tu primer certificado de finalización."
          />
        )}
      </Panel>
      <Panel
        title="En camino"
        description="Cursos que todavía no cumplen los requisitos de certificación"
        className="mt-6"
        flush
      >
        <ul className="divide-y">
          {inProgress.map((item) => (
            <li
              key={item.course.slug}
              className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_16rem] sm:items-center"
            >
              <Link
                to="/aula/cursos/$slug"
                params={{ slug: item.course.slug }}
                className="font-semibold text-primary hover:text-teal"
              >
                {item.course.title}
              </Link>
              <ProgressLine value={item.progress} />
            </li>
          ))}
        </ul>
      </Panel>
      <p className="mt-6 text-xs leading-5 text-muted-foreground">
        Los certificados de NODOTECH acreditan la finalización de recorridos propios. No constituyen
        títulos oficiales ni habilitan para el ejercicio profesional.
      </p>
    </>
  );
}
