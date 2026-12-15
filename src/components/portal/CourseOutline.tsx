import { Link } from "@tanstack/react-router";
import { CheckCircle2, Circle, ClipboardCheck, PlayCircle, Radio } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Course } from "@/data/catalog";
import { liveSessions, formatDate } from "@/data/academic-demo";

export type OutlineFilter = "todas" | "vivo" | "grabadas" | "entregas";

/**
 * Temario del curso agrupado por módulos. Muestra el estado de cada clase y permite
 * filtrar por clases en vivo, grabaciones o clases con entrega, como en un campus académico.
 */
export function CourseOutline({
  course,
  completed,
  currentLessonId,
  filter = "todas",
  compact = false,
  linkLessons = true,
}: {
  course: Course;
  completed: Set<string>;
  currentLessonId?: string;
  filter?: OutlineFilter;
  compact?: boolean;
  linkLessons?: boolean;
}) {
  const sessions = liveSessions.filter((session) => session.courseSlug === course.slug);
  return (
    <ol className="space-y-4">
      {course.modules.map((module, moduleIndex) => {
        const done = module.lessons.filter((lesson) => completed.has(lesson.id)).length;
        const lessons = module.lessons.filter((lesson) => {
          const session = sessions.find((item) => item.lessonId === lesson.id);
          if (filter === "vivo") return Boolean(session && !session.recorded);
          if (filter === "grabadas") return completed.has(lesson.id) || Boolean(session?.recorded);
          return true;
        });
        if (!lessons.length) return null;
        return (
          <li key={module.id} className={cn(!compact && "overflow-hidden rounded-xl border")}>
            <div
              className={cn(
                "flex items-center justify-between gap-3",
                compact ? "pb-2" : "bg-mist/60 px-4 py-3",
              )}
            >
              <p className="text-sm font-bold text-primary">
                <span className="mr-2 text-teal">0{moduleIndex + 1}</span>
                {module.title}
              </p>
              <span className="shrink-0 text-xs text-muted-foreground">
                {done}/{module.lessons.length} clases
              </span>
            </div>
            <ul className={cn(!compact && "divide-y")}>
              {lessons.map((lesson) => {
                const isDone = completed.has(lesson.id);
                const isCurrent = lesson.id === currentLessonId;
                const session = sessions.find((item) => item.lessonId === lesson.id);
                const live = session && !session.recorded;
                const content = (
                  <>
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                    ) : isCurrent ? (
                      <PlayCircle className="h-4 w-4 shrink-0 text-teal" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-muted-foreground/50" />
                    )}
                    <span
                      className={cn(
                        "min-w-0 flex-1 truncate",
                        isCurrent ? "font-semibold text-primary" : "text-foreground",
                      )}
                    >
                      {lesson.title}
                    </span>
                    {!compact && filter === "entregas" && (
                      <ClipboardCheck
                        className="h-3.5 w-3.5 shrink-0 text-teal"
                        aria-label="Con entrega"
                      />
                    )}
                    {!compact && live && (
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-teal">
                        <Radio className="h-3.5 w-3.5" />
                        {formatDate(session.date)}
                      </span>
                    )}
                    {!compact && session?.recorded && (
                      <span className="shrink-0 text-xs text-muted-foreground">Grabación</span>
                    )}
                    <span className="w-14 shrink-0 text-right text-xs text-muted-foreground">
                      {lesson.duration}
                    </span>
                  </>
                );
                const rowClass = cn(
                  "flex items-center gap-3 text-sm",
                  compact ? "rounded-lg px-2 py-2" : "px-4 py-3",
                  isCurrent && "bg-sidebar-accent",
                );
                return (
                  <li key={lesson.id}>
                    {linkLessons ? (
                      <Link
                        to="/aula/cursos/$slug/clases/$lessonId"
                        params={{ slug: course.slug, lessonId: lesson.id }}
                        className={cn(rowClass, "transition hover:bg-mist")}
                      >
                        {content}
                      </Link>
                    ) : (
                      <div className={rowClass}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
