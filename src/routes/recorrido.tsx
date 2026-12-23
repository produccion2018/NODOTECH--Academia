import { useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { CheckCircle2, Circle, Eye } from "lucide-react";
import { ClassEditor } from "@/components/admin/ClassEditor";
import { CurriculumOutline } from "@/components/academic/CurriculumOutline";
import { EvaluationForm } from "@/components/academic/EvaluationForm";
import { SlideDeck } from "@/components/academic/SlideDeck";
import { ResponsiveTable, Stat, StatusBadge, type Column } from "@/components/ds";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { programs, courses } from "@/data/catalog";
import { getProgramCurriculum } from "@/data/curricula";
import type { CurriculumClass } from "@/data/curriculum-types";
import { getLearningPath, type PathClass } from "@/lib/learning-path";
import { usePreviewHost } from "@/lib/preview-host";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/recorrido")({
  // Portal de demostración con datos ficticios: retirado. Se redirige al espacio real.
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title: "Recorrido de muestra | NODOTECH" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TourPage,
});

const SLUG = "desarrollo-full-stack";
// Avance de muestra: las primeras clases figuran como completadas solo para enseñar cómo se ve el aula.
const SAMPLE_DONE = 6;

const views = [
  { id: "aula", label: "1. Aula del estudiante" },
  { id: "clase", label: "2. Clase completa" },
  { id: "panel", label: "3. Panel: gestión académica" },
  { id: "editor", label: "4. Panel: editor de clase" },
  { id: "inscripciones", label: "5. Panel: inscripciones" },
] as const;
type View = (typeof views)[number]["id"];

type SampleEnrollment = {
  id: string;
  name: string;
  item: string;
  date: string;
  level: string;
  done: number;
  status: "pendiente" | "aprobado" | "rechazado";
};
const sampleEnrollments: SampleEnrollment[] = [
  {
    id: "1",
    name: "Estudiante de ejemplo A",
    item: "Desarrollo Full Stack",
    date: "20/12/2026",
    level: "Ninguno · Noche",
    done: 6,
    status: "aprobado",
  },
  {
    id: "2",
    name: "Estudiante de ejemplo B",
    item: "Marketing Digital",
    date: "21/12/2026",
    level: "Básico · Mañana",
    done: 0,
    status: "pendiente",
  },
  {
    id: "3",
    name: "Estudiante de ejemplo C",
    item: "HTML desde cero",
    date: "21/12/2026",
    level: "Ninguno · Tarde",
    done: 0,
    status: "pendiente",
  },
];

function Pending({ text }: { text: string }) {
  return (
    <p className="rounded-xl border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
      {text}
    </p>
  );
}

