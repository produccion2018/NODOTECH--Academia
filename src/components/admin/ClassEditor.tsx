import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { SlideDeck } from "@/components/academic/SlideDeck";
import { ClassMaterialsManager } from "@/components/admin/ClassMaterialsManager";
import { FormField } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Activity, CurriculumClass, PublishStatus, Question, Slide } from "@/data/curriculum-types";
import { errorMessage } from "@/lib/admin";
import { publicFileUrl, uploadFile } from "@/lib/files";
import { OFFICE_TYPES, fileKind, libraryUrl, useLibrary, type LibraryFile } from "@/lib/library";

import { embedUrl } from "@/lib/campus";
import {
  conceptsToText,
  diagramHints,
  diagramToText,
  textToConcepts,
  textToDiagram,
  type DiagramKind,
} from "@/lib/diagram-text";
import { cn } from "@/lib/utils";

const statuses: PublishStatus[] = ["borrador", "en revisión", "publicado", "archivado"];
const tabs = [
  "Datos",
  "Presentación",
  "Guion docente",
  "Video",
  "Actividad",
  "Evaluación",
  "Recursos",
  "Diapositivas y material",
] as const;
export type ClassEditorTab = (typeof tabs)[number];
const selectClass = "h-11 w-full rounded-md border border-input bg-background px-3 text-sm";
const lines = (text: string) =>
  text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
type Loose<T> = { [K in keyof T]?: T[K] | undefined };
const uid = () => Math.random().toString(36).slice(2, 9);

function move<T>(list: T[], index: number, delta: number) {
  const next = [...list];
  const target = index + delta;
  if (target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target]!, next[index]!];
  return next;
}

