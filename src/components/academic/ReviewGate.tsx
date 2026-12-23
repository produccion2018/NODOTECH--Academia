import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { db } from "@/integrations/db/client";

type ReviewInfo = {
  class_id: string;
  mode: string;
  question_count: number;
  prep_seconds: number;
  eval_seconds: number;
  per_question_seconds: number | null;
  attempts_allowed: number;
  attempts_used: number;
  integrity_note: string;
  open_attempt: string | null;
  finished: boolean;
  best_score: number | null;
};
type Question = { id: string; prompt: string; options?: string[] | null };
type Result = {
  id: string;
  prompt: string;
  options?: string[] | null;
  answer?: string | null;
  expected?: string | null;
  given?: string | null;
  late: boolean;
  correct: boolean | null;
};

const modeText: Record<string, string> = {
  "sin-ia": "Sin IA",
  "con-ia": "IA permitida",
  practica: "Práctica: no cuenta para la nota",
  "tiempo-ampliado": "Tiempo ampliado",
  "entrega-codigo": "Entrega de código",
  justificacion: "Justifica tu respuesta",
};

function message(error: unknown) {
  return error && typeof error === "object" && "message" in error
    ? String((error as { message: unknown }).message)
    : "Error";
}

/** Cuenta regresiva contra la hora del servidor (corrige el desfase del reloj del dispositivo). */
function useCountdown(deadline: string | null, serverNow: string | null) {
  const offset = useRef(0);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!deadline || !serverNow) return setLeft(null);
    offset.current = new Date(serverNow).getTime() - Date.now();
    const tick = () =>
      setLeft(
        Math.max(
          0,
          Math.round((new Date(deadline).getTime() - (Date.now() + offset.current)) / 1000),
        ),
      );
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [deadline, serverNow]);
  return left;
}

