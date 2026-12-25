import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { db, usesNeon } from "@/integrations/db/client";
import { describeDbError, type ContentData } from "@/lib/admin";
import { useCurrentUser } from "@/hooks/use-current-user";

export type DraftRow = { data: ContentData; saved_at: string };
type VersionRow = {
  id: string;
  kind: "publicado" | "borrador" | "eliminado";
  published: boolean | null;
  saved_at: string;
};

const when = (iso: string) =>
  new Date(iso).toLocaleString("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Bogota",
  });

/** Borrador guardado de un programa (solo propietarios con doble factor). */
export function useContentDraft(itemType: string, slug: string) {
  const qc = useQueryClient();
  const { user } = useCurrentUser();
  const key = ["content-draft", itemType, slug];
  const query = useQuery({
    queryKey: key,
    enabled: usesNeon && Boolean(user),
    queryFn: async () => {
      const { data, error } = await db
        .from("academic_content_drafts")
        .select("data, saved_at")
        .eq("item_type", itemType)
        .eq("item_slug", slug)
        .maybeSingle();
      if (error) throw error;
      return (data ?? null) as DraftRow | null;
    },
  });
  return {
    ...query,
    async save(data: ContentData) {
      if (!user) throw new Error("Sesión vencida");
      const { error } = await db.from("academic_content_drafts").upsert({
        item_type: itemType,
        item_slug: slug,
        data,
        saved_at: new Date().toISOString(),
        saved_by: user.id,
      });
      if (error) throw error;
      await qc.invalidateQueries({ queryKey: key });
      await qc.invalidateQueries({ queryKey: ["content-versions", itemType, slug] });
    },
    /** Quita el borrador. Su contenido sigue en las versiones anteriores. */
    async discard() {
      const { error } = await db
        .from("academic_content_drafts")
        .delete()
        .eq("item_type", itemType)
        .eq("item_slug", slug);
      if (error) throw error;
      await qc.invalidateQueries({ queryKey: key });
    },
  };
}

/** Versiones anteriores: cada publicación y cada borrador guardado. No se editan ni se borran. */
export function ContentVersions({
  itemType,
  slug,
  onOpen,
}: {
  itemType: string;
  slug: string;
  onOpen: (data: ContentData, label: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState("");
  const list = useQuery({
    queryKey: ["content-versions", itemType, slug],
    enabled: usesNeon && open,
    queryFn: async () => {
      const { data, error } = await db
        .from("academic_content_versions")
        .select("id, kind, published, saved_at")
        .eq("item_type", itemType)
        .eq("item_slug", slug)
        .order("saved_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      return (data ?? []) as VersionRow[];
    },
  });
  if (!usesNeon) return null;
  return (
    <section
      aria-label="Versiones anteriores"
      className="mt-6 rounded-xl border border-border bg-card p-5"
    >
      <button
        type="button"
        name="versiones"
        className="min-h-11 text-left text-lg font-bold"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Versiones anteriores {open ? "▲" : "▼"}
      </button>
      {open && (
        <div className="mt-3 space-y-2">
          <p className="text-sm text-muted-foreground">
            Cada vez que se publica o se guarda un borrador queda una copia. Abrir una versión la
            carga en el editor: no cambia nada hasta que guardes.
          </p>
          {list.error && <p className="text-sm">{describeDbError(list.error)}</p>}
          {list.isLoading && <p className="text-sm text-muted-foreground">Cargando…</p>}
          {list.data?.length === 0 && (
            <p className="text-sm text-muted-foreground">Todavía no hay versiones.</p>
          )}
          <ul className="divide-y divide-border">
            {list.data?.map((v) => {
              const label = `${v.kind === "borrador" ? "Borrador" : v.kind === "eliminado" ? "Antes de eliminarse" : v.published ? "Publicado" : "Guardado sin publicar"} · ${when(v.saved_at)}`;
              return (
                <li
                  key={v.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2"
                  data-version={v.id}
                >
                  <span className="text-sm">{label}</span>
                  <Button
                    type="button"
                    variant="outline"
                    className="min-h-11"
                    disabled={loading === v.id}
                    onClick={async () => {
                      setLoading(v.id);
                      setError("");
                      const { data, error } = await db
                        .from("academic_content_versions")
                        .select("data")
                        .eq("id", v.id)
                        .single();
                      setLoading(null);
                      if (error || !data) return setError(describeDbError(error));
                      onOpen((data as { data: ContentData }).data, label);
                    }}
                  >
                    {loading === v.id ? "Abriendo…" : "Abrir en el editor"}
                  </Button>
                </li>
              );
            })}
          </ul>
          {error && <p className="text-sm">{error}</p>}
        </div>
      )}
    </section>
  );
}

export { when as formatWhen };
