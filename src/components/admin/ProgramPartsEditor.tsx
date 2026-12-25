import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { ClassEditor } from "@/components/admin/ClassEditor";
import { FormField } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  CurriculumClass,
  CurriculumModule,
  FinalProject,
  Milestone,
  Presentation,
  ProgramCurriculum,
} from "@/data/curriculum-types";
import { db, usesNeon } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import { cn } from "@/lib/utils";

type Props = {
  curriculum: ProgramCurriculum;
  update: (fn: (c: ProgramCurriculum) => void) => void;
  itemType: "program" | "course";
  slug: string;
};

const lines = (t: string) =>
  t
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
const uid = () => Math.random().toString(36).slice(2, 9);
const emptyPresentation = (title: string): Presentation => ({
  title,
  objectives: [],
  slides: [],
  pdfDownloadEnabled: true,
});

/** Quita las claves vacías para que el temario guardado no tenga campos sin valor. */
type Loose<T> = { [K in keyof T]?: T[K] | undefined };
function clean<T extends object>(value: Loose<T>): T {
  const next = { ...value } as Record<string, unknown>;
  for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
  return next as T;
}

/** Textarea de una línea por elemento que conserva lo que se escribe hasta salir del campo. */
function LinesField({
  label,
  value,
  onChange,
  name,
}: {
  label: string;
  value: string[] | undefined;
  onChange: (next: string[] | undefined) => void;
  name: string;
}) {
  const [text, setText] = useState((value ?? []).join("\n"));
  useEffect(() => setText((value ?? []).join("\n")), [value]);
  return (
    <FormField label={label} hint="Uno por línea.">
      <Textarea
        name={name}
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => {
          const next = lines(text);
          onChange(next.length ? next : undefined);
        }}
      />
    </FormField>
  );
}

type Part =
  "bienvenida" | "introduccion" | "preentregas" | "proyecto" | "fechas" | `modulo:${string}`;

/**
 * Partes del programa que no son clases: bienvenida, introducción, presentación, guía y parcial de
 * cada módulo, preentregas, consigna del proyecto final y fechas de entrega. Todo se guarda con el
 * botón «Guardar» del temario, salvo las fechas, que se guardan al momento.
 */
