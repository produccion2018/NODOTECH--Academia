import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { db } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import { slugify, useBlogCategories, type BlogRow } from "@/lib/blog";
import { publicFileUrl, uploadFile } from "@/lib/files";

export const Route = createFileRoute("/admin/blog")({
  head: () => ({
    meta: [{ title: "Blog | Panel NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: BlogAdmin,
});

type Draft = {
  id: string | null;
  slug: string;
  title: string;
  excerpt: string;
  category_slug: string;
  content: string;
  image_url: string;
  image_alt: string;
  author_label: string;
  read_minutes: number;
  publish_at: string; // valor de <input type="datetime-local">, hora local
  status: BlogRow["status"];
};

const empty: Draft = {
  id: null,
  slug: "",
  title: "",
  excerpt: "",
  category_slug: "",
  content: "",
  image_url: "",
  image_alt: "",
  author_label: "Equipo NODOTECH",
  read_minutes: 5,
  publish_at: "",
  status: "draft",
};

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function stateOf(r: Pick<BlogRow, "status" | "publish_at">) {
  if (r.status === "archived") return "Archivado";
  if (r.status === "draft") return "Borrador";
  return r.publish_at && new Date(r.publish_at) > new Date() ? "Programado" : "Publicado";
}

/** Blog administrable: solo propietarios con doble factor; la base lo exige y registra cada cambio. */
function BlogAdmin() {
  const queryClient = useQueryClient();
  const categories = useBlogCategories();
  const posts = useQuery({
    queryKey: ["admin-blog"],
    queryFn: async () => {
      const { data, error } = await db
        .from("blog_posts")
        .select("*")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return data as BlogRow[];
    },
  });
  const [filter, setFilter] = useState<"activos" | "archivados">("activos");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [message, setMessage] = useState("");

  const rows = (posts.data ?? []).filter((p) =>
    filter === "archivados" ? p.status === "archived" : p.status !== "archived",
  );
  const columns: Column<BlogRow>[] = [
    { key: "titulo", header: "Artículo", primary: true, cell: (p) => p.title },
    { key: "estado", header: "Estado", cell: (p) => stateOf(p) },
    {
      key: "fecha",
      header: "Fecha de publicación",
      cell: (p) =>
        p.publish_at
          ? new Date(p.publish_at).toLocaleString("es-CO", {
              dateStyle: "medium",
              timeStyle: "short",
            })
          : "—",
    },
    {
      key: "acciones",
      header: "Acciones",
      cell: (p) => (
        <Button
          variant="outline"
          size="sm"
          className="min-h-11"
          onClick={() => {
            setMessage("");
            setDraft({
              id: p.id,
              slug: p.slug,
              title: p.title,
              excerpt: p.excerpt,
              category_slug: p.category_slug ?? "",
              content: p.content,
              image_url: p.image_url ?? "",
              image_alt: p.image_alt,
              author_label: p.author_label,
              read_minutes: p.read_minutes,
              publish_at: toLocalInput(p.publish_at),
              status: p.status,
            });
          }}
        >
          Editar
        </Button>
      ),
    },
  ];

  async function refresh(text: string) {
    setMessage(text);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["admin-blog"] }),
      queryClient.invalidateQueries({ queryKey: ["blog-public"] }),
      queryClient.invalidateQueries({ queryKey: ["blog-categories"] }),
    ]);
  }

  return (
    <AdminShell title="Blog">
      <div className="mb-4 flex flex-wrap gap-2">
        <Button
          className="min-h-11"
          onClick={() => {
            setMessage("");
            setDraft({ ...empty });
          }}
        >
          Nuevo artículo
        </Button>
        <Button
          variant={filter === "activos" ? "secondary" : "outline"}
          className="min-h-11"
          onClick={() => setFilter("activos")}
        >
          Publicados y borradores
        </Button>
        <Button
          variant={filter === "archivados" ? "secondary" : "outline"}
          className="min-h-11"
          onClick={() => setFilter("archivados")}
        >
          Archivados
        </Button>
      </div>
      {message && (
        <p role="status" className="mb-4 text-sm font-semibold text-foreground">
          {message}
        </p>
      )}
      {posts.error ? (
        <p className="text-sm text-destructive">{describeDbError(posts.error)}</p>
      ) : posts.isLoading ? (
        <p className="text-sm text-muted-foreground">Cargando…</p>
      ) : (
        <ResponsiveTable
          caption="Artículos del blog"
          rows={rows}
          columns={columns}
          rowKey={(p) => p.id}
        />
      )}

      {draft && (
        <Editor
          key={draft.id ?? "nuevo"}
          initial={draft}
          categories={categories.data ?? []}
          onClose={() => setDraft(null)}
          onSaved={async (text, keepOpen) => {
            if (!keepOpen) setDraft(null);
            await refresh(text);
          }}
        />
      )}

      <CategoryForm onSaved={refresh} />
    </AdminShell>
  );
}

