import { useState } from "react";
import { Clock } from "lucide-react";
import type { CurriculumClass } from "@/data/curriculum-types";
import { embedUrl } from "@/lib/campus";
import { cn } from "@/lib/utils";
import { EvaluationForm } from "./EvaluationForm";
import { InlineText, TheoryText } from "./RichText";
import { SlideDeck } from "./SlideDeck";

const stages = [
  { id: "preparacion", label: "1. Material previo" },
  { id: "clase", label: "2. Clase" },
  { id: "practica", label: "3. Práctica y evaluación" },
] as const;

function Pending({ text }: { text: string }) {
  return (
    <p className="rounded-xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
      {text}
    </p>
  );
}

function Heading({ children }: { children: string }) {
  return <h2 className="text-xl font-bold text-foreground">{children}</h2>;
}

/**
 * Una clase en tres momentos: material previo, video y práctica. La usan el aula y la revisión de
 * material de la vista previa. Hay que darle `key` con el id de la clase para que vuelva al inicio
 * al cambiar de clase.
 */
export function ClassView({
  cls,
  persist,
}: {
  cls: CurriculumClass;
  persist?: { itemSlug: string; classId: string };
}) {
  const [stage, setStage] = useState<(typeof stages)[number]["id"]>("preparacion");
  const video = cls.video?.status === "publicado" ? cls.video : undefined;
  const videoSrc = video ? embedUrl(video.url) : null;
  const objectives = cls.objectives?.length ? cls.objectives : cls.presentation?.objectives;
  const hasMaterial = Boolean(
    cls.presentation?.slides.length || cls.theory || cls.concepts?.length || cls.example,
  );

  return (
    <>
      {cls.durationMinutes ? (
        <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="size-4" aria-hidden="true" /> Duración estimada: {cls.durationMinutes}{" "}
          minutos
        </p>
      ) : null}
      {cls.description && (
        <p className="mt-3 max-w-3xl text-base leading-7 text-foreground/85">{cls.description}</p>
      )}

      <div
        role="tablist"
        aria-label="Momentos de la clase"
        className="mt-6 flex gap-1 overflow-x-auto border-b border-border"
      >
        {stages.map((s) => (
          <button
            key={s.id}
            role="tab"
            type="button"
            aria-selected={stage === s.id}
            onClick={() => setStage(s.id)}
            className={cn(
              "min-h-11 shrink-0 border-b-2 px-4 text-sm font-semibold",
              stage === s.id
                ? "border-teal text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-6" role="tabpanel">
        {stage === "preparacion" && (
          <div className="space-y-10">
            {!hasMaterial && (
              <Pending text="El material previo de esta clase está en preparación." />
            )}
            {objectives && objectives.length > 0 && (
              <section>
                <Heading>Al terminar vas a poder</Heading>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base leading-7 text-foreground/85">
                  {objectives.map((objective) => (
                    <li key={objective}>
                      <InlineText text={objective} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {cls.presentation && cls.presentation.slides.length > 0 && (
              <SlideDeck presentation={cls.presentation} cls={cls} />
            )}
            {cls.concepts && cls.concepts.length > 0 && (
              <section>
                <Heading>Conceptos clave</Heading>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  {cls.concepts.map((concept) => (
                    <div key={concept.term} className="rounded-xl border border-border bg-card p-4">
                      <dt className="font-bold text-foreground">
                        <InlineText text={concept.term} />
                      </dt>
                      <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                        <InlineText text={concept.definition} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
            {cls.theory && (
              <section className="max-w-3xl">
                <Heading>Explicación</Heading>
                <TheoryText text={cls.theory} className="mt-4" />
              </section>
            )}
            {cls.example && (
              <section className="max-w-3xl">
                <Heading>Ejemplo práctico</Heading>
                {cls.exampleLanguage ? (
                  <pre className="dark mt-4 overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-sm leading-6 [font-variant-ligatures:none] text-foreground">
                    <code data-language={cls.exampleLanguage}>{cls.example}</code>
                  </pre>
                ) : (
                  <div className="mt-4 rounded-xl border border-border bg-card p-5">
                    <TheoryText text={cls.example} />
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {stage === "clase" && (
          <div className="space-y-8">
            {videoSrc ? (
              <div className="aspect-video overflow-hidden rounded-xl border border-border bg-black">
                <iframe
                  src={videoSrc}
                  title={video?.title}
                  className="h-full w-full"
                  allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : (
              <Pending text="El video de esta clase todavía no está publicado. Mientras tanto puedes estudiar el material previo y hacer la práctica." />
            )}
            {cls.resources && cls.resources.length > 0 && (
              <section>
                <Heading>Recursos adicionales</Heading>
                <ul className="mt-3 space-y-1">
                  {cls.resources.map((resource) => (
                    <li key={resource.url}>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center font-semibold text-teal underline-offset-4 hover:underline"
                      >
                        {resource.title || resource.url}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {stage === "practica" && (
          <div className="space-y-8">
            {cls.activity ? (
              <section className="max-w-3xl">
                <Heading>{`Actividad: ${cls.activity.title}`}</Heading>
                {cls.activity.objective && (
                  <p className="mt-3 text-sm leading-6 text-foreground">
                    <strong>Objetivo:</strong> {cls.activity.objective}
                  </p>
                )}
                {cls.activity.durationMinutes ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tiempo estimado: {cls.activity.durationMinutes} min
                  </p>
                ) : null}
                <TheoryText text={cls.activity.instructions} className="mt-3" />
                <ActivityList title="Qué necesitas" items={cls.activity.resources} />
                {cls.activity.deliverable && (
                  <p className="mt-4 text-sm leading-6 text-foreground">
                    <strong>Qué entregas:</strong> {cls.activity.deliverable}
                  </p>
                )}
                <ActivityList title="Cómo se evalúa" items={cls.activity.criteria} />
                {cls.activity.feedback && (
                  <p className="mt-4 rounded-lg border border-border bg-muted/40 p-3 text-sm leading-6 text-muted-foreground">
                    {cls.activity.feedback}
                  </p>
                )}
              </section>
            ) : (
              <Pending text="La actividad práctica de esta clase está en preparación." />
            )}
            {cls.commonMistakes && cls.commonMistakes.length > 0 && (
              <section className="max-w-3xl">
                <Heading>Errores frecuentes</Heading>
                <ul className="mt-3 space-y-3">
                  {cls.commonMistakes.map((m) => (
                    <li
                      key={m.mistake}
                      className="rounded-lg border border-border p-3 text-sm leading-6"
                    >
                      <p className="font-semibold text-foreground">{m.mistake}</p>
                      <p className="text-muted-foreground">{m.fix}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {cls.goodPractices && cls.goodPractices.length > 0 && (
              <section className="max-w-3xl">
                <ActivityList title="Buenas prácticas" items={cls.goodPractices} />
              </section>
            )}
            {cls.evaluation ? (
              <section>
                <Heading>{cls.evaluation.title}</Heading>
                <div className="mt-4">
                  <EvaluationForm evaluation={cls.evaluation} {...(persist ? { persist } : {})} />
                </div>
              </section>
            ) : (
              <Pending text="La evaluación de esta clase está en preparación." />
            )}
          </div>
        )}
      </div>
    </>
  );
}

function ActivityList({ title, items }: { title: string; items?: string[] | undefined }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-4">
      <p className="text-sm font-semibold text-foreground">{title}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
