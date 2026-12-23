import { useEffect, useState } from "react";
import { Bot, Check, Clock, Lock, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, ProgressLine } from "@/components/portal/PortalUi";
import { cn } from "@/lib/utils";
import { formatDate, formatGrade, PASSING_GRADE } from "@/data/academic-demo";
import { quizDuration, quizTiming, type QuizQuestion } from "@/data/quizzes";

type Phase = "intro" | "running" | "done";

function clock(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

/**
 * Cuestionario individual con tiempo límite: una pregunta a la vez, sin volver atrás, y nota
 * inmediata al terminar. En la demostración el resultado no se guarda.
 */
export function TimedQuiz({
  questions,
  aiAllowed,
  aiPolicy,
  opensOn,
}: {
  questions: QuizQuestion[];
  aiAllowed: boolean;
  aiPolicy: string;
  opensOn?: string;
}) {
  const total = quizDuration(questions.length, aiAllowed);
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(total);

  useEffect(() => {
    if (phase !== "running") return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setPhase("done");
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  if (!questions.length) {
    return (
      <Panel title="Cuestionario de la clase">
        <p className="text-sm text-muted-foreground">
          El cuestionario de esta clase se carga junto con el temario.
        </p>
      </Panel>
    );
  }

  if (opensOn) {
    return (
      <Panel title="Cuestionario de la clase">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="h-4 w-4 text-teal" />
          Se habilita el {formatDate(opensOn, true)}, cuando se publique la clase.
        </p>
      </Panel>
    );
  }

  const question = questions[current];
  const correct = questions.filter((item) => answers[item.id] === item.answer).length;
  const grade = (correct / questions.length) * 5;

  function confirm() {
    if (!question || selected === null) return;
    const next = { ...answers, [question.id]: selected };
    setAnswers(next);
    setSelected(null);
    if (current + 1 >= questions.length) setPhase("done");
    else setCurrent(current + 1);
  }

  if (phase === "intro") {
    return (
      <Panel title="Cuestionario de la clase">
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            {questions.length} preguntas de opción múltiple sobre el tema de hoy.
          </li>
          <li className="flex gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            Tienes {clock(total)} minutos en total (
            {aiAllowed ? quizTiming.withAi : quizTiming.withoutAi} segundos por pregunta). Al
            terminar el tiempo se entrega lo que hayas respondido.
          </li>
          <li className="flex gap-2">
            <Bot className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            {aiAllowed
              ? "En esta etapa puedes apoyarte en la IA; el tiempo es mayor para que pienses qué preguntarle."
              : `Sin IA: responde con lo que aprendiste. IA permitida: ${aiPolicy.toLowerCase()}.`}
          </li>
          <li className="flex gap-2">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            Un solo intento. Las preguntas aparecen de a una y no se puede volver atrás.
          </li>
        </ul>
        <Button
          className="mt-5 bg-primary text-primary-foreground"
          onClick={() => setPhase("running")}
        >
          Comenzar cuestionario
        </Button>
      </Panel>
    );
  }

  if (phase === "running" && question) {
    return (
      <Panel
        title={`Pregunta ${current + 1} de ${questions.length}`}
        action={
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-semibold tabular-nums",
              remaining <= 30 ? "bg-destructive/10 text-destructive" : "bg-mist text-primary",
            )}
            aria-live="polite"
          >
            <Clock className="h-4 w-4" />
            {clock(remaining)}
          </span>
        }
      >
        <ProgressLine value={Math.round((current / questions.length) * 100)} />
        <p className="mt-5 font-semibold text-primary">{question.prompt}</p>
        {question.code && (
          <pre className="mt-3 overflow-x-auto rounded-xl bg-graphite p-4 font-mono text-sm leading-6 text-white">
            {question.code}
          </pre>
        )}
        <div className="mt-4 grid gap-2" role="radiogroup" aria-label={question.prompt}>
          {question.options.map((option, index) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected === index}
              onClick={() => setSelected(index)}
              className={cn(
                "flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                selected === index ? "border-teal bg-teal/5" : "hover:bg-mist",
              )}
            >
              <span className="font-semibold text-teal">{String.fromCharCode(65 + index)}.</span>
              <span className="font-mono text-[0.85rem]">{option}</span>
            </button>
          ))}
        </div>
        <div className="mt-5 flex justify-end">
          <Button
            className="bg-primary text-primary-foreground"
            disabled={selected === null}
            onClick={confirm}
          >
            {current + 1 === questions.length ? "Entregar" : "Siguiente"}
          </Button>
        </div>
      </Panel>
    );
  }

  return (
    <Panel
      title="Resultado del cuestionario"
      description={remaining === 0 ? "Se terminó el tiempo" : "Cuestionario entregado"}
    >
      <div className="flex flex-wrap items-end gap-6">
        <div>
          <p className="text-xs text-muted-foreground">Nota</p>
          <p
            className={cn(
              "font-heading text-3xl font-extrabold",
              grade >= PASSING_GRADE ? "text-success" : "text-destructive",
            )}
          >
            {formatGrade(grade)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Respuestas correctas</p>
          <p className="font-heading text-3xl font-extrabold text-primary">
            {correct}/{questions.length}
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          La nota suma al seguimiento del curso. En esta vista de demostración no se guarda.
        </p>
      </div>
      <ol className="mt-5 divide-y rounded-xl border">
        {questions.map((item, index) => {
          const answer = answers[item.id];
          const ok = answer === item.answer;
          return (
            <li key={item.id} className="flex gap-3 px-4 py-3 text-sm">
              {ok ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              ) : (
                <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              )}
              <div className="min-w-0">
                <p>
                  {index + 1}. {item.prompt}
                </p>
                {!ok && (
                  <p className="text-xs text-muted-foreground">
                    {answer === undefined ? "Sin responder" : "Incorrecta"} · Respuesta correcta:{" "}
                    {item.options[item.answer]}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}
