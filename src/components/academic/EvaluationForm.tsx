import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import type { Evaluation } from "@/data/curriculum-types";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db, describeDbError } from "@/lib/admin";

type Attempt = { grade: number; created_at: string };

/**
 * Cuestionario de comprensión. Corrige en el momento y muestra la retroalimentación.
 * Con `persist`, cada intento se guarda en la tabla evaluation_attempts y los intentos previos cuentan
 * para el límite. Sin la tabla, corrige igual y avisa que el intento no quedó guardado.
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

  async function grade(event: React.FormEvent) {
    event.preventDefault();
    let points = 0;
    for (const q of gradable) {
      const a = answers[q.id];
      if (q.kind === "opcion-multiple" && a === String(q.correctIndex)) points += q.points;
      if (q.kind === "verdadero-falso" && a === String(q.correct)) points += q.points;
    }
    const value = maxPoints ? Math.round((points / maxPoints) * 50) / 10 : 0;
    const passed = value >= evaluation.passingGrade;
    setAttempts(used + 1);
    setResult({ grade: value, passed });
    if (passed) onPassed?.();
    if (persist && user) {
      const { error } = await db.from("evaluation_attempts").insert({
        user_id: user.id,
        item_slug: persist.itemSlug,
        class_id: persist.classId,
        grade: value,
        answers,
      });
      setSaveNote(
        error
          ? `El intento no quedó guardado: ${describeDbError(error)}`
          : "Intento guardado en tu historial.",
      );
      if (!error) await queryClient.invalidateQueries({ queryKey: historyKey });
    }
  }

  return (
    <form onSubmit={grade} className="space-y-6">
      {evaluation.questions.map((q, i) => (
        <fieldset key={q.id} className="rounded-xl border border-border bg-card p-5">
          <legend className="px-1 text-sm font-bold text-foreground">
            {i + 1}. {q.prompt}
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
                  {label}
                </label>
              ))}
            </div>
          )}
          {result && q.kind !== "abierta" && "feedback" in q && q.feedback && (
            <p className="mt-3 text-sm text-muted-foreground">{q.feedback}</p>
          )}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-4">
        <Button
          type="submit"
          className="min-h-11"
          disabled={outOfAttempts || result?.passed === true || alreadyPassed}
        >
          Corregir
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
