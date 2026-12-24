import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { Section, SectionHeader } from "@/components/ds";
import { Button } from "@/components/ui/button";

const points = [
  "Lo descargas en PDF desde tu aula",
  "Cada certificado tiene un código único",
  "Cualquier persona puede comprobarlo en este sitio",
];

/** Certificado de finalización, con una muestra que sigue el diseño del PDF real. */
export function CertificateSection() {
  return (
    <Section tone="dark">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader
            label="Certificado"
            title="Demuestra lo que aprendiste"
            lead="Cuando completas tu carrera o curso y apruebas el trabajo final, puedes pedir tu certificado sin costo."
          />
          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-foreground">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" size="cta" className="mt-7">
            <Link to="/verificar">
              Verificar un certificado
              <ArrowRight />
            </Link>
          </Button>
          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            Es un certificado de finalización de NODOTECH. No es un título oficial.
          </p>
        </div>
        <div
          role="img"
          aria-label="Muestra del certificado de finalización de NODOTECH"
          className="rounded-lg bg-white p-2 text-center text-navy shadow-lift sm:p-3 lg:rotate-2"
        >
          <div className="border-2 border-navy p-1">
            <div className="flex flex-col items-center border border-gold px-4 py-6 sm:py-9">
              <div className="flex items-center gap-2">
                <LogoMark className="h-7 w-7" />
                <span className="font-heading text-lg font-extrabold">
                  NODO<span className="text-teal">TECH</span>
                </span>
              </div>
              <p className="mt-4 font-heading text-sm font-extrabold sm:text-lg">
                CERTIFICADO DE FINALIZACIÓN
              </p>
              <p className="mt-4 font-heading text-xl font-bold text-graphite sm:text-2xl">
                Tu nombre
              </p>
              <p className="mt-2 text-xs text-graphite sm:text-sm">
                por haber completado la carrera
              </p>
              <p className="mt-1 text-sm font-bold text-teal sm:text-base">Desarrollo Full Stack</p>
              <p className="label-mono mt-6 rounded bg-gold/20 px-3 py-1 uppercase text-graphite">
                Muestra sin validez
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
