import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { courses } from "@/data/catalog";
import { cn } from "@/lib/utils";

const topics = [
  ...new Set(
    courses.map((course) =>
      course.title.replace(/( desde cero| básico para el trabajo|: fundamentos)$/, ""),
    ),
  ),
];

/** Franja en movimiento con los temas de los cursos publicados. Se puede pausar y queda fija con «reducir movimiento». */
export function TopicMarquee() {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  return (
    <section
      className="dark flex items-center border-b border-border bg-background"
      aria-label="Temas que puedes aprender"
    >
      <div className="flex min-w-0 flex-1 overflow-hidden py-5">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 || undefined}
            className={cn(
              "flex shrink-0 animate-marquee items-center",
              paused && "[animation-play-state:paused]",
              copy === 1
                ? "motion-reduce:hidden"
                : "motion-reduce:shrink motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-2",
            )}
          >
            {topics.map((topic) => (
              <li
                key={topic}
                className="flex items-center whitespace-nowrap font-heading text-base font-bold text-muted-foreground sm:text-lg"
              >
                <span className="px-5 sm:px-7">{topic}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Reanudar el movimiento" : "Pausar el movimiento"}
        className="mx-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground motion-reduce:hidden"
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </button>
    </section>
  );
}
