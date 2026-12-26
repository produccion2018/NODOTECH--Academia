import { useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown } from "lucide-react";
import { ActivitySubmission } from "@/components/academic/ActivitySubmission";
import { ClassMaterials } from "@/components/academic/ClassMaterials";
import { EvaluationForm } from "@/components/academic/EvaluationForm";
import { InlineText, TheoryText } from "@/components/academic/RichText";
import { SlideDeck } from "@/components/academic/SlideDeck";
import { ClassVideoPlayer } from "@/components/academic/ClassVideoPlayer";
import { pickVideo, useClassVideos } from "@/lib/teachers";
import type {
  Activity,
  CurriculumModule,
  FinalProject,
  Milestone,
  Presentation,
  ProgramCurriculum,
} from "@/data/curriculum-types";
import { db, usesNeon } from "@/integrations/db/client";
import { useCurrentUser } from "@/hooks/use-current-user";

export type Deadline = {
  practice_key: string;
  kind: string;
  due_at: string | null;
  accepts_late: boolean;
};

/** Fechas límite de las entregas, calculadas por la base para la inscripción del estudiante. */
export function useMyDeadlines(itemSlug: string) {
  const { user } = useCurrentUser();
  return useQuery({
    queryKey: ["my-deadlines", user?.id, itemSlug],
    enabled: usesNeon && Boolean(user),
    queryFn: async () => {
      const { data, error } = await db.rpc("my_practice_deadlines", { _item_slug: itemSlug });
      if (error) throw error;
      return (data ?? []) as Deadline[];
    },
  });
}

/** Bloque que se abre y se cierra. El contenido se arma recién al abrirlo. */
export function Expandable({
  title,
  subtitle,
  children,
  id,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  id: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-border" data-expandable={id}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`bloque-${id}`}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm hover:bg-muted"
      >
        <span>
          <span className="font-semibold text-foreground">{title}</span>
          {subtitle && <span className="block text-xs text-muted-foreground">{subtitle}</span>}
        </span>
        <ChevronDown
          className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
      {open && (
        <div id={`bloque-${id}`} className="space-y-4 border-t border-border p-4">
          {children}
        </div>
      )}
    </div>
  );
}