function RowTools({
  onUp,
  onDown,
  onDelete,
  label,
}: {
  onUp: () => void;
  onDown: () => void;
  onDelete: () => void;
  label: string;
}) {
  return (
    <div className="flex shrink-0 gap-1">
      <Button
        type="button"
        size="icon"
        variant="ghost"
        className="size-11"
        aria-label={`Subir ${label}`}
        onClick={onUp}
      >
        <ArrowUp className="size-4" />
      </Button>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        className="size-11"
        aria-label={`Bajar ${label}`}
        onClick={onDown}
      >
        <ArrowDown className="size-4" />
      </Button>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        className="size-11 text-destructive"
        aria-label={`Quitar ${label}`}
        onClick={onDelete}
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}

/**
 * Área de texto que se guarda como lista u otra estructura. Conserva lo que la persona escribe
 * (espacios y líneas nuevas) y solo se vuelve a leer del valor cuando cambia desde afuera.
 */
function StructuredTextarea<T>({
  value,
  parse,
  format,
  onValue,
  ...props
}: {
  value: T;
  parse: (text: string) => T;
  format: (value: T) => string;
  onValue: (next: T) => void;
} & Omit<React.ComponentProps<typeof Textarea>, "value" | "onChange">) {
  const [text, setText] = useState(() => format(value));
  const external = format(value);
  const shown = format(parse(text)) === external ? text : external;
  return (
    <Textarea
      {...props}
      value={shown}
      onChange={(e) => {
        setText(e.target.value);
        onValue(parse(e.target.value));
      }}
    />
  );
}
const joinLines = (list: string[]) => list.join("\n");

/** Editor de una clase: datos, presentación previa, video, actividad, evaluación y recursos. Los cambios se guardan con el botón Guardar del temario. */
export function ClassEditor({
  value,
  onChange,
  storagePrefix,
  demo = false,
  materialsFor,
  only,
}: {
  value: CurriculumClass;
  onChange: (next: CurriculumClass) => void;
  storagePrefix: string;
  /** Recorrido de muestra: no sube archivos. */
  demo?: boolean;
  /** Formación de la clase, para subir sus diapositivas y material (se guarda al momento). */
  materialsFor?: { itemType: "program" | "course"; itemSlug: string };
  /** Pestañas a mostrar, para partes que no son clases (bienvenida, módulo, guía, parcial). */
  only?: readonly ClassEditorTab[];
}) {
  const [tab, setTab] = useState<ClassEditorTab>(only?.[0] ?? "Datos");
  const [preview, setPreview] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const set = (patch: Loose<CurriculumClass>) =>
    onChange({ ...value, ...patch } as CurriculumClass);

  const presentation = value.presentation ?? {
    title: value.title,
    objectives: [],
    slides: [],
    pdfDownloadEnabled: false,
  };
  const setPresentation = (patch: Loose<typeof presentation>) =>
    set({ presentation: { ...presentation, ...patch } as typeof presentation });
  const setSlide = (i: number, patch: Loose<Slide>) =>
    setPresentation({
      slides: presentation.slides.map((s, j) => (j === i ? ({ ...s, ...patch } as Slide) : s)),
    });

  const video = value.video ?? {
    url: "",
    provider: "youtube" as const,
    title: value.title,
    status: "borrador" as const,
  };
  const setVideo = (patch: Loose<typeof video>) =>
    set({ video: { ...video, ...patch } as typeof video });

  const evaluation = value.evaluation ?? {
    title: `Evaluación: ${value.title}`,
    questions: [],
    attemptsAllowed: 3,
    passingGrade: 3,
  };
  const setEvaluation = (patch: Partial<typeof evaluation>) =>
    set({ evaluation: { ...evaluation, ...patch } });
  const setQuestion = (i: number, next: Question) =>
    setEvaluation({ questions: evaluation.questions.map((q, j) => (j === i ? next : q)) });

  const resources = value.resources ?? [];
  /** Cambia un campo de la actividad; un campo vacío se quita. */
  const setActivity = (patch: Loose<Activity>) => {
    const next = { ...value.activity!, ...patch } as Record<string, unknown>;
    for (const k of Object.keys(next)) if (next[k] === undefined) delete next[k];
    set({ activity: next as Activity });
  };

  async function upload(file: File, onDone: (url: string) => void) {
    if (demo) {
      setUploadMessage("En el recorrido de muestra no se suben archivos.");
      return;
    }
    setUploadMessage("Subiendo…");
    const path = `${storagePrefix}/${value.id}/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
    let stored: string;
    try {
      stored = await uploadFile("academic-resources", path, file);
    } catch (error) {
      setUploadMessage(`No se pudo subir: ${errorMessage(error)}. Puedes pegar una URL pública.`);
      return;
    }
    onDone(publicFileUrl("academic-resources", stored));
    setUploadMessage("Archivo subido. Recuerda guardar el temario.");
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex gap-1 overflow-x-auto" role="tablist" aria-label="Partes de la clase">
        {tabs
          .filter((t) => !only || only.includes(t))
          .filter((t) => t !== "Diapositivas y material" || (materialsFor && !demo))
          .map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              "min-h-11 shrink-0 rounded-lg px-3 text-sm font-semibold",
              tab === t ? "bg-navy text-white" : "text-muted-foreground hover:bg-muted",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-4" role="tabpanel">
        {tab === "Datos" && (
          <>
            <FormField label="Título de la clase">
              <Input
                className="h-11"
                value={value.title}
                onChange={(e) => set({ title: e.target.value })}
              />
            </FormField>
            <FormField label="Estado">
              <select
                className={selectClass}
                value={value.status}
                onChange={(e) => set({ status: e.target.value as PublishStatus })}
              >
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Descripción">
              <Textarea
                value={value.description ?? ""}
                onChange={(e) => set({ description: e.target.value })}
              />
            </FormField>
            <FormField label="Objetivos" hint="Uno por línea.">
              <StructuredTextarea
                value={value.objectives ?? []}
                parse={lines}
                format={joinLines}
                onValue={(next) => set({ objectives: next })}
              />
            </FormField>
            <FormField label="Temas que ve el público" hint="Uno por línea.">
              <StructuredTextarea
                value={value.topics}
                parse={lines}
                format={joinLines}
                onValue={(next) => set({ topics: next })}
              />
            </FormField>
            <FormField label="Duración estimada (minutos)">
              <Input
                className="h-11"
                type="number"
                min={1}
                value={value.durationMinutes ?? ""}
                onChange={(e) =>
                  set({ durationMinutes: e.target.value ? Number(e.target.value) : undefined })
                }
              />
            </FormField>
            <FormField
              label="Conceptos y definiciones"
              hint="Uno por línea. Ejemplo: Variable: nombre que guarda un valor"
            >
              <StructuredTextarea
                rows={5}
                value={value.concepts ?? []}
                parse={textToConcepts}
                format={conceptsToText}
                onValue={(concepts) => set({ concepts })}
              />
            </FormField>
            <FormField
              label="Contenido teórico"
              hint="Deja una línea vacía entre párrafos. Usa ## para un subtítulo y - para una lista."
            >
              <Textarea
                rows={12}
                value={value.theory ?? ""}
                onChange={(e) => set({ theory: e.target.value })}
              />
            </FormField>
            <FormField label="Ejemplo práctico">
              <Textarea
                rows={5}
                className="font-mono text-xs"
                value={value.example ?? ""}
                onChange={(e) => set({ example: e.target.value })}
              />
            </FormField>
            <FormField
              label="Lenguaje del ejemplo (opcional)"
              hint="Escribe html, javascript, sql… para mostrarlo como código. Vacío: se muestra como texto."
            >
              <Input
                className="h-11"
                value={value.exampleLanguage ?? ""}
                onChange={(e) => set({ exampleLanguage: e.target.value || undefined })}
              />
            </FormField>
          </>
        )}

        {tab === "Presentación" && (
          <>
            <FormField label="Título de la presentación">
              <Input
                className="h-11"
                value={presentation.title}
                onChange={(e) => setPresentation({ title: e.target.value })}
              />
            </FormField>
            <FormField label="Objetivos" hint="Uno por línea.">
              <StructuredTextarea
                value={presentation.objectives}
                parse={lines}
                format={joinLines}
                onValue={(next) => setPresentation({ objectives: next })}
              />
            </FormField>
            <ol className="space-y-4">
              {presentation.slides.map((slide, i) => (
                <li key={slide.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="label-mono text-muted-foreground">Diapositiva {i + 1}</span>
                    <RowTools
                      label={`diapositiva ${i + 1}`}
                      onUp={() => setPresentation({ slides: move(presentation.slides, i, -1) })}
                      onDown={() => setPresentation({ slides: move(presentation.slides, i, 1) })}
                      onDelete={() =>
                        setPresentation({ slides: presentation.slides.filter((_, j) => j !== i) })
                      }
                    />
                  </div>
                  <div className="mt-2 grid gap-3">
                    <FormField label="Título">
                      <Input
                        className="h-11"
                        value={slide.title}
                        onChange={(e) => setSlide(i, { title: e.target.value })}
                      />
                    </FormField>
                    <FormField label="Texto" hint="Una viñeta por línea.">
                      <StructuredTextarea
                        value={slide.points ?? []}
                        parse={lines}
                        format={joinLines}
                        onValue={(next) => setSlide(i, { points: next })}
                      />
                    </FormField>
                    <FormField label="Código (opcional)">
                      <Textarea
                        rows={4}
                        className="font-mono text-xs"
                        value={slide.code?.source ?? ""}
                        onChange={(e) =>
                          setSlide(
                            i,
                            e.target.value
                              ? {
                                  code: {
                                    language: slide.code?.language ?? "javascript",
                                    source: e.target.value,
                                  },
                                }
                              : { code: undefined },
                          )
                        }
                      />
                    </FormField>
                    <FormField label="Diagrama">
                      <select
                        className={selectClass}
                        value={slide.diagram?.kind ?? ""}
                        onChange={(e) =>
                          setSlide(i, {
                            diagram: e.target.value
                              ? textToDiagram(e.target.value as DiagramKind, "")
                              : undefined,
                          })
                        }
                      >
                        <option value="">Sin diagrama</option>
                        <option value="flujo">Flujo de pasos</option>
                        <option value="comparacion">Comparación en columnas</option>
                        <option value="tabla">Tabla</option>
                        <option value="barras">Barras</option>
                      </select>
                    </FormField>
                    {slide.diagram && (
                      <FormField
                        label="Contenido del diagrama"
                        hint={diagramHints[slide.diagram.kind]}
                      >
                        <StructuredTextarea
                          key={slide.diagram.kind}
                          rows={4}
                          value={slide.diagram}
                          parse={(text) =>
                            textToDiagram(
                              slide.diagram!.kind,
                              text,
                              slide.diagram!.kind === "barras" ? slide.diagram!.unit : undefined,
                            )
                          }
                          format={diagramToText}
                          onValue={(diagram) => setSlide(i, { diagram })}
                        />
                      </FormField>
                    )}
                    <FormField
                      label="Imagen (dirección, opcional)"
                      hint="Una dirección que empiece por https:// o una imagen del sitio, como /material/…"
                    >
                      <Input
                        className="h-11"
                        inputMode="url"
                        value={slide.image ?? ""}
                        onChange={(e) =>
                          setSlide(i, { image: e.target.value || undefined, imageAlt: undefined })
                        }
                      />
                    </FormField>
                    {slide.image && (
                      <FormField
                        label="Qué muestra la imagen"
                        hint="Lo escuchan quienes no pueden verla. Al cambiar la imagen hay que escribirlo de nuevo."
                      >
                        <Textarea
                          rows={3}
                          value={slide.imageAlt ?? ""}
                          onChange={(e) => setSlide(i, { imageAlt: e.target.value || undefined })}
                        />
                      </FormField>
                    )}
                    <FormField label="Nota al pie (opcional)">
                      <Input
                        className="h-11"
                        value={slide.note ?? ""}
                        onChange={(e) => setSlide(i, { note: e.target.value || undefined })}
                      />
                    </FormField>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                onClick={() =>
                  setPresentation({
                    slides: [...presentation.slides, { id: uid(), title: "Nueva diapositiva" }],
                  })
                }
              >
                <Plus className="size-4" /> Agregar diapositiva
              </Button>
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                disabled={presentation.slides.length === 0}
                onClick={() => setPreview((p) => !p)}
              >
                {preview ? "Cerrar vista previa" : "Vista previa"}
              </Button>
            </div>
            {preview && presentation.slides.length > 0 && (
              <SlideDeck presentation={presentation} cls={value} />
            )}
            <FormField
              label="PDF propio (URL, opcional)"
              hint="Si lo dejas vacío, el PDF se arma solo con estas diapositivas y el material de la clase."
            >
              <Input
                className="h-11"
                type="url"
                value={presentation.pdfUrl ?? ""}
                onChange={(e) => setPresentation({ pdfUrl: e.target.value || undefined })}
              />
            </FormField>
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="size-5"
                checked={presentation.pdfDownloadEnabled}
                onChange={(e) => setPresentation({ pdfDownloadEnabled: e.target.checked })}
              />
              Permitir que los estudiantes descarguen el PDF
            </label>
          </>
        )}

        {tab === "Guion docente" && (
          <>
            <p className="text-sm text-muted-foreground">
              Guion para grabar el video (por ejemplo con HeyGen). Solo lo ven los propietarios; no
              se muestra a estudiantes.
            </p>
            {(value.script ?? []).length === 0 && (
              <p className="text-sm text-muted-foreground">Esta clase todavía no tiene guion.</p>
            )}
            {(value.script ?? []).map((part, i) => (
              <FormField
                key={i}
                label={`${i + 1}. ${part.section}`}
                {...(part.screen ? { hint: `En pantalla: ${part.screen}` } : {})}
              >
                <Textarea
                  rows={4}
                  value={part.text}
                  onChange={(e) =>
                    set({
                      script: (value.script ?? []).map((p, j) =>
                        j === i ? { ...p, text: e.target.value } : p,
                      ),
                    })
                  }
                />
              </FormField>
            ))}
          </>
        )}

        {tab === "Video" && (
          <>
            <FormField label="URL del video" hint="YouTube o Vimeo.">
              <Input
                className="h-11"
                type="url"
                name="video-url"
                value={video.url}
                onChange={(e) =>
                  setVideo({
                    url: e.target.value,
                    provider: /vimeo/.test(e.target.value)
                      ? "vimeo"
                      : /youtu/.test(e.target.value)
                        ? "youtube"
                        : "otro",
                  })
                }
              />
            </FormField>
            <FormField label="Título del video">
              <Input
                className="h-11"
                value={video.title}
                onChange={(e) => setVideo({ title: e.target.value })}
              />
            </FormField>
            <FormField label="Descripción">
              <Textarea
                value={video.description ?? ""}
                onChange={(e) => setVideo({ description: e.target.value })}
              />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Duración (minutos)">
                <Input
                  className="h-11"
                  type="number"
                  min={0}
                  value={video.durationMinutes ?? ""}
                  onChange={(e) =>
                    setVideo({
                      durationMinutes: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                />
              </FormField>
              <FormField label="Estado del video">
                <select
                  className={selectClass}
                  value={video.status}
                  onChange={(e) => setVideo({ status: e.target.value as PublishStatus })}
                >
                  {statuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </FormField>
            </div>
            <FormField
              label="Fecha de estreno (opcional)"
              hint="Desde ese día el video se habilita a la hora del turno de cada estudiante (Mañana, Tarde, Noche o Fines de semana). Las horas se cambian en Configuración. Sin fecha, se ve apenas está publicado."
            >
              <Input
                className="h-11"
                type="date"
                name="video-estreno"
                value={video.releaseDate ?? ""}
                onChange={(e) => setVideo({ releaseDate: e.target.value || undefined })}
              />
            </FormField>
            <FormField label="Miniatura (URL, opcional)">
              <Input
                className="h-11"
                type="url"
                value={video.posterUrl ?? ""}
                onChange={(e) => setVideo({ posterUrl: e.target.value || undefined })}
              />
            </FormField>
            {video.url && embedUrl(video.url) && (
              <div className="aspect-video overflow-hidden rounded-lg border border-border bg-navy">
                <iframe
                  title="Vista previa del video"
                  src={embedUrl(video.url)!}
                  className="size-full"
                  allowFullScreen
                />
              </div>
            )}
            {video.url && !embedUrl(video.url) && (
              <p className="text-sm text-destructive">
                No se reconoce la URL como YouTube o Vimeo.
              </p>
            )}
          </>
        )}

        {tab === "Actividad" && (
          <>
            <FormField label="Título de la actividad">
              <Input
                className="h-11"
                value={value.activity?.title ?? ""}
                onChange={(e) =>
                  set({
                    activity: {
                      kind: "ejercicio",
                      instructions: "",
                      ...value.activity,
                      title: e.target.value,
                    },
                  })
                }
              />
            </FormField>
            <FormField label="Tipo">
              <select
                className={selectClass}
                value={value.activity?.kind ?? "ejercicio"}
                onChange={(e) =>
                  set({
                    activity: {
                      title: "",
                      instructions: "",
                      ...value.activity,
                      kind: e.target.value as "ejercicio" | "entrega" | "proyecto",
                    },
                  })
                }
              >
                <option value="ejercicio">Ejercicio</option>
                <option value="entrega">Entrega</option>
                <option value="proyecto">Proyecto</option>
              </select>
            </FormField>
            <FormField label="Consigna">
              <Textarea
                rows={6}
                value={value.activity?.instructions ?? ""}
                onChange={(e) =>
                  set({
                    activity: {
                      kind: "ejercicio",
                      title: "",
                      ...value.activity,
                      instructions: e.target.value,
                    },
                  })
                }
              />
            </FormField>
            {value.activity && (
              <>
                <FormField label="Objetivo (opcional)">
                  <Input
                    className="h-11"
                    value={value.activity.objective ?? ""}
                    onChange={(e) =>
                      setActivity({ objective: e.target.value || undefined })
                    }
                  />
                </FormField>
                <FormField label="Qué necesita el estudiante" hint="Uno por línea.">
                  <StructuredTextarea
                    value={value.activity.resources ?? []}
                    parse={lines}
                    format={joinLines}
                    onValue={(next) =>
                      setActivity({ resources: next.length ? next : undefined })
                    }
                  />
                </FormField>
                <FormField label="Qué entrega (opcional)">
                  <Input
                    className="h-11"
                    value={value.activity.deliverable ?? ""}
                    onChange={(e) =>
                      setActivity({ deliverable: e.target.value || undefined })
                    }
                  />
                </FormField>
                <FormField label="Cómo se evalúa" hint="Un criterio por línea.">
                  <StructuredTextarea
                    value={value.activity.criteria ?? []}
                    parse={lines}
                    format={joinLines}
                    onValue={(next) =>
                      setActivity({ criteria: next.length ? next : undefined })
                    }
                  />
                </FormField>
                <FormField label="Devolución que verá el estudiante (opcional)">
                  <Textarea
                    rows={3}
                    value={value.activity.feedback ?? ""}
                    onChange={(e) =>
                      setActivity({ feedback: e.target.value || undefined })
                    }
                  />
                </FormField>
              </>
            )}
            {value.activity && (
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                onClick={() => set({ activity: undefined })}
              >
                Quitar actividad
              </Button>
            )}
          </>
        )}

        {tab === "Evaluación" && (
          <>
            <FormField label="Título">
              <Input
                className="h-11"
                value={evaluation.title}
                onChange={(e) => setEvaluation({ title: e.target.value })}
              />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Intentos permitidos">
                <Input
                  className="h-11"
                  type="number"
                  min={1}
                  value={evaluation.attemptsAllowed}
                  onChange={(e) =>
                    setEvaluation({ attemptsAllowed: Math.max(1, Number(e.target.value)) })
                  }
                />
              </FormField>
              <FormField label="Nota mínima (0,0 a 5,0)">
                <Input
                  className="h-11"
                  type="number"
                  min={0}
                  max={5}
                  step={0.1}
                  value={evaluation.passingGrade}
                  onChange={(e) => setEvaluation({ passingGrade: Number(e.target.value) })}
                />
              </FormField>
            </div>
            <ol className="space-y-4">
              {evaluation.questions.map((q, i) => (
                <li key={q.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="label-mono text-muted-foreground">
                      Pregunta {i + 1} · {q.kind.replace("-", " ")}
                    </span>
                    <RowTools
                      label={`pregunta ${i + 1}`}
                      onUp={() => setEvaluation({ questions: move(evaluation.questions, i, -1) })}
                      onDown={() => setEvaluation({ questions: move(evaluation.questions, i, 1) })}
                      onDelete={() =>
                        setEvaluation({ questions: evaluation.questions.filter((_, j) => j !== i) })
                      }
                    />
                  </div>
                  <div className="mt-2 grid gap-3">
                    <FormField label="Enunciado">
                      <Textarea
                        value={q.prompt}
                        onChange={(e) => setQuestion(i, { ...q, prompt: e.target.value })}
                      />
                    </FormField>
                    {q.kind === "opcion-multiple" && (
                      <>
                        <FormField label="Opciones" hint="Una por línea.">
                          <Textarea
                            value={q.options.join("\n")}
                            onChange={(e) =>
                              setQuestion(i, { ...q, options: e.target.value.split("\n") })
                            }
                          />
                        </FormField>
                        <FormField label="Respuesta correcta">
                          <select
                            className={selectClass}
                            value={q.correctIndex}
                            onChange={(e) =>
                              setQuestion(i, { ...q, correctIndex: Number(e.target.value) })
                            }
                          >
                            {q.options.map((o, j) => (
                              <option key={j} value={j}>
                                {j + 1}. {o || "(vacía)"}
                              </option>
                            ))}
                          </select>
                        </FormField>
                      </>
                    )}
                    {q.kind === "verdadero-falso" && (
                      <FormField label="Respuesta correcta">
                        <select
                          className={selectClass}
                          value={String(q.correct)}
                          onChange={(e) =>
                            setQuestion(i, { ...q, correct: e.target.value === "true" })
                          }
                        >
                          <option value="true">Verdadero</option>
                          <option value="false">Falso</option>
                        </select>
                      </FormField>
                    )}
                    {q.kind === "abierta" ? (
                      <FormField label="Criterios de corrección">
                        <Textarea
                          value={q.rubric ?? ""}
                          onChange={(e) => setQuestion(i, { ...q, rubric: e.target.value })}
                        />
                      </FormField>
                    ) : (
                      <FormField label="Retroalimentación">
                        <Input
                          className="h-11"
                          value={q.feedback ?? ""}
                          onChange={(e) => setQuestion(i, { ...q, feedback: e.target.value })}
                        />
                      </FormField>
                    )}
                    <FormField label="Puntaje">
                      <Input
                        className="h-11"
                        type="number"
                        min={0}
                        value={q.points}
                        onChange={(e) => setQuestion(i, { ...q, points: Number(e.target.value) })}
                      />
                    </FormField>
                  </div>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                onClick={() =>
                  setEvaluation({
                    questions: [
                      ...evaluation.questions,
                      {
                        id: uid(),
                        kind: "opcion-multiple",
                        prompt: "",
                        options: ["", ""],
                        correctIndex: 0,
                        points: 1,
                      },
                    ],
                  })
                }
              >
                <Plus className="size-4" /> Opción múltiple
              </Button>
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                onClick={() =>
                  setEvaluation({
                    questions: [
                      ...evaluation.questions,
                      { id: uid(), kind: "verdadero-falso", prompt: "", correct: true, points: 1 },
                    ],
                  })
                }
              >
                <Plus className="size-4" /> Verdadero o falso
              </Button>
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                onClick={() =>
                  setEvaluation({
                    questions: [
                      ...evaluation.questions,
                      { id: uid(), kind: "abierta", prompt: "", points: 1 },
                    ],
                  })
                }
              >
                <Plus className="size-4" /> Respuesta abierta
              </Button>
            </div>
          </>
        )}

        {tab === "Recursos" && (
          <>
            <ul className="space-y-3">
              {resources.map((r, i) => (
                <li
                  key={i}
                  className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-[1fr_1.5fr_8rem_auto] sm:items-end"
                >
                  <FormField label="Nombre">
                    <Input
                      className="h-11"
                      value={r.title}
                      onChange={(e) =>
                        set({
                          resources: resources.map((x, j) =>
                            j === i ? { ...x, title: e.target.value } : x,
                          ),
                        })
                      }
                    />
                  </FormField>
                  <FormField label="URL">
                    <Input
                      className="h-11"
                      type="url"
                      value={r.url}
                      onChange={(e) =>
                        set({
                          resources: resources.map((x, j) =>
                            j === i ? { ...x, url: e.target.value } : x,
                          ),
                        })
                      }
                    />
                  </FormField>
                  <FormField label="Tipo">
                    <select
                      className={selectClass}
                      value={r.kind}
                      onChange={(e) =>
                        set({
                          resources: resources.map((x, j) =>
                            j === i ? { ...x, kind: e.target.value as typeof r.kind } : x,
                          ),
                        })
                      }
                    >
                      <option value="pdf">PDF</option>
                      <option value="imagen">Imagen</option>
                      <option value="documento">Documento</option>
                      <option value="enlace">Enlace</option>
                    </select>
                  </FormField>
                  <RowTools
                    label={`recurso ${r.title}`}
                    onUp={() => set({ resources: move(resources, i, -1) })}
                    onDown={() => set({ resources: move(resources, i, 1) })}
                    onDelete={() => {
                      if (window.confirm(`¿Quitar el recurso «${r.title || "sin nombre"}»?`))
                        set({ resources: resources.filter((_, j) => j !== i) });
                    }}
                  />
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                className="min-h-11"
                onClick={() =>
                  set({ resources: [...resources, { title: "", url: "", kind: "enlace" }] })
                }
              >
                <Plus className="size-4" /> Agregar enlace
              </Button>
              <label className="inline-flex min-h-11 cursor-pointer items-center rounded-md border border-input px-4 text-sm font-medium hover:bg-muted">
                Subir PDF o imagen
                <input
                  type="file"
                  accept={UPLOAD_ACCEPT}
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file)
                      void upload(file, (url) =>
                        set({
                          resources: [
                            ...resources,
                            {
                              title: file.name,
                              url,
                              kind: fileKind(file.type),
                            },
                          ],
                        }),
                      );
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
            {!demo && (
              <LibraryPicker
                onPick={(f) =>
                  set({
                    resources: [
                      ...resources,
                      { title: f.file_name, url: libraryUrl(f.id), kind: fileKind(f.mime_type) },
                    ],
                  })
                }
              />
            )}
            {uploadMessage && (
              <p role="status" className="text-sm text-muted-foreground">
                {uploadMessage}
              </p>
            )}
          </>
        )}
        {tab === "Diapositivas y material" && materialsFor && !demo && (
          <ClassMaterialsManager itemType={materialsFor.itemType} itemSlug={materialsFor.itemSlug} classId={value.id} />
        )}
      </div>
    </div>
  );
}

const UPLOAD_ACCEPT = ["application/pdf", "image/*", ...OFFICE_TYPES].join(",");

/** Elegir un archivo ya subido a la biblioteca y asociarlo a la clase. */
function LibraryPicker({ onPick }: { onPick: (file: LibraryFile) => void }) {
  const [open, setOpen] = useState(false);
  const library = useLibrary(open);
  if (!open)
    return (
      <Button type="button" variant="outline" className="min-h-11" onClick={() => setOpen(true)}>
        Elegir de la biblioteca
      </Button>
    );
  return (
    <div className="grid gap-2 rounded-lg border border-border p-3">
      <label className="text-sm font-semibold" htmlFor="library-pick">
        Archivo de la biblioteca
      </label>
      <select
        id="library-pick"
        className="h-11 rounded-md border border-input bg-background px-3 text-sm"
        defaultValue=""
        onChange={(e) => {
          const file = library.data?.find((f) => f.id === e.target.value);
          if (file) {
            onPick(file);
            setOpen(false);
          }
        }}
      >
        <option value="" disabled>
          {library.isLoading
            ? "Cargando…"
            : library.error
              ? "No se pudo cargar la biblioteca"
              : library.data?.length
                ? "Elige un archivo"
                : "La biblioteca está vacía"}
        </option>
        {(library.data ?? []).map((f) => (
          <option key={f.id} value={f.id}>
            {f.folder} / {f.file_name}
            {f.private ? " (solo estudiantes)" : ""}
          </option>
        ))}
      </select>
    </div>
  );
}
