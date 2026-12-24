import { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Trash2, Upload } from "lucide-react";
import { MaterialFile } from "@/components/academic/MaterialFile";
import { FormField } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { db } from "@/integrations/db/client";
import { errorMessage } from "@/lib/admin";
import {
  KIND_LABEL,
  MATERIAL_ACCEPT,
  materialMime,
  uploadMaterialFile,
  useClassMaterials,
  type ClassMaterial,
  type MaterialKind,
} from "@/lib/class-materials";
import { formatSize } from "@/lib/library";

const selectClass = "h-11 w-full rounded-md border border-input bg-background px-3 text-sm";
const KINDS = Object.keys(KIND_LABEL) as MaterialKind[];

/** Tipo sugerido según el archivo: un PDF son diapositivas; un PowerPoint, la presentación. */
function suggestedKind(file: File): MaterialKind {
  const mime = materialMime(file) ?? "";
  if (mime === "application/pdf") return "diapositivas";
  if (mime.includes("powerpoint") || mime.includes("presentationml")) return "presentacion";
  return "complementario";
}

/**
 * Diapositivas y material de una clase. Cada acción se guarda en la base al momento
 * (no depende del botón Guardar del temario) y queda en la auditoría.
 */
export function ClassMaterialsManager({
  itemType,
  itemSlug,
  classId,
}: {
  itemType: "program" | "course";
  itemSlug: string;
  classId: string;
}) {
  const qc = useQueryClient();
  const { data, isLoading, error } = useClassMaterials(itemType, itemSlug, classId);
  const list = data ?? [];
  const [file, setFile] = useState<File | null>(null);
  const [kind, setKind] = useState<MaterialKind>("diapositivas");
  const [title, setTitle] = useState("");
  const [publish, setPublish] = useState(true);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const refresh = () =>
    qc.invalidateQueries({ queryKey: ["class-materials", itemType, itemSlug, classId] });

  async function upload() {
    if (!file) return;
    setBusy(true);
    setStatus("Subiendo… 0 %");
    try {
      const fileId = await uploadMaterialFile(file, itemSlug, (pct) =>
        setStatus(`Subiendo… ${pct} %`),
      );
      const { error: e } = await db.rpc("add_class_material", {
        _item_type: itemType,
        _item_slug: itemSlug,
        _class_id: classId,
        _kind: kind,
        _title: title.trim() || file.name,
        _file_id: fileId,
        _published: publish,
      });
      if (e) throw e;
      setStatus(
        publish
          ? "Material subido y publicado en el aula."
          : "Material subido. Todavía no se ve en el aula.",
      );
      setFile(null);
      setTitle("");
      if (fileRef.current) fileRef.current.value = "";
      await refresh();
    } catch (e) {
      setStatus(`No se pudo subir: ${errorMessage(e)}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6" data-materials-manager>
      <p className="text-sm text-muted-foreground">
        Sube aquí las diapositivas (PDF, PPT o PPTX), guías, documentos y ejercicios de esta clase.
        Cada cambio se guarda al momento. El estudiante solo ve lo publicado y solo si su
        inscripción en esta formación está aprobada. Si la clase es nueva, primero guarda el
        temario.
      </p>

      <fieldset className="space-y-4 rounded-md border p-4">
        <legend className="px-1 text-sm font-semibold">Subir un archivo</legend>
        <FormField label="Archivo (hasta 20 MB)">
          <Input
            name="mat-file"
            ref={fileRef}
            type="file"
            accept={MATERIAL_ACCEPT}
            className="min-h-11"
            onChange={(e) => {
              const f = e.target.files?.[0] ?? null;
              setFile(f);
              setStatus("");
              if (f) {
                setKind(suggestedKind(f));
                if (!title) setTitle(f.name.replace(/\.[^.]+$/, ""));
              }
            }}
          />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Tipo de material">
            <select
              name="mat-kind"
              className={selectClass}
              value={kind}
              onChange={(e) => setKind(e.target.value as MaterialKind)}
            >
              {KINDS.map((k) => (
                <option key={k} value={k}>
                  {KIND_LABEL[k]}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Nombre que verá el estudiante">
            <Input
              name="mat-title"
              value={title}
              maxLength={200}
              onChange={(e) => setTitle(e.target.value)}
            />
          </FormField>
        </div>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input
            id="mat-publish"
            type="checkbox"
            className="size-5"
            checked={publish}
            onChange={(e) => setPublish(e.target.checked)}
          />
          Publicar en el aula al subirlo
        </label>
        <Button
          id="mat-upload"
          type="button"
          className="min-h-11"
          disabled={!file || busy}
          onClick={upload}
        >
          <Upload className="size-4" aria-hidden /> Subir material
        </Button>
        {!file && (
          <p className="text-xs text-muted-foreground">Elige un archivo para poder subirlo.</p>
        )}
        {status && (
          <p role="status" className="text-sm" data-material-status>
            {status}
          </p>
        )}
      </fieldset>

      <section aria-labelledby="mat-list" className="space-y-3">
        <h3 id="mat-list" className="font-semibold">
          Material de esta clase
        </h3>
        {isLoading && <p className="text-sm text-muted-foreground">Cargando…</p>}
        {error && (
          <p className="text-sm text-destructive">
            No se pudo leer el material: {errorMessage(error)}
          </p>
        )}
        {!isLoading && !error && !list.length && (
          <p className="text-sm text-muted-foreground">Esta clase todavía no tiene archivos.</p>
        )}
        <ol className="space-y-3">
          {list.map((m, i) => (
            <MaterialRow
              key={m.id}
              m={m}
              index={i}
              list={list}
              itemSlug={itemSlug}
              onChanged={refresh}
            />
          ))}
        </ol>
      </section>
    </div>
  );
}

function MaterialRow({
  m,
  index,
  list,
  itemSlug,
  onChanged,
}: {
  m: ClassMaterial;
  index: number;
  list: ClassMaterial[];
  itemSlug: string;
  onChanged: () => Promise<unknown>;
}) {
  const [name, setName] = useState(m.title);
  const [kind, setKind] = useState<MaterialKind>(m.kind);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const replaceRef = useRef<HTMLInputElement>(null);

  async function run(label: string, fn: () => Promise<void>) {
    setBusy(true);
    setMessage(`${label}…`);
    try {
      await fn();
      await onChanged();
      setMessage("");
    } catch (e) {
      setMessage(`No se pudo: ${errorMessage(e)}`);
    } finally {
      setBusy(false);
    }
  }
  const update = async (patch: {
    _title?: string | null;
    _kind?: string | null;
    _published?: boolean | null;
    _position?: number | null;
    _new_file_id?: string | null;
  }) => {
    const { error } = await db.rpc("update_class_material", {
      _id: m.id,
      _title: null,
      _kind: null,
      _published: null,
      _position: null,
      _new_file_id: null,
      ...patch,
    });
    if (error) throw error;
  };
  const move = (to: number) =>
    run("Cambiando el orden", async () => {
      const other = list[to];
      if (!other) return;
      const { error: e1 } = await db.rpc("update_class_material", {
        _id: other.id,
        _title: null,
        _kind: null,
        _published: null,
        _position: index,
        _new_file_id: null,
      });
      if (e1) throw e1;
      await update({ _position: to });
      // Las demás quedan numeradas en orden, por si había posiciones repetidas.
    });

  return (
    <li className="space-y-3 rounded-md border p-4" data-material-row={m.title}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-medium">
            {index + 1}. {m.title}
          </p>
          <p className="text-xs text-muted-foreground">
            {KIND_LABEL[m.kind]} · {m.file_name} · {formatSize(m.size_bytes)} · subido el{" "}
            {new Date(m.created_at).toLocaleDateString("es-CO")}
          </p>
        </div>
        <span
          data-material-state
          className={
            m.published
              ? "rounded-full bg-teal/15 px-3 py-1 text-xs font-semibold text-teal"
              : "rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground"
          }
        >
          {m.published
            ? `Publicado${m.published_at ? ` el ${new Date(m.published_at).toLocaleDateString("es-CO")}` : ""}`
            : "Sin publicar"}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          disabled={busy}
          onClick={() =>
            run(m.published ? "Despublicando" : "Publicando", () =>
              update({ _published: !m.published }),
            )
          }
        >
          {m.published ? "Despublicar" : "Publicar"}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          aria-label="Subir en el orden"
          disabled={busy || index === 0}
          onClick={() => move(index - 1)}
        >
          <ArrowUp className="size-4" aria-hidden />
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          aria-label="Bajar en el orden"
          disabled={busy || index === list.length - 1}
          onClick={() => move(index + 1)}
        >
          <ArrowDown className="size-4" aria-hidden />
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          disabled={busy}
          onClick={() => replaceRef.current?.click()}
        >
          Reemplazar archivo
        </Button>
        <input
          ref={replaceRef}
          type="file"
          accept={MATERIAL_ACCEPT}
          className="sr-only"
          aria-label={`Nuevo archivo para ${m.title}`}
          data-material-replace
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            void run("Subiendo el archivo nuevo", async () => {
              const id = await uploadMaterialFile(f, itemSlug, (pct) =>
                setMessage(`Subiendo el archivo nuevo… ${pct} %`),
              );
              await update({ _new_file_id: id });
            });
          }}
        />
        {!confirmDelete ? (
          <Button
            type="button"
            variant="outline"
            className="min-h-11 text-destructive"
            disabled={busy}
            onClick={() => setConfirmDelete(true)}
          >
            <Trash2 className="size-4" aria-hidden /> Eliminar
          </Button>
        ) : (
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-sm">¿Eliminar este material y su archivo?</span>
            <Button
              type="button"
              variant="destructive"
              className="min-h-11"
              disabled={busy}
              onClick={() =>
                run("Eliminando", async () => {
                  const { error } = await db.rpc("delete_class_material", { _id: m.id });
                  if (error) throw error;
                })
              }
            >
              Sí, eliminar
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="min-h-11"
              onClick={() => setConfirmDelete(false)}
            >
              Cancelar
            </Button>
          </span>
        )}
      </div>

      <div className="grid gap-2 sm:grid-cols-[1fr_14rem_auto] sm:items-end">
        <FormField label="Nombre">
          <Input
            name="mat-name"
            value={name}
            maxLength={200}
            onChange={(e) => setName(e.target.value)}
          />
        </FormField>
        <FormField label="Tipo">
          <select
            name="mat-row-kind"
            className={selectClass}
            value={kind}
            onChange={(e) => setKind(e.target.value as MaterialKind)}
          >
            {KINDS.map((k) => (
              <option key={k} value={k}>
                {KIND_LABEL[k]}
              </option>
            ))}
          </select>
        </FormField>
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          disabled={busy || !name.trim() || (name.trim() === m.title && kind === m.kind)}
          onClick={() => run("Guardando", () => update({ _title: name.trim(), _kind: kind }))}
        >
          Guardar cambios
        </Button>
      </div>

      {message && (
        <p role="status" className="text-sm">
          {message}
        </p>
      )}
      <MaterialFile key={m.file_id} material={m} />
    </li>
  );
}
