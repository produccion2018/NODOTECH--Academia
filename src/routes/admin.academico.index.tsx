import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ConfirmAction,
  FormField,
  ResponsiveTable,
  StatusBadge,
  type Column,
} from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { allCourses, allPrograms } from "@/data/catalog";
import { slugify } from "@/data/curricula/build";
import {
  describeDbError,
  useContentOverrides,
  useDeleteContent,
  useSaveContent,
  syncEvaluationKeys,
  type ContentRow,
} from "@/lib/admin";
import { findOverride, resolveItem } from "@/lib/content-overrides";
import { getLearningPath } from "@/lib/learning-path";
import { useStaff } from "@/lib/staff";

export const Route = createFileRoute("/admin/academico/")({
  head: () => ({
    meta: [{ title: "Gestión académica | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: AcademicAdmin,
});

type Item = {
  type: "program" | "course";
  slug: string;
  title: string;
  published: boolean;
  archived: boolean;
  edited: boolean;
  isNew: boolean;
};

function AcademicAdmin() {
  const { isOwner, loading } = useStaff();
  if (loading) return <AdminShell title="Gestión académica">{null}</AdminShell>;
  return isOwner ? <OwnerAcademicAdmin /> : <TeacherAcademicAdmin />;
}

/** Vista del docente: solo sus carreras y cursos. Edita el temario; lo demás es del propietario. */
function TeacherAcademicAdmin() {
  const { areas } = useStaff();
  const overrides = useContentOverrides();
  return (
    <AdminShell title="Gestión académica">
      <p className="mb-4 max-w-2xl text-sm text-muted-foreground">
        Aquí editas las clases de tus carreras y cursos: diapositivas, video, actividad, evaluación y
        recursos. El nombre, la ficha y si está publicado los maneja el propietario.
      </p>
      {areas.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          Todavía no tienes carreras ni cursos asignados.
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card" data-teacher-items>
          {areas.map((a) => {
            const type = a.type;
            const resolved = resolveItem(type, a.slug, overrides.data);
            return (
              <li key={`${type}:${a.slug}`} className="flex flex-wrap items-center gap-3 p-4">
                <span className="flex-1 text-sm font-semibold">
                  {resolved?.title ?? a.slug}
                  <span className="ml-2 font-normal text-muted-foreground">
                    {type === "course" ? "Curso" : "Carrera"}
                  </span>
                </span>
                <Button asChild size="sm" className="min-h-11">
                  <Link to="/admin/academico/$type/$slug" params={{ type, slug: a.slug }}>
                    Editar clases
                  </Link>
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </AdminShell>
  );
}

function OwnerAcademicAdmin() {
  const overrides = useContentOverrides();
  const save = useSaveContent();
  const remove = useDeleteContent();
  const [message, setMessage] = useState("");
  const [newType, setNewType] = useState<"program" | "course">("program");
  const [newTitle, setNewTitle] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const rows = overrides.data;

  const keys = [
    ...allPrograms.map((p) => ["program", p.slug] as const),
    ...allCourses.map((c) => ["course", c.slug] as const),
    ...(rows ?? []).map((r) => [r.item_type, r.item_slug] as const),
  ];
  const seen = new Set<string>();
  const items: Item[] = [];
  for (const [type, slug] of keys) {
    if (seen.has(`${type}:${slug}`)) continue;
    seen.add(`${type}:${slug}`);
    const resolved = resolveItem(type, slug, rows);
    if (!resolved) continue;
    items.push({
      type,
      slug,
      title: resolved.title,
      published: resolved.published,
      archived: Boolean(findOverride(rows, type, slug)?.data.archived),
      isNew: resolved.isNew,
      edited: Boolean(rows?.some((r) => r.item_type === type && r.item_slug === slug)),
    });
  }
  items.sort((a, b) => Number(b.published) - Number(a.published) || a.type.localeCompare(b.type));
  const archivedCount = items.filter((i) => i.archived).length;
  const listed = items.filter((i) => i.archived === showArchived);

  /** Copia a la base la clave de respuestas de las evaluaciones que vienen en el catálogo, para que la base pueda corregirlas. */
  async function enableCatalogEvaluations() {
    let total = 0;
    for (const item of items.filter((i) => i.published && !i.isNew)) {
      const path = getLearningPath(item.type, item.slug, findOverride(rows, item.type, item.slug)?.data.curriculum);
      if (path) total += await syncEvaluationKeys(item.slug, path.classes);
    }
    return total;
  }

  async function run(task: () => Promise<void>, ok: string) {
    setMessage("");
    try {
      await task();
      if (ok) setMessage(ok);
    } catch (error) {
      setMessage(`No se pudo guardar: ${describeDbError(error)}`);
    }
  }

  function togglePublished(item: Item) {
    const current = rows?.find((r) => r.item_type === item.type && r.item_slug === item.slug);
    const row: Omit<ContentRow, "updated_at"> = {
      item_type: item.type,
      item_slug: item.slug,
      published: !item.published,
      data: current?.data ?? {},
    };
    return run(
      () => save(row, item.published ? "despublicar" : "publicar"),
      `${item.title}: ${item.published ? "despublicado" : "publicado"}.`,
    );
  }

  /** Archivar despublica y oculta; desarchivar lo deja como borrador. Los inscritos conservan su acceso al aula. */
  function toggleArchived(item: Item) {
    const current = rows?.find((r) => r.item_type === item.type && r.item_slug === item.slug);
    const row: Omit<ContentRow, "updated_at"> = {
      item_type: item.type,
      item_slug: item.slug,
      published: false,
      data: { ...(current?.data ?? {}), archived: !item.archived },
    };
    return run(
      () => save(row, item.archived ? "desarchivar" : "archivar"),
      `${item.title}: ${item.archived ? "sacado del archivo (queda en borrador)" : "archivado"}.`,
    );
  }

  function create(event: React.FormEvent) {
    event.preventDefault();
    const slug = slugify(newTitle);
    if (!slug) return;
    const row: Omit<ContentRow, "updated_at"> = {
      item_type: newType,
      item_slug: slug,
      published: false,
      data: {
        title: newTitle.trim(),
        curriculum: {
          programSlug: slug,
          proposedDuration: "A definir",
          status: "borrador",
          stages: [{ id: `${slug}-e1`, title: "Etapa 1", modules: [] }],
          finalProject: { title: "Proyecto final", steps: [] },
        },
      },
    };
    return run(
      () => save(row, "crear"),
      `Creado en borrador: ${newTitle.trim()}. Ábrelo para cargar su temario.`,
    ).then(() => setNewTitle(""));
  }

  const columns: Column<Item>[] = [
    { key: "titulo", header: "Nombre", primary: true, cell: (i) => i.title },
    { key: "tipo", header: "Tipo", cell: (i) => (i.type === "program" ? "Carrera" : "Curso") },
    {
      key: "estado",
      header: "Estado",
      cell: (i) => <StatusBadge status={i.archived ? "archivado" : i.published ? "publicado" : "borrador"} />,
    },
    {
      key: "origen",
      header: "Cambios",
      cell: (i) =>
        i.isNew ? "Creado en el panel" : i.edited ? "Editado en el panel" : "Catálogo original",
    },
    {
      key: "acciones",
      header: "Acciones",
      cell: (i) => (
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm" className="min-h-11">
            <Link to="/admin/academico/$type/$slug" params={{ type: i.type, slug: i.slug }}>
              Editar
            </Link>
          </Button>
          {!i.archived && (
            <Button
              size="sm"
              variant="outline"
              className="min-h-11"
              onClick={() => togglePublished(i)}
              disabled={Boolean(overrides.error)}
            >
              {i.published ? "Despublicar" : "Publicar"}
            </Button>
          )}
          <ConfirmAction
            trigger={
              <Button size="sm" variant="outline" className="min-h-11" disabled={Boolean(overrides.error)}>
                {i.archived ? "Sacar del archivo" : "Archivar"}
              </Button>
            }
            title={i.archived ? `¿Sacar ${i.title} del archivo?` : `¿Archivar ${i.title}?`}
            description={
              i.archived
                ? "Vuelve a la lista como borrador. Para que se vea en el sitio, publícalo después."
                : "Deja de verse en el sitio y no recibe nuevas inscripciones. No se borra nada y los estudiantes inscritos conservan su aula."
            }
            confirmLabel={i.archived ? "Sacar del archivo" : "Archivar"}
            onConfirm={() => toggleArchived(i)}
          />
          {i.edited && (
            <ConfirmAction
              trigger={
                <Button size="sm" variant="outline" className="min-h-11">
                  {i.isNew ? "Eliminar" : "Restablecer"}
                </Button>
              }
              title={i.isNew ? `¿Eliminar ${i.title}?` : `¿Restablecer ${i.title}?`}
              description={
                i.isNew
                  ? "Se borra del panel. Si tiene inscripciones, no se elimina: despublícalo."
                  : "Se descartan los cambios hechos en el panel y vuelve el temario original del catálogo."
              }
              confirmLabel={i.isNew ? "Eliminar" : "Restablecer"}
              onConfirm={() =>
                run(
                  () => remove(i.type, i.slug),
                  `${i.title}: ${i.isNew ? "eliminado" : "restablecido"}.`,
                )
              }
            />
          )}
        </div>
      ),
    },
  ];

  return (
    <AdminShell title="Gestión académica">
      {overrides.error && (
        <p className="mb-6 rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm text-foreground">
          {describeDbError(overrides.error)}
        </p>
      )}
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
        <p className="flex-1 text-sm text-muted-foreground">
          Las evaluaciones se corrigen en la base de datos. Después de cargar o cambiar evaluaciones del catálogo, habilítalas aquí para que los estudiantes puedan enviarlas.
        </p>
        <Button
          variant="outline"
          className="min-h-11"
          disabled={Boolean(overrides.error)}
          onClick={() => run(async () => setMessage(`Evaluaciones habilitadas: ${await enableCatalogEvaluations()}.`), "")}
        >
          Habilitar evaluaciones del catálogo
        </Button>
      </div>
      <form
        onSubmit={create}
        className="grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-[10rem_1fr_auto] sm:items-end"
      >
        <FormField label="Tipo">
          <select
            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
            value={newType}
            onChange={(e) => setNewType(e.target.value as "program" | "course")}
          >
            <option value="program">Carrera</option>
            <option value="course">Curso</option>
          </select>
        </FormField>
        <FormField label="Nombre" hint="Se crea como borrador, sin publicar.">
          <Input
            className="h-11"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
            minLength={3}
          />
        </FormField>
        <Button type="submit" className="min-h-11" disabled={Boolean(overrides.error)}>
          Crear
        </Button>
      </form>
      {message && (
        <p role="status" className="mt-4 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-2">
        <Button variant={showArchived ? "outline" : "secondary"} className="min-h-11" onClick={() => setShowArchived(false)}>
          Activos
        </Button>
        <Button variant={showArchived ? "secondary" : "outline"} className="min-h-11" onClick={() => setShowArchived(true)}>
          Archivados ({archivedCount})
        </Button>
      </div>
      <div className="mt-4">
        <ResponsiveTable
          caption={showArchived ? "Carreras y cursos archivados" : "Carreras y cursos"}
          rows={listed}
          columns={columns}
          rowKey={(i) => `${i.type}:${i.slug}`}
        />
      </div>
    </AdminShell>
  );
}
