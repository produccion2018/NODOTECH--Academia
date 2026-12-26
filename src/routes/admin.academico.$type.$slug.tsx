import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { usesNeon } from "@/integrations/db/client";
import { ClassEditor } from "@/components/admin/ClassEditor";
import { useStaff } from "@/lib/staff";
import { ContentVersions, formatWhen, useContentDraft } from "@/components/admin/ContentHistory";
import { ProgramPartsEditor } from "@/components/admin/ProgramPartsEditor";
import { FormField } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { allCourses, getProgram } from "@/data/catalog";
import { courseDetails, programDetails, programEstimatedHours } from "@/data/fichas";
import type { CurriculumClass, ProgramCurriculum } from "@/data/curriculum-types";
import type { FichaOverride } from "@/lib/admin";
import {
  describeDbError,
  useContentOverrides,
  useSaveContent,
  useTeacherSaveContent,
  type ContentData,
} from "@/lib/admin";
import { useClassContent } from "@/hooks/use-class-content";
import { findOverride, resolveItem } from "@/lib/content-overrides";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/academico/$type/$slug")({
  head: () => ({
    meta: [{ title: "Editar temario | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: ItemEditor,
});

const uid = () => Math.random().toString(36).slice(2, 9);
type Level = "stage" | "module" | "unit" | "class";
type Path = [number, number?, number?, number?];

function move<T>(list: T[], index: number, delta: number) {
  const target = index + delta;
  if (target < 0 || target >= list.length) return;
  [list[index], list[target]] = [list[target]!, list[index]!];
}

function Tools({
  label,
  onUp,
  onDown,
  onDelete,
}: {
  label: string;
  onUp: () => void;
  onDown: () => void;
  onDelete: () => void;
}) {
  return (
    <span className="flex shrink-0">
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
        aria-label={`Eliminar ${label}`}
        onClick={onDelete}
      >
        <Trash2 className="size-4" />
      </Button>
    </span>
  );
}

type FichaKey = keyof FichaOverride;
const listKeys: FichaKey[] = ["objectives", "requirements", "approval"];

/** Ficha académica de la carrera o del curso. Lo que se deja como está sigue la propuesta del código. */
function FichaEditor({
  itemType,
  slug,
  value,
  onChange,
}: {
  itemType: "program" | "course";
  slug: string;
  value: FichaOverride;
  onChange: (next: FichaOverride) => void;
}) {
  const p = programDetails[slug];
  const c = courseDetails[slug];
  const defaults: FichaOverride =
    itemType === "program"
      ? p
        ? {
            objectives: p.competencies,
            entryProfile: p.entryProfile,
            graduateProfile: p.graduateProfile,
            requirements: p.requirements,
            finalProject: p.finalProject,
            approval: p.completion,
          }
        : {}
      : c
        ? { objectives: c.outcomes, entryProfile: c.entryProfile, approval: c.approval }
        : {};
  const fields: { key: FichaKey; label: string }[] =
    itemType === "program"
      ? [
          { key: "objectives", label: "Objetivos y competencias" },
          { key: "entryProfile", label: "Perfil de ingreso" },
          { key: "graduateProfile", label: "Perfil de egreso" },
          { key: "requirements", label: "Requisitos" },
          { key: "finalProject", label: "Proyecto integrador (descripción)" },
          { key: "approval", label: "Criterios de aprobación propios" },
        ]
      : [
          { key: "objectives", label: "Objetivos (al terminar podrás)" },
          { key: "entryProfile", label: "Perfil de ingreso" },
          { key: "approval", label: "Criterios de aprobación propios" },
        ];
  const shown = (key: FichaKey) => {
    const v = value[key] ?? defaults[key];
    return Array.isArray(v) ? v.join("\n") : (v ?? "");
  };
  function set(key: FichaKey, text: string) {
    const next = { ...value };
    if (listKeys.includes(key)) {
      (next as Record<string, unknown>)[key] = text.split("\n").filter((l) => l.trim());
    } else {
      (next as Record<string, unknown>)[key] = text;
    }
    onChange(next);
  }
  return (
    <section
      aria-label="Ficha académica"
      className="mt-6 grid gap-4 rounded-xl border border-border bg-card p-5 md:grid-cols-2"
    >
      <div className="md:col-span-2">
        <h2 className="text-lg font-bold">Ficha académica</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Se muestra en la página pública. Las reglas comunes (repaso, evaluaciones con 3,0 y
          trabajo final aprobado) se agregan solas.
        </p>
      </div>
      {fields.map((f) => (
        <FormField
          key={f.key}
          label={f.label}
          {...(listKeys.includes(f.key) ? { hint: "Uno por línea." } : {})}
          {...(f.key === "objectives" || f.key === "finalProject"
            ? { className: "md:col-span-2" }
            : {})}
        >
          <Textarea value={shown(f.key)} onChange={(e) => set(f.key, e.target.value)} />
        </FormField>
      ))}
    </section>
  );
}

function ItemEditor() {
  const { type, slug } = Route.useParams();
  const overrides = useContentOverrides();
  const content = useClassContent(slug);
  const save = useSaveContent();
  const teacherSave = useTeacherSaveContent();
  const { isOwner, isTeacher, areas, loading: staffLoading } = useStaff();
  const itemType = type === "course" ? "course" : "program";
  const resolved = resolveItem(itemType, slug, overrides.data);
  const override = findOverride(overrides.data, itemType, slug);

  const [draft, setDraft] = useState<ContentData | null>(null);
  const [published, setPublished] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const savedDraft = useContentDraft(itemType, slug);
  const [draftHandled, setDraftHandled] = useState(false);

  useEffect(() => {
    if (draft || overrides.isLoading || !content.ready || !resolved) return;
    setDraft({
      title: resolved.title,
      summary: resolved.summary,
      duration: resolved.duration,
      ...(override?.data.hours !== undefined ? { hours: override.data.hours } : {}),
      ...(override?.data.ficha ? { ficha: structuredClone(override.data.ficha) } : {}),
      ...(itemType === "program"
        ? { courseSlugs: override?.data.courseSlugs ?? getProgram(slug)?.courseSlugs ?? [] }
        : {}),
      curriculum: structuredClone(resolved.curriculum) ?? {
        programSlug: slug,
        proposedDuration: resolved.duration,
        status: "borrador",
        stages: [],
        finalProject: { title: "Proyecto final", steps: [] },
      },
    });
    setPublished(resolved.published);
  }, [draft, overrides.isLoading, content.ready, resolved, override, slug, itemType]);

  // Un docente solo entra a sus carreras y cursos (la base además rechaza cualquier otro guardado).
  if (!staffLoading && !isOwner && isTeacher && !areas.some((a) => a.type === itemType && a.slug === slug))
    return (
      <AdminShell title="Gestión académica">
        <p className="text-sm text-muted-foreground" data-not-your-area>
          Esta carrera o curso no es de tu área.
        </p>
        <Button asChild variant="outline" className="mt-4 min-h-11">
          <Link to="/admin/academico">Volver</Link>
        </Button>
      </AdminShell>
    );

  if (!resolved && !overrides.isLoading)
    return (
      <AdminShell title="No encontrado">
        <p className="text-sm text-muted-foreground">Este programa no existe.</p>
        <Button asChild variant="outline" className="mt-4 min-h-11">
          <Link to="/admin/academico">Volver</Link>
        </Button>
      </AdminShell>
    );

  if (!draft || !draft.curriculum)
    return (
      <AdminShell title="Cargando…">
        <p className="text-sm text-muted-foreground">
          {content.failed
            ? "No se pudo descargar el contenido de las clases. Recarga la página para intentarlo de nuevo."
            : "Cargando temario…"}
        </p>
      </AdminShell>
    );

  const curriculum = draft.curriculum;
  const update = (fn: (c: ProgramCurriculum) => void) => {
    const next = structuredClone(curriculum);
    fn(next);
    setDraft({ ...draft, curriculum: next });
    setDirty(true);
  };
  const setField = (patch: { [K in keyof ContentData]?: ContentData[K] | undefined }) => {
    setDraft({ ...draft, ...patch } as ContentData);
    setDirty(true);
  };

  function rename(level: Level, path: Path, title: string) {
    update((c) => {
      const [s, m, u, k] = path;
      const stage = c.stages[s]!;
      if (level === "stage") stage.title = title;
      else if (level === "module") stage.modules[m!]!.title = title;
      else if (level === "unit") stage.modules[m!]!.units[u!]!.title = title;
      else stage.modules[m!]!.units[u!]!.classes[k!]!.title = title;
    });
  }

  function listAt(c: ProgramCurriculum, level: Level, path: Path): { id: string }[] {
    const [s, m, u] = path;
    if (level === "stage") return c.stages;
    if (level === "module") return c.stages[s]!.modules;
    if (level === "unit") return c.stages[s]!.modules[m!]!.units;
    return c.stages[s]!.modules[m!]!.units[u!]!.classes;
  }
  const indexOf = (level: Level, path: Path) =>
    ({ stage: path[0], module: path[1], unit: path[2], class: path[3] })[level]!;

  function remove(level: Level, path: Path, title: string) {
    if (!window.confirm(`¿Eliminar «${title}» y todo su contenido? Se aplica al guardar.`)) return;
    update((c) => listAt(c, level, path).splice(indexOf(level, path), 1));
  }

  async function onSave() {
    setSaving(true);
    setMessage("");
    try {
      if (isOwner)
        await save(
          { item_type: itemType, item_slug: slug, published, data: draft! },
          "editar temario",
        );
      else await teacherSave(itemType, slug, draft!.curriculum!);
      setDirty(false);
      // Lo publicado reemplaza al borrador; el borrador sigue en las versiones anteriores.
      if (savedDraft.data) await savedDraft.discard().catch(() => undefined);
      setDraftHandled(true);
      setMessage("Cambios publicados en la base de datos.");
    } catch (error) {
      setMessage(`No se pudo guardar: ${describeDbError(error)}`);
    } finally {
      setSaving(false);
    }
  }

  async function onSaveDraft() {
    setSaving(true);
    setMessage("");
    try {
      await savedDraft.save(draft!);
      setDirty(false);
      setDraftHandled(true);
      setMessage("Borrador guardado. Los estudiantes siguen viendo la versión publicada.");
    } catch (error) {
      setMessage(`No se pudo guardar el borrador: ${describeDbError(error)}`);
    } finally {
      setSaving(false);
    }
  }

  let selectedClass: { value: CurriculumClass; path: Path } | null = null;
  curriculum.stages.forEach((st, s) =>
    st.modules.forEach((mod, m) =>
      mod.units.forEach((unit, u) =>
        unit.classes.forEach((cls, k) => {
          if (cls.id === selected) selectedClass = { value: cls, path: [s, m, u, k] };
        }),
      ),
    ),
  );
  const current = selectedClass as { value: CurriculumClass; path: Path } | null;

  return (
    <AdminShell title={draft.title || slug}>
      <div className="sticky top-0 z-10 -mx-4 mb-6 flex flex-wrap items-center gap-3 border-b border-border bg-mist/95 px-4 py-3 backdrop-blur">
        <Button asChild variant="ghost" className="min-h-11">
          <Link to="/admin/academico">← Volver</Link>
        </Button>
        {isOwner && (
        <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            className="size-5"
            checked={published}
            onChange={(e) => {
              setPublished(e.target.checked);
              setDirty(true);
            }}
          />
          Publicado
        </label>
        )}
        {usesNeon && (
          <Button
            variant="outline"
            name="guardar-borrador"
            className="ml-auto min-h-11"
            onClick={onSaveDraft}
            disabled={saving || !dirty}
          >
            Guardar borrador
          </Button>
        )}
        <Button
          name="publicar-cambios"
          className={usesNeon ? "min-h-11" : "ml-auto min-h-11"}
          onClick={onSave}
          disabled={saving || !dirty}
        >
          {saving ? "Guardando…" : dirty ? "Publicar cambios" : "Sin cambios"}
        </Button>
        {savedDraft.data && !draftHandled && (
          <div
            role="status"
            data-draft-banner
            className="flex w-full flex-wrap items-center gap-2 rounded-lg border border-gold/50 bg-gold/10 p-3 text-sm"
          >
            <span className="flex-1">
              Hay un borrador sin publicar del {formatWhen(savedDraft.data.saved_at)}.
            </span>
            <Button
              type="button"
              name="abrir-borrador"
              className="min-h-11"
              onClick={() => {
                setDraft(structuredClone(savedDraft.data!.data));
                setDirty(true);
                setDraftHandled(true);
                setMessage("Borrador abierto. Publícalo o sigue editándolo.");
              }}
            >
              Abrir borrador
            </Button>
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={async () => {
                if (!window.confirm("¿Descartar el borrador? Queda guardado en las versiones anteriores.")) return;
                try {
                  await savedDraft.discard();
                  setDraftHandled(true);
                  setMessage("Borrador descartado.");
                } catch (error) {
                  setMessage(`No se pudo descartar: ${describeDbError(error)}`);
                }
              }}
            >
              Descartar
            </Button>
          </div>
        )}
        {message && (
          <p role="status" className="w-full text-sm font-semibold text-foreground">
            {message}
          </p>
        )}
      </div>
      {overrides.error && (
        <p className="mb-6 rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm">
          {describeDbError(overrides.error)}
        </p>
      )}

      <section
        className="grid gap-4 rounded-xl border border-border bg-card p-5 md:grid-cols-2"
        aria-label="Datos generales"
      >
        {!isOwner && (
          <p className="text-sm text-muted-foreground md:col-span-2" data-teacher-note>
            El nombre, la duración, la descripción, las horas y la ficha los maneja el propietario. Tú
            editas el proyecto final y las clases.
          </p>
        )}
        {isOwner && (<>
        <FormField label="Nombre">
          <Input
            className="h-11"
            value={draft.title ?? ""}
            onChange={(e) => setField({ title: e.target.value })}
          />
        </FormField>
        <FormField label="Duración">
          <Input
            className="h-11"
            value={draft.duration ?? ""}
            onChange={(e) => setField({ duration: e.target.value })}
          />
        </FormField>
        <FormField label="Descripción" className="md:col-span-2">
          <Textarea
            value={draft.summary ?? ""}
            onChange={(e) => setField({ summary: e.target.value })}
          />
        </FormField>
        {
          <FormField
            label="Horas de formación"
            {...(itemType === "program" && programEstimatedHours[slug]
              ? {
                  hint: `Vacío = se muestra el cálculo estimado (${programEstimatedHours[slug]} h), rotulado como no aprobado.`,
                }
              : {})}
          >
            <Input
              className="h-11"
              type="number"
              min={0}
              value={draft.hours ?? ""}
              onChange={(e) =>
                setField(e.target.value ? { hours: Number(e.target.value) } : { hours: undefined })
              }
            />
          </FormField>
        }
        </>)}
        <FormField label="Proyecto final: título">
          <Input
            className="h-11"
            value={curriculum.finalProject.title}
            onChange={(e) => update((c) => (c.finalProject.title = e.target.value))}
          />
        </FormField>
        <FormField label="Proyecto final: pasos" hint="Uno por línea." className="md:col-span-2">
          <Textarea
            value={curriculum.finalProject.steps.join("\n")}
            onChange={(e) =>
              update(
                (c) => (c.finalProject.steps = e.target.value.split("\n").filter((l) => l.trim())),
              )
            }
          />
        </FormField>
      </section>

      <ProgramPartsEditor curriculum={curriculum} update={update} itemType={itemType} slug={slug} />

      {isOwner && (
        <FichaEditor
          itemType={itemType}
          slug={slug}
          value={draft.ficha ?? {}}
          onChange={(ficha) => setField({ ficha })}
        />
      )}

      {isOwner && itemType === "program" && (
        <section
          aria-label="Cursos de la carrera"
          className="mt-6 rounded-xl border border-border bg-card p-5"
        >
          <h2 className="text-lg font-bold">Cursos que forman esta carrera</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            La carrera agrupa cursos. Marca los que la componen; el orden se ajusta con las flechas.
          </p>
          <ol className="mt-4 space-y-1">
            {(draft.courseSlugs ?? []).map((cs, i, list) => (
              <li key={cs} className="flex items-center gap-2 rounded-lg border border-border px-3">
                <span className="flex-1 py-2 text-sm font-semibold">
                  {i + 1}. {allCourses.find((c) => c.slug === cs)?.title ?? cs}
                </span>
                <Tools
                  label={cs}
                  onUp={() => {
                    const next = [...list];
                    move(next, i, -1);
                    setField({ courseSlugs: next });
                  }}
                  onDown={() => {
                    const next = [...list];
                    move(next, i, 1);
                    setField({ courseSlugs: next });
                  }}
                  onDelete={() => setField({ courseSlugs: list.filter((x) => x !== cs) })}
                />
              </li>
            ))}
          </ol>
          <label className="mt-4 block text-sm font-semibold" htmlFor="add-course">
            Agregar curso
          </label>
          <select
            id="add-course"
            className="mt-1 h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            value=""
            onChange={(e) =>
              e.target.value &&
              setField({ courseSlugs: [...(draft.courseSlugs ?? []), e.target.value] })
            }
          >
            <option value="">Elige un curso…</option>
            {allCourses
              .filter((c) => !(draft.courseSlugs ?? []).includes(c.slug))
              .map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                  {c.published ? "" : " (sin publicar)"}
                </option>
              ))}
          </select>
        </section>
      )}

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <section aria-label="Temario" className="space-y-4">
          <h2 className="text-lg font-bold">
            {itemType === "program"
              ? "Etapas, módulos, unidades y clases"
              : "Módulos, unidades y clases"}
          </h2>
          {curriculum.stages.map((stage, s) => (
            <div key={stage.id} className="rounded-xl border border-border bg-card p-3">
              <div className="flex items-center gap-1">
                <Input
                  aria-label="Nombre de la etapa"
                  className="h-11 font-bold"
                  value={stage.title}
                  onChange={(e) => rename("stage", [s], e.target.value)}
                />
                <Tools
                  label={stage.title}
                  onUp={() => update((c) => move(c.stages, s, -1))}
                  onDown={() => update((c) => move(c.stages, s, 1))}
                  onDelete={() => remove("stage", [s], stage.title)}
                />
              </div>
              <DescriptionField
                label="Descripción de la etapa"
                value={stage.description ?? ""}
                onChange={(v) => update((c) => setDescription(c.stages[s]!, v))}
              />
              {itemType === "program" && (
                <div className="mt-2 rounded-lg border border-dashed border-border p-2">
                  <p className="text-xs font-semibold text-muted-foreground">
                    Cursos de esta etapa
                  </p>
                  <ul className="mt-1 space-y-1">
                    {(stage.courses ?? []).map((course, ci) => (
                      <li key={course.id} className="space-y-1">
                        <div className="flex items-center gap-1">
                          <Input
                            aria-label="Nombre del curso de la etapa"
                            className="h-11 text-sm"
                            value={course.title}
                            onChange={(e) =>
                              update((c) => {
                                c.stages[s]!.courses![ci]!.title = e.target.value;
                              })
                            }
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-11 shrink-0"
                            aria-label={`Quitar el curso ${course.title}`}
                            onClick={() => {
                              if (
                                !window.confirm(
                                  `¿Quitar el curso «${course.title}»? Sus módulos quedan en la etapa sin curso.`,
                                )
                              )
                                return;
                              update((c) => {
                                const st = c.stages[s]!;
                                st.courses = (st.courses ?? []).filter((x) => x.id !== course.id);
                                st.modules.forEach((mm) => {
                                  if (mm.course === course.id) delete mm.course;
                                });
                              });
                            }}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                        <DescriptionField
                          label="Descripción del curso"
                          value={course.description ?? ""}
                          onChange={(v) =>
                            update((c) => setDescription(c.stages[s]!.courses![ci]!, v))
                          }
                        />
                      </li>
                    ))}
                  </ul>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="min-h-11"
                    onClick={() =>
                      update((c) => {
                        const st = c.stages[s]!;
                        st.courses = [
                          ...(st.courses ?? []),
                          { id: uid(), title: `Curso ${(st.courses?.length ?? 0) + 1}` },
                        ];
                      })
                    }
                  >
                    <Plus className="size-4" /> Curso
                  </Button>
                </div>
              )}
              <div className="mt-2 space-y-3 border-l-2 border-border pl-3">
                {stage.modules.map((mod, m) => (
                  <div key={mod.id}>
                    <div className="flex items-center gap-1">
                      <Input
                        aria-label="Nombre del módulo"
                        className="h-11 font-semibold"
                        value={mod.title}
                        onChange={(e) => rename("module", [s, m], e.target.value)}
                      />
                      <Tools
                        label={mod.title}
                        onUp={() => update((c) => move(c.stages[s]!.modules, m, -1))}
                        onDown={() => update((c) => move(c.stages[s]!.modules, m, 1))}
                        onDelete={() => remove("module", [s, m], mod.title)}
                      />
                    </div>
                    {itemType === "program" && (stage.courses ?? []).length > 0 && (
                      <label className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                        Curso
                        <select
                          className="h-11 min-w-0 flex-1 rounded-md border border-input bg-background px-2 text-sm text-foreground"
                          value={mod.course ?? ""}
                          onChange={(e) =>
                            update((c) => {
                              const target = c.stages[s]!.modules[m]!;
                              if (e.target.value) target.course = e.target.value;
                              else delete target.course;
                            })
                          }
                        >
                          <option value="">Sin curso</option>
                          {(stage.courses ?? []).map((course) => (
                            <option key={course.id} value={course.id}>
                              {course.title}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}
                    <DescriptionField
                      label="Descripción del módulo"
                      value={mod.description ?? ""}
                      onChange={(v) => update((c) => setDescription(c.stages[s]!.modules[m]!, v))}
                    />
                    <div className="mt-1 space-y-2 border-l border-dashed border-border pl-3">
                      {mod.units.map((unit, u) => (
                        <div key={unit.id}>
                          <div className="flex items-center gap-1">
                            <Input
                              aria-label="Nombre de la unidad"
                              className="h-11 text-sm"
                              value={unit.title}
                              onChange={(e) => rename("unit", [s, m, u], e.target.value)}
                            />
                            <Tools
                              label={unit.title}
                              onUp={() =>
                                update((c) => move(c.stages[s]!.modules[m]!.units, u, -1))
                              }
                              onDown={() =>
                                update((c) => move(c.stages[s]!.modules[m]!.units, u, 1))
                              }
                              onDelete={() => remove("unit", [s, m, u], unit.title)}
                            />
                          </div>
                          <DescriptionField
                            label="Descripción de la unidad"
                            value={unit.description ?? ""}
                            onChange={(v) =>
                              update((c) => setDescription(c.stages[s]!.modules[m]!.units[u]!, v))
                            }
                          />
                          <ul className="mt-1 space-y-1 pl-3">
                            {unit.classes.map((cls, k) => (
                              <li key={cls.id} className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => setSelected(cls.id)}
                                  aria-current={selected === cls.id}
                                  className={cn(
                                    "min-h-11 flex-1 truncate rounded-md px-3 text-left text-sm",
                                    selected === cls.id ? "bg-navy text-white" : "hover:bg-muted",
                                  )}
                                >
                                  {cls.title}
                                </button>
                                <Tools
                                  label={cls.title}
                                  onUp={() =>
                                    update((c) =>
                                      move(c.stages[s]!.modules[m]!.units[u]!.classes, k, -1),
                                    )
                                  }
                                  onDown={() =>
                                    update((c) =>
                                      move(c.stages[s]!.modules[m]!.units[u]!.classes, k, 1),
                                    )
                                  }
                                  onDelete={() => remove("class", [s, m, u, k], cls.title)}
                                />
                              </li>
                            ))}
                          </ul>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="ml-3 min-h-11"
                            onClick={() => {
                              const id = `${slug}-${uid()}`;
                              update((c) =>
                                c.stages[s]!.modules[m]!.units[u]!.classes.push({
                                  id,
                                  title: "Nueva clase",
                                  topics: [],
                                  status: "borrador",
                                }),
                              );
                              setSelected(id);
                            }}
                          >
                            <Plus className="size-4" /> Clase
                          </Button>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="min-h-11"
                        onClick={() =>
                          update((c) =>
                            c.stages[s]!.modules[m]!.units.push({
                              id: uid(),
                              title: "Nueva unidad",
                              classes: [],
                            }),
                          )
                        }
                      >
                        <Plus className="size-4" /> Unidad
                      </Button>
                    </div>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="min-h-11"
                  onClick={() =>
                    update((c) =>
                      c.stages[s]!.modules.push({ id: uid(), title: "Nuevo módulo", units: [] }),
                    )
                  }
                >
                  <Plus className="size-4" /> Módulo
                </Button>
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() =>
              update((c) =>
                c.stages.push({
                  id: uid(),
                  title: itemType === "program" ? `Etapa ${c.stages.length + 1}` : "Contenido",
                  modules: [],
                }),
              )
            }
          >
            <Plus className="size-4" /> {itemType === "program" ? "Etapa" : "Bloque"}
          </Button>
        </section>

        <section aria-label="Clase seleccionada">
          {current ? (
            <ClassEditor
              key={current.value.id}
              value={current.value}
              storagePrefix={`${itemType}/${slug}`}
              {...(usesNeon ? { materialsFor: { itemType, itemSlug: slug } } : {})}
              onChange={(next) =>
                update((c) => {
                  const [s, m, u, k] = current.path;
                  c.stages[s]!.modules[m!]!.units[u!]!.classes[k!] = next;
                })
              }
            />
          ) : (
            <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              Elige una clase del temario para editar su presentación, video, actividad, evaluación
              y recursos.
            </p>
          )}
        </section>
      </div>
      <ContentVersions
        itemType={itemType}
        slug={slug}
        onOpen={(data, label) => {
          setDraft({ ...structuredClone(data), curriculum: data.curriculum ?? curriculum });
          setDirty(true);
          setSelected(null);
          setMessage(`Abierta la versión «${label}». No cambia nada hasta que publiques o guardes el borrador.`);
          window.scrollTo({ top: 0 });
        }}
      />
    </AdminShell>
  );
}

/** Descripción opcional de una etapa, módulo o unidad; plegada para no alargar el árbol. */
function DescriptionField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <details className="mt-1 text-xs">
      <summary className="flex min-h-11 cursor-pointer items-center text-muted-foreground">
        {value ? `${label} ✓` : `${label} (opcional)`}
      </summary>
      <Textarea
        aria-label={label}
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm"
      />
    </details>
  );
}

function setDescription(target: { description?: string }, value: string) {
  if (value.trim()) target.description = value;
  else delete target.description;
}