function Editor({
  initial,
  categories,
  onClose,
  onSaved,
}: {
  initial: Draft;
  categories: { slug: string; name: string }[];
  onClose: () => void;
  onSaved: (text: string, keepOpen?: boolean) => Promise<void>;
}) {
  const [d, setD] = useState<Draft>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  useEffect(() => {
    if (!slugTouched) setD((prev) => ({ ...prev, slug: slugify(prev.title) }));
  }, [d.title, slugTouched]);

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((prev) => ({ ...prev, [k]: v }));

  async function save(status: Draft["status"], label: string) {
    setError("");
    if (d.title.trim().length < 3) return setError("Escribe un título de al menos 3 letras.");
    if (!/^[a-z0-9-]+$/.test(d.slug))
      return setError("La dirección solo admite letras sin tilde, números y guiones.");
    if (status === "published" && !d.content.trim())
      return setError("Escribe el contenido antes de publicar.");
    if (d.image_url && !d.image_alt.trim())
      return setError("Describe la imagen para personas que usan lector de pantalla.");
    setBusy(true);
    const publishAt = d.publish_at
      ? new Date(d.publish_at).toISOString()
      : new Date().toISOString();
    const values = {
      slug: d.slug,
      title: d.title.trim(),
      excerpt: d.excerpt.trim(),
      category_slug: d.category_slug || null,
      content: d.content,
      image_url: d.image_url.trim() || null,
      image_alt: d.image_alt.trim(),
      author_label: d.author_label.trim() || "Equipo NODOTECH",
      read_minutes: Math.min(120, Math.max(1, Math.round(d.read_minutes) || 1)),
      publish_at: publishAt,
      status,
    };
    const result = d.id
      ? await db.from("blog_posts").update(values).eq("id", d.id).select("id").single()
      : await db.from("blog_posts").insert(values).select("id").single();
    setBusy(false);
    if (result.error) return setError(describeDbError(result.error));
    await onSaved(label);
  }

  async function remove() {
    if (!d.id) return;
    setBusy(true);
    const { error: e, count } = await db
      .from("blog_posts")
      .delete({ count: "exact" })
      .eq("id", d.id);
    setBusy(false);
    if (e) return setError(describeDbError(e));
    if (!count) return setError("No se eliminó. Un artículo publicado se archiva primero.");
    await onSaved("Artículo eliminado.");
  }

  async function upload(file: File) {
    setError("");
    setBusy(true);
    try {
      const stored = await uploadFile(
        "academic-resources",
        `blog/${Date.now()}-${file.name}`,
        file,
      );
      set("image_url", publicFileUrl("academic-resources", stored));
    } catch (e) {
      setError(describeDbError(e));
    } finally {
      setBusy(false);
    }
  }

  const future = d.publish_at && new Date(d.publish_at) > new Date();
  return (
    <section
      aria-label="Editor del artículo"
      className="mt-8 rounded-2xl border bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-foreground">
          {d.id ? "Editar artículo" : "Nuevo artículo"}
        </h2>
        {d.id && (
          <span className="text-sm text-muted-foreground">
            Estado:{" "}
            {stateOf({
              status: d.status,
              publish_at: initial.publish_at ? new Date(initial.publish_at).toISOString() : null,
            })}
          </span>
        )}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1 sm:col-span-2">
          <Label htmlFor="b-title">Título</Label>
          <Input
            id="b-title"
            value={d.title}
            onChange={(e) => set("title", e.target.value)}
            className="min-h-11"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="b-slug">Dirección (/blog/…)</Label>
          <Input
            id="b-slug"
            value={d.slug}
            onChange={(e) => {
              setSlugTouched(true);
              set("slug", slugify(e.target.value));
            }}
            className="min-h-11"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="b-cat">Categoría</Label>
          <select
            id="b-cat"
            value={d.category_slug}
            onChange={(e) => set("category_slug", e.target.value)}
            className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Sin categoría</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1 sm:col-span-2">
          <Label htmlFor="b-excerpt">Resumen</Label>
          <Textarea
            id="b-excerpt"
            rows={2}
            value={d.excerpt}
            onChange={(e) => set("excerpt", e.target.value)}
          />
        </div>
        <div className="space-y-1 sm:col-span-2">
          <Label htmlFor="b-content">Contenido (deja una línea en blanco entre párrafos)</Label>
          <Textarea
            id="b-content"
            rows={10}
            value={d.content}
            onChange={(e) => set("content", e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="b-image-file">Subir imagen (JPG, PNG o WEBP, hasta 4 MB)</Label>
          <Input
            id="b-image-file"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            disabled={busy}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void upload(f);
            }}
            className="min-h-11"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="b-image-url">O dirección de la imagen</Label>
          <Input
            id="b-image-url"
            type="url"
            value={d.image_url}
            onChange={(e) => set("image_url", e.target.value)}
            className="min-h-11"
          />
        </div>
        {d.image_url && (
          <div className="sm:col-span-2">
            <img
              src={d.image_url}
              alt={d.image_alt}
              className="max-h-48 rounded-lg border object-cover"
            />
          </div>
        )}
        <div className="space-y-1 sm:col-span-2">
          <Label htmlFor="b-image-alt">Descripción de la imagen</Label>
          <Input
            id="b-image-alt"
            value={d.image_alt}
            onChange={(e) => set("image_alt", e.target.value)}
            className="min-h-11"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="b-author">Autor que se muestra</Label>
          <Input
            id="b-author"
            value={d.author_label}
            onChange={(e) => set("author_label", e.target.value)}
            className="min-h-11"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="b-minutes">Minutos de lectura</Label>
          <Input
            id="b-minutes"
            type="number"
            min={1}
            max={120}
            value={d.read_minutes}
            onChange={(e) => set("read_minutes", Number(e.target.value))}
            className="min-h-11"
          />
        </div>
        <div className="space-y-1 sm:col-span-2">
          <Label htmlFor="b-when">Fecha y hora de publicación (vacío = ahora)</Label>
          <Input
            id="b-when"
            type="datetime-local"
            value={d.publish_at}
            onChange={(e) => set("publish_at", e.target.value)}
            className="min-h-11 sm:max-w-xs"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button
          className="min-h-11"
          disabled={busy}
          onClick={() =>
            void save("published", future ? "Artículo programado." : "Artículo publicado.")
          }
        >
          {future ? "Programar publicación" : "Publicar"}
        </Button>
        <Button
          variant="outline"
          className="min-h-11"
          disabled={busy}
          onClick={() =>
            void save(
              "draft",
              d.status === "published"
                ? "Artículo despublicado (quedó como borrador)."
                : "Borrador guardado.",
            )
          }
        >
          {d.status === "published" ? "Despublicar" : "Guardar borrador"}
        </Button>
        {d.id && d.status !== "archived" && (
          <Button
            variant="outline"
            className="min-h-11"
            disabled={busy}
            onClick={() => void save("archived", "Artículo archivado.")}
          >
            Archivar
          </Button>
        )}
        {d.id &&
          d.status !== "published" &&
          (confirmDelete ? (
            <Button
              variant="destructive"
              className="min-h-11"
              disabled={busy}
              onClick={() => void remove()}
            >
              Sí, eliminar para siempre
            </Button>
          ) : (
            <Button
              variant="outline"
              className="min-h-11 text-destructive"
              disabled={busy}
              onClick={() => setConfirmDelete(true)}
            >
              Eliminar
            </Button>
          ))}
        <Button variant="ghost" className="min-h-11" onClick={onClose}>
          Cerrar
        </Button>
      </div>
      {d.status === "published" && d.id && (
        <p className="mt-2 text-xs text-muted-foreground">
          Un artículo publicado no se elimina: primero despublícalo o archívalo.
        </p>
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </section>
  );
}

function CategoryForm({ onSaved }: { onSaved: (text: string) => Promise<void> }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  async function create() {
    setError("");
    const slug = slugify(name);
    if (name.trim().length < 2 || !slug) return setError("Escribe un nombre de al menos 2 letras.");
    const { error: e } = await db.from("blog_categories").insert({ slug, name: name.trim() });
    if (e) return setError(describeDbError(e));
    setName("");
    await onSaved(`Categoría «${name.trim()}» creada.`);
  }
  return (
    <section aria-label="Categorías" className="mt-8 rounded-2xl border bg-card p-5 sm:p-6">
      <h2 className="font-bold text-foreground">Nueva categoría</h2>
      <div className="mt-3 flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1 space-y-1">
          <Label htmlFor="cat-name">Nombre</Label>
          <Input
            id="cat-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-h-11"
          />
        </div>
        <Button className="min-h-11" onClick={() => void create()}>
          Crear categoría
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </section>
  );
}
