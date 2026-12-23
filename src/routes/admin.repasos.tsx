import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { courses, programs } from "@/data/catalog";
import { useStaff } from "@/lib/staff";
import { useClassContent } from "@/hooks/use-class-content";
import { db as supabase } from "@/integrations/db/client";
import { describeDbError, logAudit, useContentOverrides } from "@/lib/admin";
import { findOverride } from "@/lib/content-overrides";
import { getLearningPath, type PathClass } from "@/lib/learning-path";
import {
  evaluationDefaults,
  useInstitutionSettings,
  type EvaluationDefaults,
} from "@/lib/settings";

export const Route = createFileRoute("/admin/repasos")({
  head: () => ({ meta: [{ title: "Repasos | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: ReviewsAdmin,
});

const MODES = [
  { value: "sin-ia", label: "Sin IA" },
  { value: "con-ia", label: "IA permitida" },
  { value: "practica", label: "Práctica (no califica)" },
  { value: "tiempo-ampliado", label: "Tiempo ampliado (doble)" },
  { value: "entrega-codigo", label: "Entrega de código (sin límite por pregunta)" },
  { value: "justificacion", label: "Justificación (sin límite por pregunta)" },
] as const;

type RepoQuestion = {
  id: string;
  prompt: string;
  expected?: string;
  options?: string[];
  answer?: number;
};
type ReviewSet = {
  item_slug: string;
  class_id: string;
  gate_class_id: string | null;
  mode: string;
  questions: RepoQuestion[];
  question_count: number;
  prep_seconds: number;
  eval_seconds: number;
  per_question_seconds: number;
  attempts_allowed: number;
  published: boolean;
};
type Attempt = {
  id: string;
  class_id: string;
  score: number | null;
  finished_at: string | null;
  pending_review: boolean;
  started_at: string;
};

function repoReview(cls: PathClass): RepoQuestion[] {
  const review = (cls as PathClass & { review?: RepoQuestion[] }).review;
  return Array.isArray(review) ? review : [];
}
function repoMode(cls: PathClass): string | undefined {
  return (cls as PathClass & { reviewMode?: string }).reviewMode;
}

const items = [
  ...programs
    .filter((p) => p.published)
    .map((p) => ({ key: `program:${p.slug}`, label: `Carrera · ${p.title}` })),
  ...courses
    .filter((c) => c.published)
    .map((c) => ({ key: `course:${c.slug}`, label: `Curso · ${c.title}` })),
];

function ReviewsAdmin() {
  const staff = useStaff();
  // Un docente solo ve los programas de su área.
  const allowed = staff.isOwner
    ? items
    : items.filter((i) => staff.areas.some((a) => `${a.type}:${a.slug}` === i.key));
  const [chosen, setSelected] = useState("");
  const selected = allowed.some((i) => i.key === chosen) ? chosen : (allowed[0]?.key ?? "");
  const [type = "", slug = ""] = selected.split(":");
  return (
    <AdminShell title="Repasos antes de cada clase">
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
        El repaso de una clase se responde antes de la siguiente. El servidor controla el tiempo:
        preparación de hasta 5 minutos, evaluación rápida de unos 2 minutos y como máximo 1 minuto
        por respuesta. Ninguna herramienta impide por completo el uso de IA: se usan instrucciones
        de integridad, tiempo limitado, preguntas al azar y registro de cada intento.
      </p>
      <div className="mt-4 max-w-md space-y-1">
        <Label htmlFor="programa-repaso">Programa</Label>
        <select
          id="programa-repaso"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
        >
          {allowed.map((i) => (
            <option key={i.key} value={i.key}>
              {i.label}
            </option>
          ))}
        </select>
      </div>
      {slug && <ProgramReviews key={selected} type={type} slug={slug} />}
    </AdminShell>
  );
}

function ProgramReviews({ type, slug }: { type: string; slug: string }) {
  const queryClient = useQueryClient();
  const overrides = useContentOverrides();
  const content = useClassContent(slug);
  const path = content.ready
    ? getLearningPath(type, slug, findOverride(overrides.data, type, slug)?.data.curriculum)
    : undefined;
  const [mode, setMode] = useState("sin-ia");
  const [prep, setPrep] = useState(300);
  const [evalSeconds, setEvalSeconds] = useState(120);
  const [perQuestion, setPerQuestion] = useState(60);
  const [count, setCount] = useState(3);
  const [attempts, setAttempts] = useState(2);
  const [message, setMessage] = useState("");
  const settings = useInstitutionSettings();
  const defaults = {
    ...evaluationDefaults,
    ...((settings.data?.["evaluacion"] as Partial<EvaluationDefaults> | undefined) ?? {}),
  };
  const [loadedDefaults, setLoadedDefaults] = useState(false);
  if (settings.data && !loadedDefaults) {
    setLoadedDefaults(true);
    setPrep(defaults.prep_seconds);
    setEvalSeconds(defaults.eval_seconds);
    setPerQuestion(defaults.per_question_seconds);
    setCount(defaults.question_count);
    setAttempts(defaults.attempts_allowed);
  }

  const sets = useQuery({
    queryKey: ["review-sets", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("review_sets").select("*").eq("item_slug", slug);
      if (error) throw error;
      return data as ReviewSet[];
    },
  });
  const results = useQuery({
    queryKey: ["review-attempts", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("review_attempts")
        .select("id,class_id,score,finished_at,pending_review,started_at")
        .eq("item_slug", slug)
        .order("started_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return data as Attempt[];
    },
  });

  const classes = path?.classes ?? [];
  const withQuestions = classes.filter((c) => repoReview(c).length > 0);

  // Copia las preguntas del material a la base (las respuestas quedan solo en el servidor).
  async function save() {
    setMessage("");
    const rows = classes
      .map((cls, i) => ({ cls, next: classes[i + 1] }))
      .filter(({ cls }) => repoReview(cls).length > 0)
      .map(({ cls, next }) => ({
        item_slug: slug,
        class_id: cls.id,
        gate_class_id: next?.id ?? null,
        mode: repoMode(cls) && MODES.some((m) => m.value === repoMode(cls)) ? repoMode(cls)! : mode,
        questions: repoReview(cls).map((q) => ({
          id: q.id,
          prompt: q.prompt,
          ...(q.expected ? { expected: q.expected } : {}),
          ...(Array.isArray(q.options) && q.options.length > 1 && typeof q.answer === "number"
            ? { options: q.options, answer: String(q.answer) }
            : {}),
        })),
        question_count: count,
        prep_seconds: prep,
        eval_seconds: evalSeconds,
        per_question_seconds: perQuestion,
        attempts_allowed: attempts,
        published: true,
        updated_at: new Date().toISOString(),
      }));
    if (!rows.length) {
      setMessage("Este programa todavía no tiene preguntas de repaso en su material.");
      return;
    }
    const { error } = await supabase.from("review_sets").upsert(rows);
    if (error) return setMessage(`No se pudo guardar: ${describeDbError(error)}`);
    await logAudit("repasos.guardados", slug, { clases: rows.length });
    setMessage(`Repasos guardados en la base: ${rows.length} clases.`);
    await queryClient.invalidateQueries({ queryKey: ["review-sets", slug] });
  }

  async function togglePublished(set: ReviewSet) {
    const { error } = await supabase
      .from("review_sets")
      .update({ published: !set.published, updated_at: new Date().toISOString() })
      .eq("item_slug", set.item_slug)
      .eq("class_id", set.class_id);
    if (error) return setMessage(`No se pudo guardar: ${describeDbError(error)}`);
    await queryClient.invalidateQueries({ queryKey: ["review-sets", slug] });
  }

  async function changeMode(set: ReviewSet, value: string) {
    const { error } = await supabase
      .from("review_sets")
      .update({ mode: value, updated_at: new Date().toISOString() })
      .eq("item_slug", set.item_slug)
      .eq("class_id", set.class_id);
    if (error) return setMessage(`No se pudo guardar: ${describeDbError(error)}`);
    await queryClient.invalidateQueries({ queryKey: ["review-sets", slug] });
  }

  const titleOf = (id: string | null) => classes.find((c) => c.id === id)?.title ?? id ?? "—";
  const setColumns: Column<ReviewSet>[] = [
    { key: "clase", header: "Repaso de la clase", primary: true, cell: (r) => titleOf(r.class_id) },
    { key: "antes", header: "Se hace antes de", cell: (r) => titleOf(r.gate_class_id) },
    {
      key: "preguntas",
      header: "Preguntas",
      cell: (r) => `${Math.min(r.question_count, r.questions.length)} de ${r.questions.length}`,
    },
    {
      key: "modo",
      header: "Modo",
      cell: (r) => (
        <select
          aria-label={`Modo del repaso de ${titleOf(r.class_id)}`}
          value={r.mode}
          onChange={(e) => changeMode(r, e.target.value)}
          className="min-h-11 rounded-md border bg-background px-2 text-sm"
        >
          {MODES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: "tiempos",
      header: "Tiempos (s)",
      cell: (r) => `${r.prep_seconds} / ${r.eval_seconds} / ${r.per_question_seconds}`,
    },
    {
      key: "estado",
      header: "Estado",
      cell: (r) => (
        <Button variant="outline" size="sm" className="min-h-11" onClick={() => togglePublished(r)}>
          {r.published ? "Publicado · ocultar" : "Oculto · publicar"}
        </Button>
      ),
    },
  ];
  const attemptColumns: Column<Attempt>[] = [
    { key: "clase", header: "Repaso", primary: true, cell: (r) => titleOf(r.class_id) },
    {
      key: "inicio",
      header: "Inicio",
      cell: (r) => new Date(r.started_at).toLocaleString("es-CO"),
    },
    {
      key: "fin",
      header: "Fin",
      cell: (r) =>
        r.finished_at ? new Date(r.finished_at).toLocaleString("es-CO") : "Sin terminar",
    },
    { key: "nota", header: "Nota", cell: (r) => (r.score == null ? "—" : r.score) },
    {
      key: "abiertas",
      header: "Respuestas abiertas",
      cell: (r) => (r.pending_review ? "Por revisar" : "—"),
    },
  ];

  if (!content.ready)
    return (
      <p className="mt-6 text-sm text-muted-foreground">
        {content.failed ? "No se pudo cargar el material." : "Cargando material…"}
      </p>
    );

  return (
    <div className="mt-6 space-y-8">
      <section className="rounded-2xl border bg-card p-5">
        <h2 className="font-bold text-foreground">Parámetros para guardar</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {withQuestions.length} de {classes.length} clases tienen preguntas de repaso en su
          material. Si una clase define su propio modo, se respeta.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-1">
            <Label htmlFor="modo-defecto">Modo por defecto</Label>
            <select
              id="modo-defecto"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="min-h-11 w-full rounded-md border bg-background px-3 text-sm"
            >
              {MODES.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
          {(
            [
              ["prep", "Preparación (segundos, máx. 300 recomendado)", prep, setPrep],
              ["eval", "Evaluación rápida (segundos)", evalSeconds, setEvalSeconds],
              ["pq", "Máximo por respuesta (segundos)", perQuestion, setPerQuestion],
              ["count", "Preguntas por intento", count, setCount],
              ["att", "Intentos permitidos", attempts, setAttempts],
            ] as const
          ).map(([id, label, value, set]) => (
            <div key={id} className="space-y-1">
              <Label htmlFor={`rp-${id}`}>{label}</Label>
              <Input
                id={`rp-${id}`}
                type="number"
                min={1}
                value={value}
                onChange={(e) => set(Number(e.target.value))}
                className="min-h-11"
              />
            </div>
          ))}
        </div>
        <Button className="mt-4 min-h-11" onClick={save} disabled={!withQuestions.length}>
          Guardar repasos del programa en la base
        </Button>
        {message && (
          <p role="status" className="mt-3 text-sm font-semibold text-foreground">
            {message}
          </p>
        )}
      </section>
      <section>
        <h2 className="mb-3 font-bold text-foreground">Repasos guardados</h2>
        {sets.error ? (
          <p className="text-sm text-destructive">{describeDbError(sets.error)}</p>
        ) : (
          <ResponsiveTable
            caption="Repasos guardados"
            rows={sets.data ?? []}
            columns={setColumns}
            rowKey={(r) => r.class_id}
          />
        )}
      </section>
      <section>
        <h2 className="mb-3 font-bold text-foreground">Intentos registrados</h2>
        {results.error ? (
          <p className="text-sm text-destructive">{describeDbError(results.error)}</p>
        ) : (
          <ResponsiveTable
            caption="Intentos de repaso"
            rows={results.data ?? []}
            columns={attemptColumns}
            rowKey={(r) => r.id}
          />
        )}
      </section>
    </div>
  );
}
