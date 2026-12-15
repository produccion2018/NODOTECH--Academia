import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BadgeCheck, Search, XCircle } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate, getCertificate, getStudent } from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

type VerifySearch = { codigo?: string };

export const Route = createFileRoute("/verificar")({
  validateSearch: (search: Record<string, unknown>): VerifySearch =>
    typeof search["codigo"] === "string" ? { codigo: search["codigo"] } : {},
  head: () => ({
    meta: [
      { title: "Verificar certificado | NODOTECH" },
      {
        name: "description",
        content:
          "Comprueba la autenticidad de un certificado de finalización emitido por NODOTECH.",
      },
      { property: "og:title", content: "Verificar certificado | NODOTECH" },
      {
        property: "og:description",
        content: "Comprueba un certificado de finalización de NODOTECH con su código.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VerifyPage,
});

function VerifyPage() {
  const { codigo } = Route.useSearch();
  const navigate = useNavigate({ from: "/verificar" });
  const [value, setValue] = useState(codigo ?? "");
  const certificate = codigo ? getCertificate(codigo) : undefined;
  const student = certificate ? getStudent(certificate.studentId) : undefined;
  const course = certificate ? getCourse(certificate.courseSlug) : undefined;

  return (
    <PublicLayout>
      <PageHero
        eyebrow="Certificados"
        title="Verificar un certificado"
        description="Ingresa el código que aparece en el certificado para comprobar que fue emitido por NODOTECH."
      />
      <section className="py-14 sm:py-20">
        <div className="container-site max-w-2xl">
          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              void navigate({ search: value.trim() ? { codigo: value.trim() } : {} });
            }}
          >
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Ej.: NDT-DEMO-2026-0001"
                className="h-12 pl-12 uppercase"
                aria-label="Código del certificado"
                required
              />
            </div>
            <Button type="submit" size="lg" className="h-12 bg-primary text-primary-foreground">
              Verificar
            </Button>
          </form>

          {codigo &&
            (certificate && course ? (
              <div className="mt-8 rounded-2xl border bg-card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-8 w-8 text-success" />
                  <div>
                    <p className="font-bold text-primary">
                      {certificate.status === "emitido"
                        ? "Certificado válido"
                        : "Certificado en preparación"}
                    </p>
                    <p className="text-xs text-muted-foreground">Código {certificate.code}</p>
                  </div>
                </div>
                <dl className="mt-6 grid gap-4 border-t pt-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">Estudiante</dt>
                    <dd className="mt-1 font-semibold text-primary">{student?.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Curso</dt>
                    <dd className="mt-1 font-semibold text-primary">{course.title}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Intensidad</dt>
                    <dd className="mt-1">{course.hours} horas</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Fecha de emisión</dt>
                    <dd className="mt-1">{formatDate(certificate.issuedAt)}</dd>
                  </div>
                </dl>
                <p className="mt-6 rounded-lg bg-gold/10 px-4 py-3 text-xs leading-5 text-graphite">
                  Resultado de demostración: esta versión consulta certificados ficticios. La
                  verificación real se habilitará cuando se conecte la plataforma.
                </p>
              </div>
            ) : (
              <div className="mt-8 flex gap-3 rounded-2xl border bg-card p-6">
                <XCircle className="h-6 w-6 shrink-0 text-destructive" />
                <div>
                  <p className="font-bold text-primary">
                    No encontramos un certificado con ese código
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Revisa que el código esté escrito tal como aparece en el documento.
                  </p>
                </div>
              </div>
            ))}
          <p className="mt-10 text-xs leading-5 text-muted-foreground">
            Los certificados de NODOTECH acreditan la finalización de recorridos propios. No
            constituyen títulos oficiales ni habilitan para el ejercicio profesional.
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
