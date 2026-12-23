import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  PlayCircle,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CourseOutline } from "@/components/portal/CourseOutline";
import { SlideViewer } from "@/components/portal/SlideViewer";
import { TimedQuiz } from "@/components/portal/TimedQuiz";
import { SubscribeReminder } from "@/components/portal/YouTubeSubscribe";
import { aiPolicy, isAiAllowed, quizForLesson } from "@/data/quizzes";
import { Panel, StatusBadge } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getStudentContext } from "@/components/portal/student-context";
import {
  completedLessonIds,
  flattenLessons,
  formatDate,
  formatGrade,
  getCourseTeacher,
  isReleased,
  attendanceFor,
  lessonVideoUrl,
  shifts,
  studentShift,
  windowClose,
  releaseFor,
  slidesForLesson,
} from "@/data/academic-demo";

export const Route = createFileRoute("/aula/cursos/$slug/clases/$lessonId")({
  loader: ({ params }) => {
    const item = getStudentContext().courses.find((entry) => entry.course.slug === params.slug);
    const exists =
      item && flattenLessons(item.course).some(({ lesson }) => lesson.id === params.lessonId);
    if (!exists) throw notFound();
    return { slug: params.slug, lessonId: params.lessonId };
  },
  head: () => ({ meta: [{ title: "Clase | NODOTECH" }] }),
  component: LessonPage,
});

function LessonPage() {
  const { slug, lessonId } = Route.useLoaderData();
  return <LessonView key={`${slug}/${lessonId}`} slug={slug} lessonId={lessonId} />;
}

