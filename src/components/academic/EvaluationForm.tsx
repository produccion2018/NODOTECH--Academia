import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Evaluation } from "@/data/curriculum-types";

/**
 * Cuestionario de comprensión. Corrige en el momento y muestra la retroalimentación.
 * El resultado se informa al terminar; guardar intentos requiere la tabla de evaluaciones (ver informe).
 */
export function EvaluationForm({
  evaluation,
  onPassed,
}: {
  evaluation: Evaluation;
  onPassed?: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{ grade: number; passed: boolean } | null>(null);
  const [attempts, setAttempts] = useState(0);
  const gradable = evaluation.questions.filter((q) => q.kind !== "abierta");
  const maxPoints = gradable.reduce((t, q) => t + q.points, 0);
  const outOfAttempts = attempts >= evaluation.attemptsAllowed;

  function grade(event: React.FormEvent) {
    event.preventDefault();
    let points = 0;
    for (const q of gradable) {
      const a = answers[q.id];
      if (q.kind === "opcion-multiple" && a === String(q.correctIndex)) points += q.points;
      if (q.kind === "verdadero-falso" && a === String(q.correct)) points += q.points;
    }
    const value = maxPoints ? Math.round((points / maxPoints) * 50) / 10 : 0;
    const passed = value >= evaluation.passingGrade;
    setAttempts((n) => n + 1);
    setResult({ grade: value, passed });
    if (passed) onPassed?.();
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
          disabled={outOfAttempts || result?.passed === true}
        >
          Corregir
        </Button>
        <span className="text-sm text-muted-foreground">
          Intentos: {attempts} de {evaluation.attemptsAllowed} · Mínimo para aprobar:{" "}
          {evaluation.passingGrade.toFixed(1)}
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
    </form>
  );
}