function clock(seconds: number | null) {
  if (seconds === null) return "";
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/**
 * Repaso de la clase anterior, antes de esta clase. El tiempo lo controla la base: preparación, evaluación rápida
 * y máximo por respuesta. Si no hay repaso configurado para esta clase, no muestra nada.
 */
export function ReviewGate({ itemSlug, classId }: { itemSlug: string; classId: string }) {
  const queryClient = useQueryClient();
  const info = useQuery({
    queryKey: ["review-for-class", itemSlug, classId],
    retry: false,
    queryFn: async () => {
      const { data, error } = await db.rpc("review_for_class", {
        _item_slug: itemSlug,
        _gate_class_id: classId,
      });
      if (error) throw error;
      return ((Array.isArray(data) ? data[0] : data) ?? null) as ReviewInfo | null;
    },
  });
  const [stage, setStage] = useState<"idle" | "prep" | "eval" | "done">("idle");
  const [attempt, setAttempt] = useState<string | null>(null);
  const [prepUntil, setPrepUntil] = useState<string | null>(null);
  const [deadline, setDeadline] = useState<string | null>(null);
  const [serverNow, setServerNow] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [perQuestion, setPerQuestion] = useState<number | null>(null);
  const [questionDeadline, setQuestionDeadline] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [results, setResults] = useState<{
    score: number | null;
    pending: boolean;
    items: Result[];
  } | null>(null);
  const [error, setError] = useState("");
  const prepLeft = useCountdown(stage === "prep" ? prepUntil : null, serverNow);
  const evalLeft = useCountdown(stage === "eval" ? deadline : null, serverNow);
  const questionLeft = useCountdown(stage === "eval" ? questionDeadline : null, serverNow);
  const finishing = useRef(false);

  async function start() {
    setError("");
    const { data, error: e } = await db.rpc("start_review", {
      _item_slug: itemSlug,
      _class_id: info.data!.class_id,
    });
    if (e) return setError(message(e));
    const row = (Array.isArray(data) ? data[0] : data) as {
      attempt_id: string;
      prep_until: string;
      server_now: string;
    };
    setAttempt(row.attempt_id);
    setPrepUntil(row.prep_until);
    setServerNow(row.server_now);
    setStage("prep");
  }

  async function begin() {
    setError("");
    const { data, error: e } = await db.rpc("begin_review", { _attempt: attempt });
    if (e) return setError(message(e));
    const row = (Array.isArray(data) ? data[0] : data) as {
      deadline: string;
      per_question_seconds: number | null;
      server_now: string;
      questions: Question[];
    };
    setDeadline(row.deadline);
    setServerNow(row.server_now);
    setPerQuestion(row.per_question_seconds);
    setQuestions(row.questions);
    setIndex(0);
    setAnswer("");
    setQuestionDeadline(
      row.per_question_seconds
        ? new Date(
            new Date(row.server_now).getTime() + row.per_question_seconds * 1000,
          ).toISOString()
        : null,
    );
    setStage("eval");
  }

  async function finish() {
    if (finishing.current) return;
    finishing.current = true;
    const { data, error: e } = await db.rpc("finish_review", { _attempt: attempt });
    finishing.current = false;
    if (e) return setError(message(e));
    const row = (Array.isArray(data) ? data[0] : data) as {
      score: number | null;
      pending_review: boolean;
      results: Result[];
    };
    setResults({ score: row.score, pending: row.pending_review, items: row.results });
    setStage("done");
    await queryClient.invalidateQueries({ queryKey: ["review-for-class", itemSlug, classId] });
  }

  async function send(value: string) {
    setError("");
    const q = questions[index];
    if (!q) return;
    const { error: e } = await db.rpc("answer_review", {
      _attempt: attempt,
      _question_id: q.id,
      _answer: value,
    });
    if (e) setError(message(e));
    const next = index + 1;
    setAnswer("");
    if (next >= questions.length) return finish();
    setIndex(next);
    if (perQuestion) {
      setQuestionDeadline(new Date(Date.now() + perQuestion * 1000).toISOString());
      setServerNow(new Date().toISOString());
    }
  }

  // Al agotarse el tiempo total se cierra el intento. Al agotarse el de la pregunta, se pasa a la siguiente.
  useEffect(() => {
    if (stage === "eval" && evalLeft === 0) void finish();
  }, [stage, evalLeft]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (stage === "eval" && perQuestion && questionLeft === 0) void send(answer);
  }, [stage, questionLeft]); // eslint-disable-line react-hooks/exhaustive-deps

  if (info.isLoading || info.error || !info.data) return null;
  const r = info.data;
  const q = questions[index];

  return (
    <section
      aria-label="Repaso antes de la clase"
      className="mt-6 rounded-2xl border border-teal/40 bg-teal/5 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-foreground">Repaso de la clase anterior</h2>
        <span className="label-mono rounded-full border px-3 py-1 text-xs uppercase">
          {modeText[r.mode] ?? r.mode}
        </span>
      </div>

      {stage === "idle" && (
        <>
          {r.finished && (
            <p className="mt-2 text-sm font-semibold text-teal">
              Ya hiciste este repaso{r.best_score != null ? ` · mejor nota ${r.best_score}` : ""}.
            </p>
          )}
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {r.question_count} preguntas. Tienes hasta {Math.round(r.prep_seconds / 60)} minutos
            para prepararte y luego unos {Math.round(r.eval_seconds / 60)} minutos para responder
            {r.per_question_seconds
              ? `, con un máximo de ${r.per_question_seconds} segundos por pregunta`
              : ""}
            . El tiempo lo controla el servidor. Intentos usados: {r.attempts_used} de{" "}
            {r.attempts_allowed}.
          </p>
          <p className="mt-2 text-sm leading-6 text-foreground">{r.integrity_note}</p>
          {(r.open_attempt || r.attempts_used < r.attempts_allowed) && (
            <Button className="mt-4 min-h-11" onClick={start}>
              {r.open_attempt
                ? "Retomar repaso"
                : r.finished
                  ? "Hacer otro intento"
                  : "Empezar repaso"}
            </Button>
          )}
        </>
      )}

      {stage === "prep" && (
        <div className="mt-3">
          <p
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            role="timer"
            aria-live="off"
          >
            <Timer className="h-4 w-4" /> Preparación: {clock(prepLeft)}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Repasa mentalmente lo que viste en la clase anterior. Cuando estés listo, empieza la
            evaluación rápida.
          </p>
          <Button className="mt-4 min-h-11" onClick={begin}>
            Empezar evaluación rápida
          </Button>
        </div>
      )}

      {stage === "eval" && q && (
        <div className="mt-3">
          <div
            className="flex flex-wrap gap-4 text-sm font-semibold text-foreground"
            role="timer"
            aria-live="off"
          >
            <span className="inline-flex items-center gap-2">
              <Timer className="h-4 w-4" /> Tiempo total: {clock(evalLeft)}
            </span>
            {perQuestion && <span>Esta pregunta: {clock(questionLeft)}</span>}
            <span>
              Pregunta {index + 1} de {questions.length}
            </span>
          </div>
          <p className="mt-4 font-semibold text-foreground">{q.prompt}</p>
          {q.options && q.options.length > 0 ? (
            <div className="mt-3 grid gap-2">
              {q.options.map((opt, i) => (
                <Button
                  key={opt}
                  variant="outline"
                  className="min-h-11 justify-start whitespace-normal text-left"
                  onClick={() => send(String(i))}
                >
                  {opt}
                </Button>
              ))}
            </div>
          ) : (
            <>
              <Textarea
                aria-label="Tu respuesta"
                className="mt-3"
                rows={4}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
              <Button className="mt-3 min-h-11" onClick={() => send(answer)}>
                Responder
              </Button>
            </>
          )}
        </div>
      )}

      {stage === "done" && results && (
        <div className="mt-3">
          <p className="font-semibold text-foreground">
            {results.score != null
              ? `Nota del repaso: ${results.score} de 5.0.`
              : "Repaso registrado."}
            {results.pending ? " Las respuestas abiertas las revisa el docente." : ""}
          </p>
          <ol className="mt-3 space-y-3 text-sm">
            {results.items.map((it) => (
              <li key={it.id} className="rounded-xl border bg-card p-3">
                <p className="font-semibold text-foreground">{it.prompt}</p>
                {it.options ? (
                  <p className="mt-1 text-muted-foreground">
                    Tu respuesta:{" "}
                    {it.given != null ? (it.options[Number(it.given)] ?? "—") : "Sin responder"}
                    {it.late ? " (fuera de tiempo)" : ""} · Correcta:{" "}
                    {it.answer != null ? it.options[Number(it.answer)] : "—"}
                  </p>
                ) : (
                  <p className="mt-1 text-muted-foreground">
                    Tu respuesta: {it.given || "Sin responder"} · Esperada: {it.expected ?? "—"}
                  </p>
                )}
              </li>
            ))}
          </ol>
          <Button variant="outline" className="mt-4 min-h-11" onClick={() => setStage("idle")}>
            Continuar con la clase
          </Button>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </section>
  );
}
