import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { CampusShell } from "@/components/academic/CampusShell";
import { EvaluationForm } from "@/components/academic/EvaluationForm";
import { SlideDeck } from "@/components/academic/SlideDeck";
import { EmptyState } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { useContentOverrides } from "@/lib/admin";
import { embedUrl, useCampus, useMarkComplete } from "@/lib/campus";
import { findOverride } from "@/lib/content-overrides";
import { getLearningPath, isApproved } from "@/lib/learning-path";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/campus/$type/$slug/$classId")({
  head: () => ({ meta: [{ title: "Clase | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: ClassPage,
});

const stages = [
  { id: "preparacion", label: "1. Material previo" },
  { id: "clase", label: "2. Clase" },
  { id: "practica", label: "3. Práctica y evaluación" },
] as const;

function Pending({ text }: { text: string }) {
  return <p className="rounded-xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">{text}</p>;
}

function ClassPage() {
  const { type, slug, classId } = Route.useParams();
  const { user, loading, error, enrollments, progress } = useCampus();
  const overrides = useContentOverrides();
  const markComplete = useMarkComplete();
  const [stage, setStage] = useState<(typeof stages)[number]["id"]>("preparacion");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const path = getLearningPath(type, slug, findOverride(overrides.data, type, slug)?.data.curriculum);
  const enrollment = enrollments.find((e) => e.item_type === type && e.item_slug === slug);
  const allowed = Boolean(enrollment && isApproved(enrollment.status));
  const index = path?.classes.findIndex((c) => c.id === classId) ?? -1;
  const cls = index >= 0 ? path?.classes[index] : undefined;
  const next = path && index >= 0 ? path.classes[index + 1] : undefined;
  const completed = progress.some((p) => p.course_slug === slug && p.lesson_id === classId);
  const video = cls?.video?.status === "publicado" ? cls.video : undefined;
  const videoSrc = video ? embedUrl(video.url) : null;

  async function complete() {
    setSaving(true);
    setSaveError("");
    try {
      await markComplete(slug, classId);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "No se pudo guardar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <CampusShell loading={loading} signedIn={Boolean(user)} error={error}>
      <Link to="/campus/$type/$slug" params={{ type, slug }} className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-teal">
        <ArrowLeft className="h-4 w-4" /> {path?.title ?? "Volver"}
      </Link>
      {!path || !allowed || !cls ? (
        <EmptyState icon={Lock} title="No tienes acceso a esta clase" text="Solo puedes ver las clases de los programas en los que tu inscripción fue aprobada." />
      ) : (
        <>
          <p className="label-mono mt-4 uppercase text-teal">
            {cls.moduleTitle} · Clase {cls.position} de {path.classes.length}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">{cls.title}</h1>

          <div role="tablist" aria-label="Momentos de la clase" className="mt-6 flex gap-1 overflow-x-auto border-b border-border">
            {stages.map((s) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={stage === s.id}
                onClick={() => setStage(s.id)}
                className={cn(
                  "min-h-11 shrink-0 border-b-2 px-4 text-sm font-semibold",
                  stage === s.id ? "border-teal text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="mt-6" role="tabpanel">
            {stage === "preparacion" &&
              (cls.presentation ? (
                <>
                  <ul className="mb-5 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {cls.presentation.objectives.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                  <SlideDeck presentation={cls.presentation} />
                </>
              ) : (
                <Pending text="El material previo de esta clase está en preparación." />
              ))}
            {stage === "clase" && (cls.description || cls.theory || cls.example || cls.resources?.length) && (
              <div className="mb-6 max-w-3xl space-y-4 text-sm leading-7 text-muted-foreground">
                {cls.description && <p>{cls.description}</p>}
                {cls.theory && <p className="whitespace-pre-line">{cls.theory}</p>}
                {cls.example && (
                  <pre className="dark overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-xs text-foreground">
                    <code>{cls.example}</code>
                  </pre>
                )}
                {cls.resources && cls.resources.length > 0 && (
                  <ul className="space-y-1">
                    {cls.resources.map((r) => (
                      <li key={r.url}>
                        <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal underline-offset-4 hover:underline">
                          {r.title || r.url}
                        </a>{" "}
                        <span className="label-mono uppercase">{r.kind}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {stage === "clase" &&
              (videoSrc ? (
                <div className="aspect-video overflow-hidden rounded-xl border border-border bg-black">
                  <iframe src={videoSrc} title={video?.title} className="h-full w-full" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
                </div>
              ) : (
                <Pending text="El video de esta clase todavía no está publicado. Los propietarios lo cargan desde el panel con un enlace de YouTube o Vimeo." />
              ))}
            {stage === "practica" && (
              <div className="space-y-8">
                {cls.activity ? (
                  <section>
                    <h2 className="text-lg font-bold text-foreground">Actividad: {cls.activity.title}</h2>
                    <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">{cls.activity.instructions}</p>
                  </section>
                ) : (
                  <Pending text="La actividad práctica de esta clase está en preparación." />
                )}
                {cls.evaluation ? (
                  <section>
                    <h2 className="mb-4 text-lg font-bold text-foreground">{cls.evaluation.title}</h2>
                    <EvaluationForm evaluation={cls.evaluation} persist={{ itemSlug: slug, classId: cls.id }} />
                  </section>
                ) : (
                  <Pending text="La evaluación de esta clase está en preparación." />
                )}
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-border pt-6">
            {completed ? (
              <p className="inline-flex items-center gap-2 font-semibold text-teal">
                <CheckCircle2 className="h-5 w-5" /> Clase completada
              </p>
            ) : (
              <Button className="min-h-11" onClick={complete} disabled={saving}>
                {saving ? "Guardando…" : "Marcar clase como completada"}
              </Button>
            )}
            {next && (
              <Button asChild variant="outline" className="min-h-11">
                <Link to="/campus/$type/$slug/$classId" params={{ type, slug, classId: next.id }}>
                  Siguiente clase <ArrowRight />
                </Link>
              </Button>
            )}
            {saveError && (
              <p role="alert" className="text-sm text-destructive">
                {saveError}
              </p>
            )}
          </div>
        </>
      )}
    </CampusShell>
  );
}