function LessonView({ slug, lessonId }: { slug: string; lessonId: string }) {
  const { courses, submissions, student } = getStudentContext();
  const item = courses.find((entry) => entry.course.slug === slug);
  const baseCompleted = item ? completedLessonIds(item.enrollment) : new Set<string>();
  const [extraDone, setExtraDone] = useState<string[]>([]);
  const [draft, setDraft] = useState({ link: "", comment: "" });
  const [ready, setReady] = useState(false);
  if (!item) return null;
  const { course } = item;
  const flat = flattenLessons(course);
  const index = flat.findIndex(({ lesson }) => lesson.id === lessonId);
  const current = flat[index];
  if (!current) return null;
  const { lesson, module, moduleIndex } = current;
  const previous = flat[index - 1]?.lesson;
  const next = flat[index + 1]?.lesson;
  const completed = new Set([...baseCompleted, ...extraDone]);
  const isDone = completed.has(lesson.id);
  const release = releaseFor(slug, lessonId);
  const pendingRelease = release && !isReleased(release) ? release : undefined;
  const teacher = getCourseTeacher(slug);
  const slides = slidesForLesson(course, lesson, moduleIndex);
  const shift = studentShift(student?.id ?? "");
  const attendance = attendanceFor(student?.id ?? "", slug).find(
    (entry) => entry.lessonId === lessonId,
  );
  const quiz = quizForLesson(slug, lessonId);
  const aiAllowed = isAiAllowed(
    slug,
    lessonId,
    flat.map((entry) => entry.lesson.id),
  );
  const submission = submissions.find((entry) => entry.assessmentId === `${slug}--act-${lessonId}`);

  function toggleDone() {
    setExtraDone((list) =>
      list.includes(lesson.id) ? list.filter((id) => id !== lesson.id) : [...list, lesson.id],
    );
    if (!isDone) notifyPreview("Clase marcada como completada");
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setReady(true);
    notifyPreview("Entrega preparada");
  }

  return (
    <>
      <Link
        to="/aula/cursos/$slug"
        params={{ slug }}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-teal"
      >
        <ArrowLeft className="h-4 w-4" />
        {course.title}
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_19rem]">
        <div className="min-w-0">
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-primary text-primary-foreground">
            <div className="hero-grid absolute inset-0 opacity-50" aria-hidden="true" />
            <div className="relative flex flex-col items-center px-6 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-foreground/10 font-heading text-xl font-extrabold text-gold">
                {teacher?.initials ?? "NT"}
              </span>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.17em] text-primary-foreground/60">
                Clase grabada con el avatar de {teacher?.name ?? "NODOTECH"}
              </p>
              {pendingRelease ? (
                <>
                  <p className="mt-3 font-heading text-lg font-bold">
                    Se habilita el {formatDate(pendingRelease.date, true)} a las {shifts[shift]}
                  </p>
                  <p className="mt-1 text-sm text-primary-foreground/70">
                    Mientras tanto puedes repasar las diapositivas.
                  </p>
                </>
              ) : (
                <>
                  <Button
                    asChild
                    size="lg"
                    className="mt-5 bg-teal text-accent-foreground hover:bg-teal/90"
                  >
                    <a href={lessonVideoUrl(slug, lesson.id)} target="_blank" rel="noreferrer">
                      <PlayCircle className="h-5 w-5" />
                      Ver la clase en YouTube
                    </a>
                  </Button>
                  <p className="mt-3 text-xs text-primary-foreground/60">
                    Se abre en nuestro canal · {lesson.duration}. Al terminar, vuelve y marca la
                    clase como completada.
                  </p>
                </>
              )}
            </div>
          </div>
          <SubscribeReminder />

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal">
                Módulo {moduleIndex + 1} · {module.title}
              </p>
              <h1 className="mt-2 text-2xl font-extrabold text-primary sm:text-3xl">
                {lesson.title}
              </h1>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Clock3 className="h-4 w-4 text-teal" />
                {lesson.duration} · Clase {index + 1} de {flat.length}
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {attendance ? (
                  <>
                    <StatusBadge status={attendance.mark} />
                    {attendance.connectedAt
                      ? `Te conectaste el ${formatDate(attendance.date)} a las ${attendance.connectedAt}`
                      : `No te conectaste el ${formatDate(attendance.date)}`}
                  </>
                ) : (
                  <span>
                    Turno {shift.toLowerCase()}: se habilita a las {shifts[shift]}. Para el
                    presente, conéctate y responde el cuestionario antes de las {windowClose(shift)}
                    .
                  </span>
                )}
              </p>
            </div>
            <Button
              onClick={toggleDone}
              variant={isDone ? "outline" : "default"}
              className={
                isDone ? "border-success/40 text-success" : "bg-primary text-primary-foreground"
              }
            >
              <CheckCircle2 className="h-4 w-4" />
              {isDone ? "Completada" : "Marcar como completada"}
            </Button>
          </div>

          <Tabs defaultValue="diapositivas" className="mt-6">
            <TabsList className="h-auto flex-wrap justify-start bg-mist">
              <TabsTrigger value="diapositivas">Diapositivas</TabsTrigger>
              <TabsTrigger value="contenido">Resumen</TabsTrigger>
              <TabsTrigger value="cuestionario">Cuestionario</TabsTrigger>
              <TabsTrigger value="actividad">Actividad</TabsTrigger>
              <TabsTrigger value="materiales">Materiales</TabsTrigger>
            </TabsList>
            <TabsContent value="diapositivas" className="mt-5">
              <SlideViewer slides={slides} />
            </TabsContent>
            <TabsContent value="contenido" className="mt-5">
              <div className="rounded-2xl border bg-card p-6">
                <p className="text-base leading-8 text-foreground/90">{lesson.content}</p>
              </div>
            </TabsContent>
            <TabsContent value="cuestionario" className="mt-5">
              <TimedQuiz
                key={lessonId}
                questions={quiz}
                aiAllowed={aiAllowed}
                aiPolicy={aiPolicy(slug)}
                {...(pendingRelease ? { opensOn: pendingRelease.date } : {})}
              />
            </TabsContent>
            <TabsContent value="actividad" className="mt-5 space-y-5">
              <div className="rounded-2xl border bg-card p-6">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-lg font-bold text-primary">Actividad de la clase</h2>
                  {submission && <StatusBadge status={submission.status} />}
                </div>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{lesson.activity}</p>
                {submission?.feedback && (
                  <div className="mt-5 border-l-2 border-teal pl-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-teal">
                      Devolución de {submission.reviewedBy} · Nota {formatGrade(submission.grade)}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-foreground">{submission.feedback}</p>
                  </div>
                )}
              </div>
              {(!submission ||
                submission.status === "pendiente" ||
                submission.status === "requiere cambios") && (
                <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-card p-6">
                  <h3 className="font-bold text-primary">
                    {submission?.status === "requiere cambios" ? "Reenviar entrega" : "Tu entrega"}
                  </h3>
                  <div className="space-y-2">
                    <Label htmlFor="delivery-link">Enlace a tu trabajo</Label>
                    <Input
                      id="delivery-link"
                      type="url"
                      required
                      placeholder="https://"
                      value={draft.link}
                      onChange={(event) => setDraft({ ...draft, link: event.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="delivery-comment">Comentario para el docente</Label>
                    <Textarea
                      id="delivery-comment"
                      rows={4}
                      placeholder="Explica qué decisiones tomaste y qué fue lo más difícil."
                      value={draft.comment}
                      onChange={(event) => setDraft({ ...draft, comment: event.target.value })}
                    />
                  </div>
                  {ready ? (
                    <p className="rounded-lg bg-gold/10 px-4 py-3 text-sm text-graphite">
                      Tu entrega quedó preparada en esta vista. El envío al docente se habilitará
                      cuando se conecte la plataforma.
                    </p>
                  ) : (
                    <Button type="submit" className="bg-primary text-primary-foreground">
                      <Send className="h-4 w-4" />
                      Preparar entrega
                    </Button>
                  )}
                </form>
              )}
            </TabsContent>
            <TabsContent value="materiales" className="mt-5">
              <ul className="divide-y rounded-2xl border bg-card">
                {[
                  `Guía de la clase: ${lesson.title}`,
                  `Ejemplos de la clase ${index + 1}`,
                  `Presentación del módulo ${moduleIndex + 1}`,
                ].map((title) => (
                  <li key={title} className="flex items-center gap-3 px-5 py-3 text-sm">
                    <FileText className="h-4 w-4 text-teal" />
                    <span className="min-w-0 flex-1 truncate">{title}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => notifyPreview(`Descarga de “${title}”`)}
                    >
                      <Download className="h-4 w-4" />
                      <span className="sr-only">Descargar</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>

          <div className="mt-8 flex items-center justify-between gap-3 border-t pt-6">
            {previous ? (
              <Button asChild variant="outline">
                <Link
                  to="/aula/cursos/$slug/clases/$lessonId"
                  params={{ slug, lessonId: previous.id }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Anterior</span>
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {next ? (
              <Button asChild className="bg-primary text-primary-foreground">
                <Link to="/aula/cursos/$slug/clases/$lessonId" params={{ slug, lessonId: next.id }}>
                  Siguiente: <span className="max-w-40 truncate sm:max-w-64">{next.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button asChild className="bg-primary text-primary-foreground">
                <Link to="/aula/cursos/$slug" params={{ slug }}>
                  Volver al curso
                </Link>
              </Button>
            )}
          </div>
        </div>

        <aside className="lg:sticky lg:top-20 lg:h-fit">
          <Panel
            title="Temario"
            description={`${completed.size} de ${flat.length} clases completadas`}
          >
            <CourseOutline
              course={course}
              completed={completed}
              currentLessonId={lesson.id}
              compact
            />
          </Panel>
        </aside>
      </div>
    </>
  );
}
