import type { ReactNode } from "react";
import { Check, FileText, Timer } from "lucide-react";
import { Section, SectionHeader } from "@/components/ds";
import { cn } from "@/lib/utils";

function Feature({
  title,
  text,
  className,
  children,
}: {
  title: string;
  text: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <li
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-border bg-card",
        className,
      )}
    >
      {/* Dibujo ilustrativo: los datos son de ejemplo y el texto de abajo explica la función. */}
      <div className="flex flex-1 items-center bg-mist p-5 sm:p-6" aria-hidden="true">
        {children}
      </div>
      <div className="border-t border-border p-5 sm:p-6">
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p>
      </div>
    </li>
  );
}

/** «El aula por dentro»: muestra con dibujos las funciones que ya existen en el aula. */
export function CampusPreview() {
  return (
    <Section>
      <SectionHeader
        label="El aula por dentro"
        title="Todo lo que necesitas para avanzar, en un solo lugar"
        lead="Estas son las herramientas que usarás en cada clase. Las imágenes son ejemplos."
      />
      <ul className="mt-10 grid gap-4 lg:grid-cols-5">
        <Feature
          className="lg:col-span-3"
          title="Clases con diapositivas y ejemplos"
          text="Cada clase explica el tema paso a paso, con ejemplos que puedes repetir desde el celular o el computador."
        >
          <div className="dark w-full rounded-xl border border-border bg-background p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="label-mono uppercase text-teal">HTML desde cero</span>
              <span className="label-mono text-muted-foreground">3 / 12</span>
            </div>
            <p className="mt-3 font-heading text-lg font-bold text-foreground">Tu primer título</p>
            <pre className="mt-3 overflow-hidden rounded-lg border border-border bg-card p-3 font-mono text-xs leading-6 text-muted-foreground sm:text-sm">
              <span className="text-teal">{"<h1>"}</span>
              <span className="text-foreground">Hola, Cartagena</span>
              <span className="text-teal">{"</h1>"}</span>
              {"\n"}
              <span className="text-teal">{"<p>"}</span>
              <span className="text-foreground">Esta es mi página.</span>
              <span className="text-teal">{"</p>"}</span>
            </pre>
          </div>
        </Feature>
        <Feature
          className="lg:col-span-2"
          title="Repasos con tiempo"
          text="Preguntas cortas para comprobar que entendiste la clase anterior antes de seguir."
        >
          <div className="w-full rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-foreground">
                ¿Qué etiqueta crea un enlace?
              </span>
              <span className="label-mono inline-flex shrink-0 items-center gap-1 rounded-md bg-gold/20 px-2 py-1 text-foreground">
                <Timer className="h-3.5 w-3.5" />
                0:32
              </span>
            </div>
            {["<link>", "<a>", "<p>"].map((option) => (
              <div
                key={option}
                className={cn(
                  "mt-2 flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-sm text-foreground",
                  option === "<a>" ? "border-teal bg-teal/10" : "border-border",
                )}
              >
                {option}
                {option === "<a>" && <Check className="h-4 w-4 text-teal" />}
              </div>
            ))}
          </div>
        </Feature>
        <Feature
          className="lg:col-span-2"
          title="Entregas con nota"
          text="Subes tu actividad, recibes comentarios y una nota sobre 5,0. Se aprueba con 3,0."
        >
          <div className="w-full rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 shrink-0 text-teal" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-foreground">Mi primera página</p>
                <p className="text-xs text-muted-foreground">Entrega revisada</p>
              </div>
              <span className="font-heading text-2xl font-extrabold text-foreground">4,5</span>
            </div>
            <p className="mt-3 border-l-2 border-teal pl-3 text-sm leading-6 text-muted-foreground">
              Buen orden. Agrega un texto a cada imagen para que todos puedan leerla.
            </p>
          </div>
        </Feature>
        <Feature
          className="lg:col-span-3"
          title="Tu avance siempre a la vista"
          text="Sabes qué clases terminaste, cuál sigue y cuánto falta para pedir tu certificado."
        >
          <div className="w-full rounded-xl border border-border bg-card p-4 sm:p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-foreground">Excel básico para el trabajo</span>
              <span className="label-mono text-muted-foreground">50 %</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-border">
              <div className="h-full w-1/2 rounded-full bg-teal" />
            </div>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ["Filas, columnas y formatos", true],
                ["Referencias y fórmulas", true],
                ["Funciones esenciales", false],
              ].map(([label, done]) => (
                <li key={String(label)} className="flex items-center gap-3 text-foreground">
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                      done ? "border-teal bg-teal text-white" : "border-border",
                    )}
                  >
                    {done && <Check className="h-3 w-3" />}
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Feature>
      </ul>
    </Section>
  );
}