export function ProgramPartsEditor({ curriculum, update, itemType, slug }: Props) {
  const [part, setPart] = useState<Part>("bienvenida");
  const modules = curriculum.stages.flatMap((st, s) => st.modules.map((m, i) => ({ m, s, i })));
  const materialsFor = usesNeon ? { materialsFor: { itemType, itemSlug: slug } } : {};
  const storagePrefix = `${itemType}/${slug}`;

  const parts: { id: Part; label: string }[] = [
    { id: "bienvenida", label: "Bienvenida" },
    { id: "introduccion", label: "Introducción" },
    ...modules.map(({ m }) => ({ id: `modulo:${m.id}` as Part, label: `Módulo: ${m.title}` })),
    { id: "preentregas", label: `Preentregas (${curriculum.milestones?.length ?? 0})` },
    { id: "proyecto", label: "Proyecto final" },
    ...(usesNeon ? [{ id: "fechas" as Part, label: "Fechas de entrega" }] : []),
  ];

  /** Editor de una presentación suelta reutilizando el de clases. */
  function presentationEditor(
    id: string,
    title: string,
    value: Presentation | undefined,
    onSet: (next: Presentation | undefined) => void,
  ) {
    const cls: CurriculumClass = {
      id,
      title,
      topics: [],
      status: "publicado",
      presentation: value ?? emptyPresentation(title),
      ...(value?.video ? { video: value.video } : {}),
    };
    return (
      <ClassEditor
        key={id}
        value={cls}
        storagePrefix={storagePrefix}
        only={["Presentación", "Diapositivas y material", "Video"]}
        {...materialsFor}
        onChange={(next) => {
          // El video grabado (clase 00, presentación del módulo) va dentro de la presentación.
          if (!next.presentation) return onSet(undefined);
          const { video: _old, ...rest } = next.presentation;
          onSet(next.video ? { ...rest, video: next.video } : rest);
        }}
      />
    );
  }

  const moduleAt = (id: string) => modules.find(({ m }) => m.id === id);
  const selectedModule = part.startsWith("modulo:") ? moduleAt(part.slice(7)) : undefined;
  const setModule = (fn: (m: CurriculumModule) => void) =>
    selectedModule && update((c) => fn(c.stages[selectedModule.s]!.modules[selectedModule.i]!));

  return (
    <section
      aria-label="Partes del programa"
      className="mt-6 rounded-xl border border-border bg-card p-5"
    >
      <h2 className="text-lg font-bold">Bienvenida, módulos, preentregas y proyecto</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Lo que no es una clase. Se guarda con «Publicar cambios» o «Guardar borrador», igual que el
        temario.
      </p>
      <label className="mt-4 block text-sm font-semibold" htmlFor="parte-programa">
        Parte a editar
      </label>
      <select
        id="parte-programa"
        name="parte-programa"
        className="mt-1 h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
        value={part}
        onChange={(e) => setPart(e.target.value as Part)}
      >
        {parts.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label}
          </option>
        ))}
      </select>

      <div className="mt-5 space-y-4">
        {part === "bienvenida" &&
          presentationEditor("bienvenida", "Bienvenida", curriculum.welcome, (next) =>
            update((c) => (next ? (c.welcome = next) : delete c.welcome)),
          )}
        {part === "introduccion" &&
          presentationEditor("introduccion", "Introducción", curriculum.intro, (next) =>
            update((c) => (next ? (c.intro = next) : delete c.intro)),
          )}

        {selectedModule && (
          <ModuleParts
            key={selectedModule.m.id}
            module={selectedModule.m}
            storagePrefix={storagePrefix}
            materialsFor={materialsFor}
            presentationEditor={presentationEditor}
            setModule={setModule}
          />
        )}

        {part === "preentregas" && (
          <MilestonesEditor
            curriculum={curriculum}
            update={update}
            modules={modules.map(({ m }) => m)}
          />
        )}

        {part === "proyecto" && (
          <div className="space-y-4" data-final-project-editor>
            <FormField label="Situación de partida y qué se construye">
              <Textarea
                name="pf-brief"
                rows={5}
                value={curriculum.finalProject.brief ?? ""}
                onChange={(e) =>
                  update(
                    (c) =>
                      (c.finalProject = clean<FinalProject>({
                        ...c.finalProject,
                        brief: e.target.value || undefined,
                      })),
                  )
                }
              />
            </FormField>
            <LinesField
              name="pf-requirements"
              label="Requisitos para aprobar"
              value={curriculum.finalProject.requirements}
              onChange={(v) =>
                update(
                  (c) =>
                    (c.finalProject = clean<FinalProject>({ ...c.finalProject, requirements: v })),
                )
              }
            />
            <LinesField
              name="pf-deliverables"
              label="Qué se entrega"
              value={curriculum.finalProject.deliverables}
              onChange={(v) =>
                update(
                  (c) =>
                    (c.finalProject = clean<FinalProject>({ ...c.finalProject, deliverables: v })),
                )
              }
            />
            <LinesField
              name="pf-criteria"
              label="Cómo se evalúa"
              value={curriculum.finalProject.criteria}
              onChange={(v) =>
                update(
                  (c) => (c.finalProject = clean<FinalProject>({ ...c.finalProject, criteria: v })),
                )
              }
            />
            <p className="text-xs text-muted-foreground">
              El título y los pasos están arriba, en «Datos generales». El material en PDF del
              proyecto se sube en la bienvenida o en cada preentrega.
            </p>
          </div>
        )}

        {part === "fechas" && usesNeon && (
          <DeadlinesEditor curriculum={curriculum} itemType={itemType} slug={slug} />
        )}
      </div>
    </section>
  );
}

