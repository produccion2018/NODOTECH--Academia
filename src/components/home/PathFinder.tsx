import { useEffect, useRef, useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { ProgramTile, Section, SectionHeader } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { courses, programs } from "@/data/catalog";
import { suggest, themes, type Experience, type Goal, type ThemeId } from "@/lib/catalog-themes";
import { useHiddenItems } from "@/lib/content-overrides";

type Answers = { goal?: Goal; theme?: ThemeId; experience?: Experience };
type Question = {
  key: keyof Answers;
  title: string;
  options: { value: string; label: string; hint?: string }[];
};

const questions: Question[] = [
  {
    key: "goal",
    title: "¿Qué quieres lograr?",
    options: [
      {
        value: "carrera",
        label: "Aprender un área completa",
        hint: "Una carrera de varios meses, con proyecto final",
      },
      { value: "curso", label: "Sumar una habilidad concreta", hint: "Un curso de pocas semanas" },
      { value: "no-se", label: "Todavía no lo sé", hint: "Te mostramos una opción de cada tipo" },
    ],
  },
  {
    key: "theme",
    title: "¿Qué te llama más la atención?",
    options: themes.map(({ id, label }) => ({ value: id, label })),
  },
  {
    key: "experience",
    title: "¿Ya sabes algo del tema?",
    options: [
      { value: "nada", label: "No, empiezo desde cero" },
      { value: "algo", label: "Sí, conozco lo básico" },
    ],
  },
];

/** Test corto de tres preguntas que sugiere carreras o cursos del catálogo. No guarda ni envía respuestas. */
export function PathFinder() {
  const hidden = useHiddenItems();
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Al cambiar de pregunta, el foco pasa al nuevo título para lectores de pantalla y teclado.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };
  const question = questions[step];
  const { goal, theme, experience } = answers;
  const results =
    !question && goal && theme && experience
      ? suggest(
          { goal, theme, experience },
          {
            programs: programs.filter((p) => !hidden.has(`program:${p.slug}`)),
            courses: courses.filter((c) => !hidden.has(`course:${c.slug}`)),
          },
        )
      : [];

  return (
    <Section id="para-mi" tone="muted">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="self-start">
          <SectionHeader
            label="Encuentra tu ruta"
            title="¿No sabes cuál elegir?"
            lead="Responde tres preguntas y te sugerimos por dónde empezar."
          />
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-8">
          <div className="flex gap-1.5" aria-hidden="true">
            {questions.map((q, index) => (
              <span
                key={q.key}
                className={
                  index <= step
                    ? "h-1.5 flex-1 rounded-full bg-teal"
                    : "h-1.5 flex-1 rounded-full bg-border"
                }
              />
            ))}
          </div>
          {question ? (
            <div key={question.key}>
              <p className="label-mono mt-6 uppercase text-muted-foreground">
                Pregunta {step + 1} de {questions.length}
              </p>
              <h3
                ref={heading}
                tabIndex={-1}
                className="mt-2 text-xl font-bold text-foreground outline-none sm:text-2xl"
              >
                {question.title}
              </h3>
              <div
                className={
                  question.options.length > 3 ? "mt-5 grid gap-3 sm:grid-cols-2" : "mt-5 grid gap-3"
                }
              >
                {question.options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setAnswers((current) => ({ ...current, [question.key]: option.value }));
                      go(step + 1);
                    }}
                    className="min-h-14 rounded-xl border border-border bg-background px-4 py-3 text-left transition-colors hover:border-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <span className="block font-semibold text-foreground">{option.label}</span>
                    {option.hint && (
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {option.hint}
                      </span>
                    )}
                  </button>
                ))}
              </div>
              {step > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  className="mt-4 min-h-11"
                  onClick={() => go(step - 1)}
                >
                  <ArrowLeft />
                  Pregunta anterior
                </Button>
              )}
            </div>
          ) : (
            <div>
              <h3
                ref={heading}
                tabIndex={-1}
                className="mt-6 text-xl font-bold text-foreground outline-none sm:text-2xl"
              >
                {results.length > 0
                  ? "Puedes empezar por aquí"
                  : "No encontramos una opción publicada para esas respuestas"}
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {results.map((item) => (
                  <ProgramTile key={`${item.kind}-${item.slug}`} item={item} />
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                Mira el temario completo antes de decidir: cada documento permite una sola
                inscripción.
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-4 min-h-11"
                onClick={() => {
                  setAnswers({});
                  go(0);
                }}
              >
                <RotateCcw />
                Volver a empezar
              </Button>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
