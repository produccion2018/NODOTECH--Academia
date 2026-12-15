import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import {
  DetailList,
  EmptyState,
  Panel,
  PersonAvatar,
  PortalHeader,
  StatusBadge,
} from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { useTeachingContext } from "@/components/portal/teacher-context";
import {
  findLesson,
  formatDate,
  formatGrade,
  PASSING_GRADE,
  submissionsForStudent,
  getAssessment,
  submissions,
} from "@/data/academic-demo";

export const Route = createFileRoute("/docente/entregas/$id")({
  loader: ({ params }) => {
    if (!submissions.some((item) => item.id === params.id)) throw notFound();
    return { id: params.id };
  },
  head: () => ({ meta: [{ title: "Revisar entrega | Portal docente" }] }),
  component: ReviewPage,
});

function ReviewPage() {
  const { id } = Route.useLoaderData();
  const item = useTeachingContext().reviews.find((entry) => entry.submission.id === id);
  const [grade, setGrade] = useState(item?.submission.grade?.toFixed(1) ?? "");
  const [feedback, setFeedback] = useState(item?.submission.feedback ?? "");
  const [decision, setDecision] = useState<"aprobada" | "requiere cambios">(
    item?.submission.status === "requiere cambios" ? "requiere cambios" : "aprobada",
  );
  const [savedStatus, setSavedStatus] = useState<string | null>(null);
  if (!item)
    return (
      <EmptyState
        title="Esta entrega no pertenece a tu espacio"
        description="Corresponde a un curso de otro integrante del equipo."
      />
    );
  const { submission, assessment, course, student } = item;
  const lesson = assessment.lessonId
    ? findLesson(course.slug, assessment.lessonId)?.lesson
    : undefined;
  const history = submissionsForStudent(student.id, course.slug)
    .filter((entry) => entry.id !== submission.id && typeof entry.grade === "number")
    .slice(-4);
  const numeric = Number(grade);
  const gradeValid = grade !== "" && numeric >= 0 && numeric <= 5;
  const status = savedStatus ?? submission.status;

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (!gradeValid) return;
    setSavedStatus(decision);
    notifyPreview(`Calificación ${numeric.toFixed(1)} registrada`);
  }

  return (
    <>
      <PortalHeader
        back={{ to: "/docente/entregas", label: "Entregas" }}
        eyebrow={`${course.title} · ${assessment.kind}`}
        title={assessment.title}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-6">
          <Panel title="Entrega del estudiante" action={<StatusBadge status={status} />}>
            <div className="flex items-center gap-3">
              <PersonAvatar name={student.name} />
              <div>
                <p className="font-bold text-primary">{student.name}</p>
                <p className="text-xs text-muted-foreground">
                  {submission.submittedAt
                    ? `Enviada el ${formatDate(submission.submittedAt)}`
                    : "Sin fecha de envío"}{" "}
                  · vence {formatDate(assessment.dueDate)}
                </p>
              </div>
            </div>
            {submission.link && (
              <a
                href={submission.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex items-center gap-2 rounded-lg bg-mist px-4 py-3 text-sm font-semibold text-primary hover:text-teal"
              >
                <ExternalLink className="h-4 w-4 text-teal" />
                Abrir trabajo entregado
              </a>
            )}
            {submission.comment && (
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Comentario del estudiante
                </p>
                <p className="mt-2 text-sm leading-6">{submission.comment}</p>
              </div>
            )}
          </Panel>
          {lesson && (
            <Panel title="Consigna">
              <p className="text-sm leading-7 text-muted-foreground">{lesson.activity}</p>
            </Panel>
          )}
          <Panel title="Entregas anteriores en el curso" flush>
            {history.length ? (
              <ul className="divide-y">
                {history.map((entry) => (
                  <li
                    key={entry.id}
                    className="flex items-center justify-between gap-3 px-5 py-3 text-sm"
                  >
                    <span className="min-w-0 truncate">
                      {getAssessment(entry.assessmentId)?.title}
                    </span>
                    <span className="font-semibold tabular-nums text-primary">
                      {formatGrade(entry.grade)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-5 py-4 text-sm text-muted-foreground">
                Es la primera entrega calificada de este estudiante en el curso.
              </p>
            )}
          </Panel>
        </div>

        <aside>
          <form
            onSubmit={save}
            className="space-y-5 rounded-2xl border bg-card p-5 lg:sticky lg:top-20"
          >
            <h2 className="text-base font-bold text-primary">Calificación</h2>
            <div className="space-y-2">
              <Label htmlFor="grade">Nota (0.0 a 5.0)</Label>
              <Input
                id="grade"
                type="number"
                inputMode="decimal"
                min={0}
                max={5}
                step={0.1}
                value={grade}
                onChange={(event) => setGrade(event.target.value)}
                required
                className="w-32 font-semibold tabular-nums"
              />
              {grade !== "" && !gradeValid && (
                <p className="text-xs text-destructive">La nota debe estar entre 0.0 y 5.0.</p>
              )}
              {gradeValid && (
                <p className="text-xs text-muted-foreground">
                  {numeric >= PASSING_GRADE
                    ? "Nota aprobatoria"
                    : `Por debajo de ${PASSING_GRADE.toFixed(1)}`}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Resultado</Label>
              <RadioGroup
                value={decision}
                onValueChange={(value) => setDecision(value as typeof decision)}
                className="gap-2"
              >
                <label className="flex items-center gap-2 text-sm">
                  <RadioGroupItem value="aprobada" />
                  Aprobada
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <RadioGroupItem value="requiere cambios" />
                  Requiere cambios (permite reenviar)
                </label>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label htmlFor="feedback">Observaciones para el estudiante</Label>
              <Textarea
                id="feedback"
                rows={6}
                value={feedback}
                onChange={(event) => setFeedback(event.target.value)}
                placeholder="Qué hizo bien, qué debe mejorar y cómo continuar."
              />
            </div>
            <Button
              type="submit"
              disabled={!gradeValid}
              className="w-full bg-primary text-primary-foreground"
            >
              <CheckCircle2 className="h-4 w-4" />
              Marcar como revisada
            </Button>
            {savedStatus && (
              <p className="rounded-lg bg-gold/10 px-3 py-2 text-xs text-graphite">
                Revisión registrada solo en esta vista. Se guardará y notificará al estudiante
                cuando se conecte la plataforma.
              </p>
            )}
            <DetailList
              columns={1}
              items={[{ label: "Peso en el curso", value: `${assessment.weight}%` }]}
            />
            <Link
              to="/docente/estudiantes"
              className="block text-xs font-semibold text-teal hover:underline"
            >
              Ver seguimiento de {student.name.split(" ")[0]}
            </Link>
          </form>
        </aside>
      </div>
    </>
  );
}