function ModuleParts({
  module,
  storagePrefix,
  materialsFor,
  presentationEditor,
  setModule,
}: {
  module: CurriculumModule;
  storagePrefix: string;
  materialsFor: { materialsFor?: { itemType: "program" | "course"; itemSlug: string } };
  presentationEditor: (
    id: string,
    title: string,
    value: Presentation | undefined,
    onSet: (next: Presentation | undefined) => void,
  ) => React.ReactNode;
  setModule: (fn: (m: CurriculumModule) => void) => void;
}) {
  const [tab, setTab] = useState<"presentacion" | "guia" | "parcial">("presentacion");
  const tabs = [
    ["presentacion", "Presentación del módulo"],
    ["guia", "Guía de actividades"],
    ["parcial", "Parcial"],
  ] as const;
  // La guía y el parcial se editan con las pestañas «Actividad» y «Evaluación» del editor de clases.
  const pseudo: CurriculumClass = {
    id: tab === "guia" ? `guia-${module.id}` : `parcial-${module.id}`,
    title: module.title,
    topics: [],
    status: "publicado",
    ...(module.guide ? { activity: module.guide } : {}),
    ...(module.exam ? { evaluation: module.exam } : {}),
  };
  return (
    <div className="space-y-4" data-module-editor={module.id}>
      <div className="flex flex-wrap gap-1" role="tablist" aria-label="Partes del módulo">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "min-h-11 rounded-lg px-3 text-sm font-semibold",
              tab === id ? "bg-navy text-white" : "text-muted-foreground hover:bg-muted",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "presentacion" &&
        presentationEditor(module.id, module.title, module.presentation, (next) =>
          setModule((m) => (next ? (m.presentation = next) : delete m.presentation)),
        )}
      {tab !== "presentacion" && (
        <ClassEditor
          key={pseudo.id}
          value={pseudo}
          storagePrefix={storagePrefix}
          only={tab === "guia" ? ["Actividad"] : ["Evaluación"]}
          {...(tab === "guia" ? materialsFor : {})}
          onChange={(next) =>
            setModule((m) => {
              if (tab === "guia") {
                if (next.activity) m.guide = next.activity;
                else delete m.guide;
              } else if (next.evaluation && next.evaluation.questions.length)
                m.exam = next.evaluation;
              else delete m.exam;
            })
          }
        />
      )}
    </div>
  );
}

