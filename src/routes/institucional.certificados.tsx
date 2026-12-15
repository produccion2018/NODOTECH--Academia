import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Panel, PortalHeader, StatusBadge } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { certificates, formatDate, getStudent, students } from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

export const Route = createFileRoute("/institucional/certificados")({
  head: () => ({ meta: [{ title: "Certificados | Portal institucional" }] }),
  component: CertificatesPage,
});

function CertificatesPage() {
  const eligible = students.flatMap((student) =>
    student.enrollments
      .filter(
        (enrollment) =>
          enrollment.status === "finalizado" &&
          !certificates.some(
            (item) => item.studentId === student.id && item.courseSlug === enrollment.courseSlug,
          ),
      )
      .map((enrollment) => ({ student, enrollment })),
  );

  return (
    <>
      <PortalHeader
        eyebrow="Académico"
        title="Certificados"
        description="Certificados de finalización emitidos y estudiantes que ya cumplen los requisitos."
      />
      <div className="overflow-hidden rounded-2xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-mist/60 hover:bg-mist/60">
              <TableHead>Código</TableHead>
              <TableHead>Estudiante</TableHead>
              <TableHead className="hidden md:table-cell">Curso</TableHead>
              <TableHead className="hidden sm:table-cell">Emisión</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">
                <span className="sr-only">Verificar</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {certificates.map((item) => (
              <TableRow key={item.code}>
                <TableCell className="font-mono text-xs">{item.code}</TableCell>
                <TableCell>
                  <Link
                    to="/institucional/estudiantes/$id"
                    params={{ id: item.studentId }}
                    className="font-semibold text-primary hover:text-teal"
                  >
                    {getStudent(item.studentId)?.name}
                  </Link>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {getCourse(item.courseSlug)?.title}
                </TableCell>
                <TableCell className="hidden text-muted-foreground sm:table-cell">
                  {formatDate(item.issuedAt)}
                </TableCell>
                <TableCell>
                  <StatusBadge status={item.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild size="sm" variant="ghost">
                    <Link to="/verificar" search={{ codigo: item.code }}>
                      <ShieldCheck className="h-4 w-4" />
                      <span className="sr-only sm:not-sr-only">Verificar</span>
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <Panel
        title="Listos para certificar"
        description="Finalizaron el curso y no tienen certificado emitido"
        className="mt-6"
        flush
      >
        {eligible.length ? (
          <ul className="divide-y">
            {eligible.map(({ student, enrollment }) => (
              <li
                key={`${student.id}-${enrollment.courseSlug}`}
                className="flex items-center gap-3 px-5 py-3 text-sm"
              >
                <span className="min-w-0 flex-1">
                  <span className="font-semibold text-primary">{student.name}</span> ·{" "}
                  {getCourse(enrollment.courseSlug)?.title}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => notifyPreview("Emisión de certificado")}
                >
                  Emitir
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-4 text-sm text-muted-foreground">
            No hay estudiantes pendientes de certificación.
          </p>
        )}
      </Panel>
    </>
  );
}