function List({ title, items }: { title: string; items?: string[] | undefined }) {
  if (!items?.length) return null;
  return (
    <div className="text-sm">
      <p className="font-semibold text-foreground">{title}</p>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>
            <InlineText text={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function PresentationBlock({
  id,
  title,
  presentation,
  itemSlug,
  itemType,
  classId,
}: {
  id: string;
  title: string;
  presentation: Presentation;
  itemSlug: string;
  itemType: string;
  /** Id con que se guarda su video y su material: «bienvenida», «introduccion» o el id del módulo. */
  classId: string;
}) {
  const videos = useClassVideos(itemType, itemSlug);
  const video = pickVideo(videos.data?.[classId], presentation.video);
  return (
    <Expandable id={id} title={title} subtitle={`${presentation.slides.length} diapositivas`}>
      {video?.status === "publicado" && (
        <div className="mb-4">
          <ClassVideoPlayer video={video} itemSlug={itemSlug} />
        </div>
      )}
      <SlideDeck presentation={presentation} />
    </Expandable>
  );
}

export function ActivityText({ activity }: { activity: Activity }) {
  return (
    <div className="space-y-3">
      {activity.objective && (
        <p className="text-sm text-foreground">
          <strong>Objetivo:</strong> <InlineText text={activity.objective} />
        </p>
      )}
      <TheoryText text={activity.instructions} />
      <List title="Qué necesitas" items={activity.resources} />
      {activity.deliverable && (
        <p className="text-sm text-foreground">
          <strong>Qué entregas:</strong> <InlineText text={activity.deliverable} />
        </p>
      )}
      <List title="Cómo se evalúa" items={activity.criteria} />
      {activity.feedback && (
        <p className="rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
          <InlineText text={activity.feedback} />
        </p>
      )}
    </div>
  );
}

const dueOf = (deadlines: Deadline[] | undefined, key: string) =>
  deadlines?.find((d) => d.practice_key === key);

/** Bienvenida e introducción de la carrera o el curso, con sus PDF. */
export function ProgramIntro({
  curriculum,
  itemType,
  itemSlug,
}: {
  curriculum: ProgramCurriculum | undefined;
  itemType: string;
  itemSlug: string;
}) {
  if (!curriculum?.welcome && !curriculum?.intro) return null;
  return (
    <section aria-labelledby="inicio-programa" className="mt-8 space-y-3" data-program-intro>
      <h2 id="inicio-programa" className="text-lg font-bold text-foreground">
        Para empezar
      </h2>
      {curriculum.welcome && (
        <PresentationBlock
          itemSlug={itemSlug}
          itemType={itemType}
          classId="bienvenida"
          id="bienvenida"
          title={curriculum.welcome.title || "Bienvenida"}
          presentation={curriculum.welcome}
        />
      )}
      {curriculum.intro && (
        <PresentationBlock
          itemSlug={itemSlug}
          itemType={itemType}
          classId="introduccion"
          id="introduccion"
          title={curriculum.intro.title || "Introducción"}
          presentation={curriculum.intro}
        />
      )}
      <ClassMaterials itemType={itemType} itemSlug={itemSlug} classId="bienvenida" />
      <ClassMaterials itemType={itemType} itemSlug={itemSlug} classId="introduccion" />
      <ClassMaterials itemType={itemType} itemSlug={itemSlug} classId="temario" />
    </section>
  );
}

/** Presentación, guía de actividades y parcial de un módulo. */
export function ModuleExtras({
  module,
  itemType,
  itemSlug,
  deadlines,
  position,
}: {
  module: CurriculumModule;
  itemType: string;
  itemSlug: string;
  deadlines: Deadline[] | undefined;
  position: "start" | "end";
}) {
  if (position === "start") {
    if (!module.presentation) return null;
    return (
      <div className="space-y-3 border-b border-border px-5 py-4" data-module-start={module.id}>
        <PresentationBlock
          itemSlug={itemSlug}
          itemType={itemType}
          classId={module.id}
          id={`modulo-${module.id}`}
          title="Presentación del módulo"
          presentation={module.presentation}
        />
        <ClassMaterials itemType={itemType} itemSlug={itemSlug} classId={module.id} />
      </div>
    );
  }
  if (!module.guide && !module.exam) return null;
  const guideKey = `guia:${module.id}`;
  const guideDue = dueOf(deadlines, guideKey);
  return (
    <div className="space-y-3 border-t border-border px-5 py-4" data-module-end={module.id}>
      {module.guide && (
        <Expandable
          id={guideKey}
          title={`Guía de actividades: ${module.guide.title}`}
          subtitle="Práctica por tu cuenta que prepara el proyecto final"
        >
          <ActivityText activity={module.guide} />
          <ActivitySubmission
            itemSlug={itemSlug}
            classId={guideKey}
            activityKey={guideKey}
            activityTitle={module.guide.title}
            heading="Entrega de la guía (opcional)"
            dueAt={guideDue?.due_at ?? null}
            acceptsLate={guideDue?.accepts_late ?? true}
          />
        </Expandable>
      )}
      {module.exam && module.exam.questions.length > 0 && (
        <Expandable
          id={`parcial-${module.id}`}
          title={`Parcial: ${module.exam.title}`}
          subtitle={`${module.exam.questions.length} preguntas · aprueba con ${module.exam.passingGrade.toFixed(1)}`}
        >
          <EvaluationForm
            evaluation={module.exam}
            persist={{ itemSlug, classId: `parcial:${module.id}` }}
          />
        </Expandable>
      )}
    </div>
  );
}

/** Preentrega del proyecto final: consigna, fecha límite, entrega y corrección. */
export function MilestoneBlock({
  milestone,
  itemType,
  itemSlug,
  deadlines,
  number,
}: {
  milestone: Milestone;
  itemType: string;
  itemSlug: string;
  deadlines: Deadline[] | undefined;
  number: number;
}) {
  const key = `preentrega:${milestone.id}`;
  const due = dueOf(deadlines, key);
  return (
    <section
      className="rounded-xl border-2 border-teal/40 bg-card p-5"
      data-milestone={milestone.id}
    >
      <p className="label-mono text-teal">Preentrega {number}</p>
      <h2 className="mt-1 text-base font-bold text-foreground">{milestone.title}</h2>
      <div className="mt-3 space-y-3 text-sm">
        <p>
          <strong>Objetivo:</strong> <InlineText text={milestone.objective} />
        </p>
        <TheoryText text={milestone.instructions} />
        <List title="Recursos" items={milestone.resources} />
        <p>
          <strong>Qué entregas:</strong> <InlineText text={milestone.deliverable} />
        </p>
        <List title="Cómo se corrige" items={milestone.criteria} />
        <ClassMaterials itemType={itemType} itemSlug={itemSlug} classId={milestone.id} />
      </div>
      <ActivitySubmission
        itemSlug={itemSlug}
        classId={key}
        activityKey={key}
        activityTitle={milestone.title}
        heading="Tu preentrega"
        dueAt={due?.due_at ?? null}
        acceptsLate={due?.accepts_late ?? true}
      />
    </section>
  );
}

/** Consigna del proyecto final. La entrega y la corrección siguen en FinalStage. */
export function FinalProjectBrief({
  project,
  itemType,
  itemSlug,
}: {
  project: FinalProject;
  itemType: string;
  itemSlug: string;
}) {
  if (!project.brief && !project.requirements?.length && !project.steps.length) return null;
  return (
    <section className="mt-10 rounded-xl border border-border bg-card p-5" data-final-brief>
      <p className="label-mono text-teal">Proyecto final</p>
      <h2 className="mt-1 text-lg font-bold text-foreground">{project.title}</h2>
      <div className="mt-3 space-y-3 text-sm">
        {project.brief && <TheoryText text={project.brief} />}
        <List title="Pasos" items={project.steps} />
        <List title="Requisitos para aprobar" items={project.requirements} />
        <List title="Qué entregas" items={project.deliverables} />
        <List title="Cómo se evalúa" items={project.criteria} />
        <ClassMaterials itemType={itemType} itemSlug={itemSlug} classId="proyecto-final" />
      </div>
    </section>
  );
}