function MilestonesEditor({
  curriculum,
  update,
  modules,
}: {
  curriculum: ProgramCurriculum;
  update: Props["update"];
  modules: CurriculumModule[];
}) {
  const list = curriculum.milestones ?? [];
  const set = (i: number, patch: Loose<Milestone>) =>
    update((c) => (c.milestones![i] = clean<Milestone>({ ...c.milestones![i]!, ...patch })));
  const moveTo = (i: number, d: number) =>
    update((c) => {
      const ms = c.milestones!;
      const j = i + d;
      if (j < 0 || j >= ms.length) return;
      [ms[i], ms[j]] = [ms[j]!, ms[i]!];
    });
  return (
    <div className="space-y-4" data-milestones-editor>
      {list.length === 0 && (
        <p className="text-sm text-muted-foreground">Todavía no hay preentregas.</p>
      )}
      <ol className="space-y-4">
        {list.map((ms, i) => (
          <li
            key={ms.id}
            className="rounded-lg border border-border p-4"
            data-milestone-row={ms.id}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="label-mono text-muted-foreground">Preentrega {i + 1}</span>
              <div className="flex gap-1">
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-11"
                  aria-label={`Subir preentrega ${i + 1}`}
                  onClick={() => moveTo(i, -1)}
                >
                  <ArrowUp className="size-4" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-11"
                  aria-label={`Bajar preentrega ${i + 1}`}
                  onClick={() => moveTo(i, 1)}
                >
                  <ArrowDown className="size-4" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="size-11 text-destructive"
                  aria-label={`Quitar preentrega ${i + 1}`}
                  onClick={() =>
                    window.confirm(`¿Quitar «${ms.title}»? Se aplica al guardar.`) &&
                    update((c) => c.milestones!.splice(i, 1))
                  }
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
            <div className="mt-2 grid gap-3">
              <FormField label="Título">
                <Input
                  name="ms-title"
                  className="h-11"
                  value={ms.title}
                  onChange={(e) => set(i, { title: e.target.value })}
                />
              </FormField>
              <FormField label="Se entrega después del módulo">
                <select
                  name="ms-module"
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
                  value={ms.moduleId}
                  onChange={(e) => set(i, { moduleId: e.target.value })}
                >
                  {!modules.some((m) => m.id === ms.moduleId) && (
                    <option value={ms.moduleId}>Módulo que ya no existe</option>
                  )}
                  {modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Objetivo">
                <Input
                  name="ms-objective"
                  className="h-11"
                  value={ms.objective}
                  onChange={(e) => set(i, { objective: e.target.value })}
                />
              </FormField>
              <FormField label="Consigna">
                <Textarea
                  name="ms-instructions"
                  rows={5}
                  value={ms.instructions}
                  onChange={(e) => set(i, { instructions: e.target.value })}
                />
              </FormField>
              <LinesField
                name="ms-resources"
                label="Recursos"
                value={ms.resources}
                onChange={(v) => set(i, { resources: v })}
              />
              <FormField label="Qué se entrega">
                <Input
                  name="ms-deliverable"
                  className="h-11"
                  value={ms.deliverable}
                  onChange={(e) => set(i, { deliverable: e.target.value })}
                />
              </FormField>
              <LinesField
                name="ms-criteria"
                label="Cómo se corrige"
                value={ms.criteria}
                onChange={(v) => set(i, { criteria: v ?? [] })}
              />
              <FormField label="Orientación para quien corrige">
                <Textarea
                  name="ms-feedback"
                  rows={3}
                  value={ms.feedback}
                  onChange={(e) => set(i, { feedback: e.target.value })}
                />
              </FormField>
              <FormField
                label="Días sugeridos para entregarla"
                hint="Desde que se aprueba la inscripción. Es la sugerencia para la fecha límite."
              >
                <Input
                  name="ms-days"
                  className="h-11"
                  type="number"
                  min={1}
                  value={ms.suggestedDays ?? ""}
                  onChange={(e) =>
                    set(i, { suggestedDays: e.target.value ? Number(e.target.value) : undefined })
                  }
                />
              </FormField>
            </div>
          </li>
        ))}
      </ol>
      <Button
        type="button"
        variant="outline"
        className="min-h-11"
        disabled={!modules.length}
        onClick={() =>
          update((c) =>
            (c.milestones ??= []).push({
              id: `preentrega-${uid()}`,
              moduleId: modules[modules.length - 1]!.id,
              title: "Nueva preentrega",
              objective: "",
              instructions: "",
              deliverable: "",
              criteria: [],
              feedback: "",
            }),
          )
        }
      >
        <Plus className="size-4" /> Agregar preentrega
      </Button>
    </div>
  );
}

type DeadlineRow = {
  practice_key: string;
  kind: string;
  due_at: string | null;
  due_days: number | null;
  accepts_late: boolean;
};

/** Fecha límite de cada guía y preentrega. Se guarda al momento con «Guardar fecha». */
function DeadlinesEditor({
  curriculum,
  itemType,
  slug,
}: {
  curriculum: ProgramCurriculum;
  itemType: string;
  slug: string;
}) {
  const qc = useQueryClient();
  const saved = useQuery({
    queryKey: ["practice-deadlines", itemType, slug],
    queryFn: async () => {
      const { data, error } = await db
        .from("practice_deadlines")
        .select("practice_key, kind, due_at, due_days, accepts_late")
        .eq("item_type", itemType)
        .eq("item_slug", slug);
      if (error) throw error;
      return (data ?? []) as DeadlineRow[];
    },
  });
  const rows = [
    ...curriculum.stages
      .flatMap((s) => s.modules)
      .filter((m) => m.guide)
      .map((m) => ({
        key: `guia:${m.id}`,
        kind: "guia",
        title: `Guía: ${m.guide!.title}`,
        suggested: undefined,
      })),
    ...(curriculum.milestones ?? []).map((ms) => ({
      key: `preentrega:${ms.id}`,
      kind: "preentrega",
      title: `Preentrega: ${ms.title}`,
      suggested: ms.suggestedDays,
    })),
  ];
  if (saved.error) return <p className="text-sm">{describeDbError(saved.error)}</p>;
  if (saved.isLoading) return <p className="text-sm text-muted-foreground">Cargando fechas…</p>;
  if (!rows.length)
    return (
      <p className="text-sm text-muted-foreground">Este programa no tiene guías ni preentregas.</p>
    );
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Elige una fecha fija o una cantidad de días desde que se aprueba la inscripción de cada
        estudiante. Las guías sin fecha no tienen límite.
      </p>
      <ul className="space-y-3">
        {rows.map((r) => (
          <DeadlineRowEditor
            key={r.key}
            row={r}
            saved={saved.data?.find((d) => d.practice_key === r.key)}
            onSave={async (dueAt, dueDays, acceptsLate) => {
              const { error } = await db.rpc("set_practice_deadline", {
                _item_type: itemType,
                _item_slug: slug,
                _practice_key: r.key,
                _kind: r.kind,
                _due_at: dueAt,
                _due_days: dueDays,
                _accepts_late: acceptsLate,
              });
              if (error) throw error;
              await qc.invalidateQueries({ queryKey: ["practice-deadlines", itemType, slug] });
            }}
          />
        ))}
      </ul>
    </div>
  );
}

