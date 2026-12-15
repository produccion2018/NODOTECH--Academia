import type { ReactNode } from "react";
import {
  classReleases,
  findLesson,
  formatDate,
  getCourseTeacher,
  isReleased,
} from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

/** Fila de calendario para una clase grabada: ya publicada o con fecha de publicación. */
export function ReleaseRow({ releaseId, action }: { releaseId: string; action?: ReactNode }) {
  const release = classReleases.find((item) => item.id === releaseId);
  if (!release) return null;
  const lesson = findLesson(release.courseSlug, release.lessonId);
  const course = getCourse(release.courseSlug);
  const [weekday = "", day = "", month = ""] = formatDate(release.date, true).split(" ");
  return (
    <li className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
      <div className="flex w-full items-center gap-4 sm:w-auto">
        <div className="w-14 shrink-0 rounded-xl bg-mist py-2 text-center">
          <p className="text-[0.65rem] font-bold uppercase text-teal">{weekday}</p>
          <p className="font-heading text-xl font-extrabold leading-tight text-primary">{day}</p>
          <p className="text-[0.65rem] uppercase text-muted-foreground">{month}</p>
        </div>
        <div className="min-w-0 flex-1 sm:w-96">
          <p className="truncate font-semibold text-primary">{lesson?.lesson.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {course?.title} · Módulo {(lesson?.moduleIndex ?? 0) + 1} · {lesson?.lesson.duration}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {isReleased(release) ? "Publicada" : "Se habilita"} a las 09:00, 14:00 o 19:00 según el
            turno · Avatar: {getCourseTeacher(release.courseSlug)?.name}
          </p>
        </div>
      </div>
      <div className="flex gap-2 sm:ml-auto">{action}</div>
    </li>
  );
}
