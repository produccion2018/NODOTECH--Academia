import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { db, usesNeon } from "@/integrations/db/client";
import { describeDbError, useContentOverrides } from "@/lib/admin";
import { uploadFile } from "@/lib/files";
import {
  OFFICE_TYPES,
  formatSize,
  kindLabel,
  libraryUrl,
  useLibrary,
  type LibraryFile,
} from "@/lib/library";

export const Route = createFileRoute("/admin/biblioteca")({
  head: () => ({
    meta: [{ title: "Biblioteca | Panel NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: LibraryAdmin,
});

const ACCEPT = ["application/pdf", "image/jpeg", "image/png", "image/webp", ...OFFICE_TYPES].join(
  ",",
);

/**
 * Biblioteca de materiales: PDF, imágenes y documentos subidos por los propietarios, organizados por
 * carpeta. Cada archivo puede ser abierto (cualquiera con el enlace) o solo para estudiantes con
 * inscripción aprobada; la base aplica esa regla al abrirlo. Se asocian a las clases desde la pestaña
 * «Recursos» del editor de clase.
 */
function LibraryAdmin() {
  const queryClient = useQueryClient();
  const files = useLibrary();
  const overrides = useContentOverrides();
  const [folder, setFolder] = useState("General");
  const [privateUpload, setPrivateUpload] = useState(false);
  const [filter, setFilter] = useState("todas");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<LibraryFile | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const folders = useMemo(
    () => [...new Set((files.data ?? []).map((f) => f.folder))].sort(),
    [files.data],
  );

  /** Dónde se usa cada archivo: carreras, cursos o clases guardadas en el panel que lo enlazan. */
  const usage = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const row of overrides.data ?? []) {
      const text = JSON.stringify(row.data);
      for (const f of files.data ?? []) {
        if (text.includes(libraryUrl(f.id))) {
          map.set(f.id, [...(map.get(f.id) ?? []), row.data.title ?? row.item_slug]);
        }
      }
    }
    return map;
  }, [overrides.data, files.data]);

  const visible = (files.data ?? []).filter(
    (f) =>
      (filter === "todas" || f.folder === filter) &&
      f.file_name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  async function onUpload(list: FileList | null) {
    if (!list?.length) return;
    setBusy(true);
    setMessage("");
    let ok = 0;
    const errors: string[] = [];
    for (const file of Array.from(list)) {
      try {
        const stored = await uploadFile("academic-resources", file.name, file);
        const id = stored.replace(/^neon:/, "");
        const target = folder.trim() || "General";
        if (target !== "General" || privateUpload) {
          const { error } = await db.rpc("update_library_file", {
            _id: id,
            _file_name: file.name.slice(0, 200),
            _folder: target,
            _private: privateUpload,
          });
          if (error) throw error;
        }
        ok += 1;
      } catch (error) {
        errors.push(`${file.name}: ${describeDbError(error)}`);
      }
    }
    await queryClient.invalidateQueries({ queryKey: ["library"] });
    setMessage(
      [ok ? `${ok} archivo(s) subido(s) a la biblioteca.` : "", ...errors]
        .filter(Boolean)
        .join(" "),
    );
    setBusy(false);
  }

  async function onSaveEdit() {
    if (!editing) return;
    setBusy(true);
    const { error } = await db.rpc("update_library_file", {
      _id: editing.id,
      _file_name: editing.file_name,
      _folder: editing.folder,
      _private: editing.private,
    });
    setBusy(false);
    if (error) {
      setMessage(`No se pudo guardar: ${describeDbError(error)}`);
      return;
    }
    setEditing(null);
    setMessage("Cambios guardados.");
    await queryClient.invalidateQueries({ queryKey: ["library"] });
  }

  async function copyLink(f: LibraryFile) {
    const url = `${window.location.origin}${libraryUrl(f.id)}`;
    try {
      await navigator.clipboard.writeText(url);
      setMessage(`Enlace copiado: ${url}`);
    } catch {
      setMessage(`Enlace: ${url}`);
    }
  }

  const columns: Column<LibraryFile>[] = [
    { key: "nombre", header: "Archivo", primary: true, cell: (f) => f.file_name },
    {
      key: "tipo",
      header: "Tipo",
      cell: (f) => `${kindLabel(f.mime_type)} · ${formatSize(f.size_bytes)}`,
    },
    { key: "carpeta", header: "Carpeta", cell: (f) => f.folder },
    {
      key: "acceso",
      header: "Acceso",
      cell: (f) => (f.private ? "Solo estudiantes aprobados" : "Abierto con el enlace"),
    },
    {
      key: "uso",
      header: "Usado en",
      cell: (f) => usage.get(f.id)?.join(", ") ?? "Sin asociar",
    },
    {
      key: "acciones",
      header: "Acciones",
      cell: (f) => (
        <span className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm" className="min-h-11">
            <a href={libraryUrl(f.id)} target="_blank" rel="noreferrer">
              Abrir
            </a>
          </Button>
          <Button variant="outline" size="sm" className="min-h-11" onClick={() => void copyLink(f)}>
            Copiar enlace
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="min-h-11"
            onClick={() => setEditing({ ...f })}
          >
            Editar
          </Button>
        </span>
      ),
    },
  ];

  return (
    <AdminShell title="Biblioteca de materiales">
      {!usesNeon ? (
        <p className="text-sm text-muted-foreground">
          La biblioteca necesita la base de datos de NODOTECH configurada.
        </p>
      ) : (
        <>
          <section
            aria-label="Subir archivos"
            className="grid gap-4 rounded-xl border border-border bg-card p-5 md:grid-cols-3"
          >
            <div className="grid gap-2">
              <Label htmlFor="lib-folder">Carpeta</Label>
              <Input
                id="lib-folder"
                className="h-11"
                list="lib-folders"
                value={folder}
                onChange={(e) => setFolder(e.target.value)}
              />
              <datalist id="lib-folders">
                {folders.map((f) => (
                  <option key={f} value={f} />
                ))}
              </datalist>
            </div>
            <label className="flex min-h-11 items-center gap-2 self-end text-sm font-semibold">
              <input
                type="checkbox"
                className="size-5"
                checked={privateUpload}
                onChange={(e) => setPrivateUpload(e.target.checked)}
              />
              Solo para estudiantes aprobados
            </label>
            <label className="inline-flex min-h-11 cursor-pointer items-center justify-center self-end rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90">
              {busy ? "Subiendo…" : "Subir archivos"}
              <input
                id="lib-upload"
                type="file"
                multiple
                accept={ACCEPT}
                className="sr-only"
                disabled={busy}
                onChange={(e) => {
                  void onUpload(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
            <p className="text-xs text-muted-foreground md:col-span-3">
              PDF, imágenes (JPG, PNG, WEBP) y documentos Word, Excel o PowerPoint, hasta 4 MB cada
              uno. Para asociarlos a una clase: Gestión académica → la clase → pestaña «Recursos» →
              «Elegir de la biblioteca». Los videos se cargan en cada clase (enlace del video real).
            </p>
          </section>

          {message && (
            <p role="status" className="mt-4 text-sm font-semibold text-foreground">
              {message}
            </p>
          )}

          {editing && (
            <section
              aria-label="Editar archivo"
              className="mt-6 grid gap-4 rounded-xl border border-teal/40 bg-card p-5 md:grid-cols-3"
            >
              <div className="grid gap-2">
                <Label htmlFor="lib-edit-name">Nombre</Label>
                <Input
                  id="lib-edit-name"
                  className="h-11"
                  value={editing.file_name}
                  onChange={(e) => setEditing({ ...editing, file_name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lib-edit-folder">Carpeta</Label>
                <Input
                  id="lib-edit-folder"
                  className="h-11"
                  list="lib-folders"
                  value={editing.folder}
                  onChange={(e) => setEditing({ ...editing, folder: e.target.value })}
                />
              </div>
              <label className="flex min-h-11 items-center gap-2 self-end text-sm font-semibold">
                <input
                  type="checkbox"
                  className="size-5"
                  checked={editing.private}
                  onChange={(e) => setEditing({ ...editing, private: e.target.checked })}
                />
                Solo para estudiantes aprobados
              </label>
              <div className="flex gap-2 md:col-span-3">
                <Button className="min-h-11" disabled={busy} onClick={() => void onSaveEdit()}>
                  Guardar
                </Button>
                <Button variant="ghost" className="min-h-11" onClick={() => setEditing(null)}>
                  Cancelar
                </Button>
              </div>
            </section>
          )}

          <div className="mt-6 flex flex-wrap items-end gap-3">
            <div className="grid gap-2">
              <Label htmlFor="lib-filter">Carpeta</Label>
              <select
                id="lib-filter"
                className="h-11 rounded-md border border-input bg-background px-3 text-sm"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="todas">Todas ({files.data?.length ?? 0})</option>
                {folders.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="lib-search">Buscar</Label>
              <Input
                id="lib-search"
                className="h-11"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-4">
            {files.error ? (
              <p className="rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm">
                {describeDbError(files.error)}
              </p>
            ) : files.isLoading ? (
              <p className="text-sm text-muted-foreground">Cargando biblioteca…</p>
            ) : visible.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {files.data?.length
                  ? "Ningún archivo coincide."
                  : "Todavía no hay archivos en la biblioteca."}
              </p>
            ) : (
              <ResponsiveTable
                caption="Archivos de la biblioteca"
                rows={visible}
                columns={columns}
                rowKey={(f) => f.id}
              />
            )}
          </div>
        </>
      )}
    </AdminShell>
  );
}