function TourPage() {
  const preview = usePreviewHost();
  const [view, setView] = useState<View>("aula");
  const path = getLearningPath("program", SLUG);
  const classes = path?.classes ?? [];
  const variables = classes.find((c) => c.presentation) ?? classes[0];
  const [editing, setEditing] = useState<CurriculumClass | undefined>(variables);
  const [classTab, setClassTab] = useState<"previo" | "clase" | "practica">("previo");
  const [sampleRows, setSampleRows] = useState(sampleEnrollments);

  if (preview === null)
    return (
      <PublicLayout>
        <p role="status" className="container-site py-24 text-center text-muted-foreground">
          Cargando…
        </p>
      </PublicLayout>
    );
  if (!preview)
    return (
      <PublicLayout>
        <p className="container-site py-24 text-center text-muted-foreground">
          Esta página solo está disponible en la vista previa.
        </p>
      </PublicLayout>
    );

  const done = new Set(classes.slice(0, SAMPLE_DONE).map((c) => c.id));
  const modules = new Map<string, PathClass[]>();
  for (const cls of classes)
    modules.set(cls.moduleTitle, [...(modules.get(cls.moduleTitle) ?? []), cls]);
  const pendingActivities = classes.filter((c) => c.activity && !done.has(c.id)).length;

  const enrollmentColumns: Column<SampleEnrollment>[] = [
    { key: "name", header: "Estudiante", primary: true, cell: (r) => r.name },
    { key: "item", header: "Programa", cell: (r) => r.item },
    { key: "date", header: "Solicitud", cell: (r) => r.date },
    { key: "level", header: "Nivel y turno", cell: (r) => r.level },
    { key: "done", header: "Clases completadas", cell: (r) => r.done },
    { key: "status", header: "Estado", cell: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions",
      header: "Acciones",
      cell: (r) =>
        r.status === "pendiente" ? (
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              className="min-h-11"
              onClick={() =>
                setSampleRows((rows) =>
                  rows.map((x) => (x.id === r.id ? { ...x, status: "aprobado" } : x)),
                )
              }
            >
              Aprobar
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="min-h-11"
              onClick={() =>
                setSampleRows((rows) =>
                  rows.map((x) => (x.id === r.id ? { ...x, status: "rechazado" } : x)),
                )
              }
            >
              Rechazar
            </Button>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">Decidida</span>
        ),
    },
  ];

  const catalogRows = [
    ...programs.map((p) => ({
      key: `p-${p.slug}`,
      title: p.title,
      type: "Carrera",
      published: true,
    })),
    ...courses.map((c) => ({ key: `c-${c.slug}`, title: c.title, type: "Curso", published: true })),
  ];

  return (
    <PublicLayout>
      <div className="border-b border-gold/50 bg-gold/15">
        <p className="container-site flex items-start gap-2 py-3 text-sm font-semibold text-foreground">
          <Eye className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Recorrido de muestra para revisar la vista previa. Los estudiantes y el avance son de
          ejemplo, nada se guarda y no se leen datos reales. El aula y el panel reales piden cuenta.
        </p>
      </div>
      <div className="container-site py-8">
        <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl">
          Aula y panel de NODOTECH
        </h1>
        <Button asChild className="mt-4 min-h-11">
          <Link to="/revisar-material">Ver el material de los cursos, clase por clase</Link>
        </Button>
        <div
          role="tablist"
          aria-label="Pantallas del recorrido"
          className="mt-6 flex gap-2 overflow-x-auto pb-2"
        >
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={view === v.id}
              onClick={() => setView(v.id)}
              className={cn(
                "min-h-11 shrink-0 rounded-lg border px-4 text-sm font-semibold",
                view === v.id
                  ? "border-navy bg-navy text-white"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="mt-8" role="tabpanel">
          {view === "aula" && path && (
            <>
              <p className="label-mono uppercase text-teal">Mi aula · ejemplo</p>
              <h2 className="mt-2 text-2xl font-extrabold">{path.title}</h2>
              <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="Clases completadas" value={done.size} />
                <Stat label="Clases pendientes" value={classes.length - done.size} />
                <Stat
                  label="Avance"
                  value={Math.round((done.size / Math.max(1, classes.length)) * 100)}
                  hint="Porcentaje"
                />
                <Stat label="Actividades pendientes" value={pendingActivities} />
              </div>
              <Button className="mt-6 min-h-11" onClick={() => setView("clase")}>
                Retomar: {variables?.title}
              </Button>
              <div className="mt-8 space-y-4">
                {[...modules.entries()].slice(0, 4).map(([title, list]) => (
                  <section key={title} className="rounded-xl border border-border bg-card p-4">
                    <h3 className="font-bold">
                      {title}{" "}
                      <span className="text-sm font-normal text-muted-foreground">
                        · {list.filter((c) => done.has(c.id)).length} de {list.length}
                      </span>
                    </h3>
                    <ul className="mt-3 grid gap-1 sm:grid-cols-2">
                      {list.map((c) => (
                        <li key={c.id} className="flex items-center gap-2 text-sm">
                          {done.has(c.id) ? (
                            <CheckCircle2 className="size-4 text-teal" aria-label="Completada" />
                          ) : (
                            <Circle
                              className="size-4 text-muted-foreground"
                              aria-label="Pendiente"
                            />
                          )}
                          {c.title}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
                <p className="text-sm text-muted-foreground">
                  En el aula real se ven todos los módulos; aquí se muestran los primeros cuatro.
                </p>
              </div>
            </>
          )}

          {view === "clase" && variables && (
            <>
              <p className="label-mono uppercase text-teal">
                {variables.moduleTitle} · Clase {variables.position} de {classes.length}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold">{variables.title}</h2>
              <div
                role="tablist"
                aria-label="Momentos de la clase"
                className="mt-6 flex gap-1 overflow-x-auto border-b border-border"
              >
                {(
                  [
                    ["previo", "1. Material previo"],
                    ["clase", "2. Clase"],
                    ["practica", "3. Práctica y evaluación"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={classTab === id}
                    onClick={() => setClassTab(id)}
                    className={cn(
                      "min-h-11 shrink-0 border-b-2 px-4 text-sm font-semibold",
                      classTab === id
                        ? "border-teal text-foreground"
                        : "border-transparent text-muted-foreground",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="mt-6">
                {classTab === "previo" &&
                  (variables.presentation ? (
                    <SlideDeck presentation={variables.presentation} />
                  ) : (
                    <Pending text="Material previo en preparación." />
                  ))}
                {classTab === "clase" && (
                  <Pending text="Todavía no hay video grabado para esta clase. Cuando lo tengan, se pega el enlace de YouTube o Vimeo en el panel (pantalla 4, pestaña Video) y aparece aquí." />
                )}
                {classTab === "practica" && (
                  <div className="space-y-8">
                    {variables.activity && (
                      <section>
                        <h3 className="text-lg font-bold">Actividad: {variables.activity.title}</h3>
                        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">
                          {variables.activity.instructions}
                        </p>
                      </section>
                    )}
                    {variables.evaluation && (
                      <section>
                        <h3 className="mb-4 text-lg font-bold">{variables.evaluation.title}</h3>
                        <EvaluationForm evaluation={variables.evaluation} />
                      </section>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          {view === "panel" && (
            <>
              <p className="label-mono uppercase text-teal">
                Panel de propietarios · Gestión académica
              </p>
              <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
                Desde aquí los propietarios crean carreras y cursos, los publican o despublican y
                editan el temario por etapas, módulos, unidades y clases.
              </p>
              <div className="mt-6">
                <ResponsiveTable
                  caption="Carreras y cursos publicados"
                  rows={catalogRows}
                  rowKey={(r) => r.key}
                  columns={[
                    { key: "t", header: "Nombre", primary: true, cell: (r) => r.title },
                    { key: "y", header: "Tipo", cell: (r) => r.type },
                    { key: "s", header: "Estado", cell: () => <StatusBadge status="publicado" /> },
                  ]}
                />
              </div>
              <h3 className="mt-10 text-lg font-bold">Temario de Desarrollo Full Stack</h3>
              {getProgramCurriculum(SLUG) && (
                <CurriculumOutline className="mt-4" curriculum={getProgramCurriculum(SLUG)!} />
              )}
            </>
          )}

          {view === "editor" && editing && (
            <>
              <p className="label-mono uppercase text-teal">
                Panel de propietarios · Editor de clase
              </p>
              <p className="mt-2 mb-6 max-w-3xl text-sm text-muted-foreground">
                Es el mismo editor del panel real. Puedes probar las pestañas, agregar diapositivas,
                ver la vista previa o cargar preguntas. En este recorrido los cambios no se guardan.
              </p>
              <ClassEditor value={editing} onChange={setEditing} storagePrefix="recorrido" demo />
            </>
          )}

          {view === "inscripciones" && (
            <>
              <p className="label-mono uppercase text-teal">
                Panel de propietarios · Estudiantes e inscripciones
              </p>
              <p className="mt-2 mb-6 max-w-3xl text-sm text-muted-foreground">
                Filas de ejemplo, no son personas reales. En el panel real se ve el soporte de
                residencia, y cada aprobación o rechazo queda registrado.
              </p>
              <ResponsiveTable
                caption="Solicitudes de ejemplo"
                rows={sampleRows}
                columns={enrollmentColumns}
                rowKey={(r) => r.id}
              />
            </>
          )}
        </div>

        <p className="mt-12 text-sm text-muted-foreground">
          ¿Quieres ver el sitio público?{" "}
          <Link
            to="/programas"
            className="font-semibold text-teal underline-offset-4 hover:underline"
          >
            Carreras
          </Link>{" "}
          ·{" "}
          <Link to="/cursos" className="font-semibold text-teal underline-offset-4 hover:underline">
            Cursos
          </Link>
        </p>
      </div>
    </PublicLayout>
  );
}