function DeadlineRowEditor({
  row,
  saved,
  onSave,
}: {
  row: { key: string; title: string; suggested: number | undefined };
  saved: DeadlineRow | undefined;
  onSave: (dueAt: string | null, dueDays: number | null, acceptsLate: boolean) => Promise<void>;
}) {
  const [mode, setMode] = useState<"dias" | "fecha" | "ninguna">(
    saved?.due_at ? "fecha" : saved?.due_days || (!saved && row.suggested) ? "dias" : "ninguna",
  );
  const [days, setDays] = useState(String(saved?.due_days ?? row.suggested ?? ""));
  const [date, setDate] = useState(saved?.due_at ? saved.due_at.slice(0, 10) : "");
  const [late, setLate] = useState(saved?.accepts_late ?? true);
  const [msg, setMsg] = useState("");
  const domId = row.key.replace(/[^\w-]/g, "-");
  return (
    <li className="rounded-lg border border-border p-4" data-deadline={row.key}>
      <p className="text-sm font-semibold">{row.title}</p>
      <p className="text-xs text-muted-foreground">
        {saved
          ? saved.due_at
            ? `Guardada: ${new Date(saved.due_at).toLocaleDateString("es-CO")}`
            : saved.due_days
              ? `Guardada: ${saved.due_days} días`
              : "Guardada: sin fecha límite"
          : row.suggested
            ? `Sin guardar. Sugerencia: ${row.suggested} días.`
            : "Sin fecha guardada."}
      </p>
      <div className="mt-2 flex flex-wrap items-end gap-3">
        <label className="text-sm" htmlFor={`modo-${domId}`}>
          Tipo de fecha
          <select
            id={`modo-${domId}`}
            name="deadline-mode"
            className="mt-1 block h-11 rounded-md border border-input bg-background px-3 text-sm"
            value={mode}
            onChange={(e) => setMode(e.target.value as typeof mode)}
          >
            <option value="dias">Días desde la inscripción</option>
            <option value="fecha">Fecha fija</option>
            <option value="ninguna">Sin fecha límite</option>
          </select>
        </label>
        {mode === "dias" && (
          <label className="text-sm" htmlFor={`dias-${domId}`}>
            Días
            <Input
              id={`dias-${domId}`}
              name="deadline-days"
              className="mt-1 h-11 w-28"
              type="number"
              min={1}
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
          </label>
        )}
        {mode === "fecha" && (
          <label className="text-sm" htmlFor={`fecha-${domId}`}>
            Fecha
            <Input
              id={`fecha-${domId}`}
              name="deadline-date"
              className="mt-1 h-11"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        )}
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="deadline-late"
            className="size-5"
            checked={late}
            onChange={(e) => setLate(e.target.checked)}
          />
          Aceptar entregas tarde (quedan marcadas)
        </label>
        <Button
          type="button"
          className="min-h-11"
          name="deadline-save"
          onClick={async () => {
            setMsg("Guardando…");
            try {
              const n = Number(days);
              if (mode === "dias" && !(n >= 1))
                throw new Error("Escribe una cantidad de días mayor que cero");
              if (mode === "fecha" && !date) throw new Error("Elige la fecha");
              // Fecha fija: vence al final del día en Colombia (UTC-5).
              await onSave(
                mode === "fecha" ? `${date}T23:59:59-05:00` : null,
                mode === "dias" ? n : null,
                late,
              );
              setMsg("Fecha guardada.");
            } catch (error) {
              setMsg(`No se pudo guardar: ${describeDbError(error)}`);
            }
          }}
        >
          Guardar fecha
        </Button>
      </div>
      {msg && (
        <p role="status" className="mt-2 text-sm font-semibold">
          {msg}
        </p>
      )}
    </li>
  );
}
