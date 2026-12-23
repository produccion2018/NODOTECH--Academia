import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BadgeCheck, Search, XCircle } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { db } from "@/integrations/db/client";

type Verified = {
  course_title: string;
  issued_at: string;
  holder_name: string | null;
  item_type: string | null;
  hours: number | null;
  duration: string | null;
  status: string;
  signers: { full_name: string; role_title: string }[];
};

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
  // Consulta real a la base: verify_certificate solo devuelve datos del certificado (sin documento ni contacto).
  const lookup = useQuery({
    queryKey: ["verify-certificate", codigo],
    enabled: Boolean(codigo),
    queryFn: async () => {
      const { data, error } = await db.rpc("verify_certificate", { _code: codigo! });
      if (error) throw error;
      return ((Array.isArray(data) ? data[0] : data) ?? null) as Verified | null;
    },
  });
  const certificate = lookup.data ?? null;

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
                placeholder="Ej.: NT-1A2B3C4D5E"
                className="h-12 pl-12 uppercase"
                aria-label="Código del certificado"
                required
              />
            </div>
            <Button type="submit" size="lg" className="h-12 bg-primary text-primary-foreground">
              Verificar
            </Button>
          </form>

          {codigo && lookup.isLoading && <p className="mt-8 text-sm text-muted-foreground">Consultando…</p>}
          {codigo && lookup.error && (
            <p role="alert" className="mt-8 text-sm text-destructive">
              No pudimos consultar en este momento. Inténtalo de nuevo más tarde.
            </p>
          )}
          {codigo &&
            !lookup.isLoading &&
            !lookup.error &&
            (certificate ? (
              <div className="mt-8 rounded-2xl border bg-card p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  {certificate.status === "emitido" ? (
                    <BadgeCheck className="h-8 w-8 text-success" />
                  ) : (
                    <XCircle className="h-8 w-8 text-destructive" />
                  )}
                  <div>
                    <p className="font-bold text-primary">
                      {certificate.status === "emitido" ? "Certificado válido" : "Certificado anulado"}
                    </p>
                    <p className="text-xs text-muted-foreground">Código {codigo.toUpperCase()}</p>
                  </div>
                </div>
                <dl className="mt-6 grid gap-4 border-t pt-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">Estudiante</dt>
                    <dd className="mt-1 font-semibold text-primary">{certificate.holder_name ?? "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      {certificate.item_type === "program" ? "Carrera" : "Curso"}
                    </dt>
                    <dd className="mt-1 font-semibold text-primary">{certificate.course_title}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Intensidad</dt>
                    <dd className="mt-1">
                      {[certificate.hours ? `${certificate.hours} horas` : "", certificate.duration ?? ""]
                        .filter(Boolean)
                        .join(" · ") || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Fecha de emisión</dt>
                    <dd className="mt-1">{new Date(certificate.issued_at).toLocaleDateString("es-CO", { dateStyle: "long" })}</dd>
                  </div>
                  {certificate.signers.length > 0 && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-muted-foreground">Firmado por</dt>
                      <dd className="mt-1">
                        {certificate.signers.map((s) => `${s.full_name} (${s.role_title})`).join(" · ")}
                      </dd>
                    </div>
                  )}
                </dl>
                <p className="mt-6 rounded-lg bg-mist px-4 py-3 text-xs leading-5 text-muted-foreground">
                  Certificado de finalización emitido por NODOTECH. No es un título oficial.
                </p>
              </div>
            ) : (
              <div className="mt-8 flex gap-3 rounded-2xl border bg-card p-6">
                <XCircle className="h-6 w-6 shrink-0 text-destructive" />
                <div>
                  <p className="font-bold text-primary">No encontramos un certificado con ese código</p>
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
