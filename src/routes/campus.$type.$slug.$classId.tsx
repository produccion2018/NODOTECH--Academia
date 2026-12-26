import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { CampusShell } from "@/components/academic/CampusShell";
import { ActivitySubmission } from "@/components/academic/ActivitySubmission";
import { ClassMaterials } from "@/components/academic/ClassMaterials";
import { ClassView } from "@/components/academic/ClassView";
import { pickVideo, useClassVideos } from "@/lib/teachers";
import type { ClassVideo } from "@/data/curriculum-types";

/** La clase con el video que corresponde (el de «Material y videos» antes que el del temario). */
function withVideo<T extends { video?: ClassVideo }>(cls: T, video: ClassVideo | undefined): T {
  if (!video) return cls;
  return { ...cls, video };
}
import { ReviewGate } from "@/components/academic/ReviewGate";
import { EmptyState } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { useClassContent } from "@/hooks/use-class-content";
import { useContentOverrides } from "@/lib/admin";
import { useCampus, useMarkComplete } from "@/lib/campus";
import { findOverride } from "@/lib/content-overrides";
import { getLearningPath, isApproved } from "@/lib/learning-path";

export const Route = createFileRoute("/campus/$type/$slug/$classId")({
  head: () => ({ meta: [{ title: "Clase | NODOTECH" }, { name: "robots", content: "noindex" }] }),
  component: ClassPage,
});

function ClassPage() {
  const { type, slug, classId } = Route.useParams();
  const classVideos = useClassVideos(type, slug);
  const { user, loading, error, enrollments, progress } = useCampus();
  const overrides = useContentOverrides();
  const content = useClassContent(slug);
  const markComplete = useMarkComplete();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const path = getLearningPath(type, slug, findOverride(overrides.data, type, slug)?.data.curriculum);
  const enrollment = enrollments.find((e) => e.item_type === type && e.item_slug === slug);
  const allowed = Boolean(enrollment && isApproved(enrollment.status));
  const index = path?.classes.findIndex((c) => c.id === classId) ?? -1;
  const cls = index >= 0 ? path?.classes[index] : undefined;
  const next = path && index >= 0 ? path.classes[index + 1] : undefined;
  const completed = progress.some((p) => p.course_slug === slug && p.lesson_id === classId);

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
    <CampusShell loading={loading || (!content.ready && !content.failed)} signedIn={Boolean(user)} error={error}>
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

          <ReviewGate key={`repaso-${cls.id}`} itemSlug={slug} classId={cls.id} />

          <ClassView
            key={cls.id}
            cls={withVideo(cls, pickVideo(classVideos.data?.[cls.id], cls.video))}
            persist={{ itemSlug: slug, classId: cls.id }}
          />

          <div className="mt-8">
            <ClassMaterials key={`material-${cls.id}`} itemType={type} itemSlug={slug} classId={cls.id} />
          </div>

          {cls.activity && (
            <ActivitySubmission key={`entrega-${cls.id}`} itemSlug={slug} classId={cls.id} activityTitle={cls.activity.title} />
          )}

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
