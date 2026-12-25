import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { InlineText } from "@/components/academic/RichText";
import { Button } from "@/components/ui/button";
import type { Evaluation } from "@/data/curriculum-types";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db, describeDbError, errorMessage } from "@/lib/admin";

type Attempt = { grade: number; created_at: string };

/**
 * Cuestionario de comprensión.
 * Con `persist`, las respuestas van a la función submit_evaluation_attempt: la base calcula la nota,
 * controla el límite de intentos y guarda el intento. El estudiante no puede enviar la nota.
 * Sin `persist` (recorrido de muestra) o si la base no responde, corrige en pantalla y avisa que no se guardó.
 */
export function EvaluationForm({
  evaluation,
  onPassed,
  persist,
}: {
  evaluation: Evaluation;
  onPassed?: () => void;
  persist?: { itemSlug: string; classId: string };
}) {
  const { user } = useCurrentUser();
  const queryClient = useQueryClient();
  const historyKey = ["evaluation-attempts", user?.id, persist?.itemSlug, persist?.classId];
  const history = useQuery({
    queryKey: historyKey,
    enabled: Boolean(persist && user),
    retry: false,
    queryFn: async () => {
      const { data, error } = await db
        .from("evaluation_attempts")
        .select("grade,created_at")
        .eq("user_id", user!.id)
        .eq("item_slug", persist!.itemSlug)
        .eq("class_id", persist!.classId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Attempt[];
    },
  });
  const [saveNote, setSaveNote] = useState("");
  const [sending, setSending] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ grade: number; passed: boolean } | null>(null);
  const [attempts, setAttempts] = useState(0);
  const gradable = evaluation.questions.filter((q) => q.kind !== "abierta");
  const maxPoints = gradable.reduce((t, q) => t + q.points, 0);
  const previous = history.data ?? [];
  const used = Math.max(attempts, previous.length);
  const best = previous.reduce<number | null>(
    (b, a) => (b === null || Number(a.grade) > b ? Number(a.grade) : b),
    null,
  );
  const alreadyPassed = best !== null && best >= evaluation.passingGrade;
  const outOfAttempts = used >= evaluation.attemptsAllowed;

  function localGrade() {
    let points = 0;
    for (const q of gradable) {
      const a = answers[q.id];
      if (q.kind === "opcion-multiple" && a === String(q.correctIndex)) points += q.points;
      if (q.kind === "verdadero-falso" && a === String(q.correct)) points += q.points;
    }
    return maxPoints ? Math.round((points / maxPoints) * 50) / 10 : 0;
  }

  async function grade(event: React.FormEvent) {
    event.preventDefault();
    setSaveNote("");
    if (persist && user) {
      setSending(true);
      const { data, error } = await db.rpc("submit_evaluation_attempt", {
        _item_slug: persist.itemSlug,
        _class_id: persist.classId,
        _answers: answers,
      });
      setSending(false);
      const row = Array.isArray(data)
        ? (data[0] as { grade: number; passed: boolean; attempts_used: number } | undefined)
        : undefined;
      if (!error && row) {
        const value = Number(row.grade);
        setAttempts(row.attempts_used);
        setResult({ grade: value, passed: row.passed });
        setSaveNote("Nota calculada y guardada por NODOTECH.");
        if (row.passed) onPassed?.();
        await queryClient.invalidateQueries({ queryKey: historyKey });
        return;
      }
      const message = errorMessage(error);
      // La base rechazó el intento por una regla (límite, inscripción): se informa y no se corrige en pantalla.
      if (/intentos permitidos|inscripción aprobada/i.test(message)) {
        setSaveNote(message);
        return;
      }
      setSaveNote(
        `La nota no quedó guardada: ${/habilitada/i.test(message) ? "esta evaluación todavía no está habilitada en la base." : describeDbError(error)} Te mostramos la corrección en pantalla.`,
      );
    }
    const value = localGrade();
    const passed = value >= evaluation.passingGrade;
    setAttempts(used + 1);
    setResult({ grade: value, passed });
    if (passed) onPassed?.();
  }

  return (
    <form onSubmit={grade} className="space-y-6">
      {evaluation.questions.map((q, i) => (
        <fieldset key={q.id} className="min-w-0 rounded-xl border border-border bg-card p-5">
          <legend className="px-1 text-sm font-bold text-foreground">
            {i + 1}. <InlineText text={q.prompt} />
          </legend>
          {q.kind === "abierta" ? (
            <textarea
              className="mt-3 w-full rounded-md border border-input bg-background p-3 text-sm"
              rows={3}
              onChange={(e) => setAnswers((s) => ({ ...s, [q.id]: e.target.value }))}
            />
          ) : (
            <div className="mt-3 space-y-2">
              {(q.kind === "opcion-multiple"
                ? q.options.map((o, idx) => [String(idx), o] as const)
                : ([
                    ["true", "Verdadero"],
                    ["false", "Falso"],
                  ] as const)
              ).map(([value, label]) => (
                <label
                  key={value}
                  className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-border px-3 text-sm hover:bg-muted"
                >
                  <input
                    type="radio"
                    name={q.id}
                    value={value}
                    required
                    checked={answers[q.id] === value}
                    onChange={() => setAnswers((s) => ({ ...s, [q.id]: value }))}
                  />
                  <span className="min-w-0 py-2">
                    <InlineText text={label} />
                  </span>
                </label>
              ))}
            </div>
          )}
          {result && q.kind !== "abierta" && "feedback" in q && q.feedback && (
            <p className="mt-3 text-sm text-muted-foreground">
              <InlineText text={q.feedback} />
            </p>
          )}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          className="min-h-11"
          disabled={sending || outOfAttempts || result?.passed === true || alreadyPassed}
        >
          {sending ? "Corrigiendo…" : "Corregir"}
        </Button>
        <span className="text-sm text-muted-foreground">
          Intentos: {used} de {evaluation.attemptsAllowed} · Mínimo para aprobar:{" "}
          {evaluation.passingGrade.toFixed(1)}
          {best !== null && ` · Mejor nota guardada: ${best.toFixed(1)}`}
        </span>
      </div>
      {result && (
        <p
          role="status"
          className={result.passed ? "font-semibold text-teal" : "font-semibold text-destructive"}
        >
          Nota: {result.grade.toFixed(1)} de 5,0.{" "}
          {result.passed
            ? "Aprobaste la comprobación."
            : "Revisa la retroalimentación y vuelve a intentarlo."}
        </p>
      )}
      {alreadyPassed && !result && (
        <p className="font-semibold text-teal">Ya aprobaste esta evaluación.</p>
      )}
      {saveNote && <p className="text-sm text-muted-foreground">{saveNote}</p>}
    </form>
  );
}
