import type { SupabaseClient } from "@supabase/supabase-js";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCurrentUser } from "@/hooks/use-current-user";
import { supabase } from "@/integrations/supabase/client";
import type { ProgramCurriculum } from "@/data/curriculum-types";

/**
 * Las tablas del panel (docs/supabase/gestion-academica.sql) todavía no están en los tipos generados,
 * así que se consultan con un cliente sin tipos. La seguridad la imponen las políticas RLS en la base.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const db = supabase as unknown as SupabaseClient<any>;

export type ContentData = {
  title?: string;
  summary?: string;
  duration?: string;
  hours?: number;
  image?: string;
  prerequisites?: string[];
  curriculum?: ProgramCurriculum;
};

export type ContentRow = {
  item_type: "program" | "course";
  item_slug: string;
  published: boolean | null;
  data: ContentData;
  updated_at: string;
};

/** Comprueba el rol en la base (función has_role). Ocultar botones no es seguridad: la base también lo valida. */
export function useIsAdmin() {
  const { user, isLoading } = useCurrentUser();
  const role = useQuery({
    queryKey: ["is-admin", user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase.rpc("has_role", {
        _role: "admin",
        _user_id: user!.id,
      });
      if (error) throw error;
      return Boolean(data);
    },
  });
  return {
    user,
    loading: isLoading || (Boolean(user) && role.isLoading),
    isAdmin: role.data === true,
  };
}

/** Contenido editado desde el panel. Si la tabla no existe todavía, devuelve el error para mostrarlo. */
export function useContentOverrides() {
  return useQuery({
    queryKey: ["academic-content"],
    queryFn: async () => {
      const { data, error } = await db
        .from("academic_content")
        .select("item_type,item_slug,published,data,updated_at");
      if (error) throw error;
      return (data ?? []) as ContentRow[];
    },
    retry: false,
    staleTime: 60_000,
  });
}

export function useSaveContent() {
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();
  return async (row: Omit<ContentRow, "updated_at">, action: string) => {
    if (!user) throw new Error("Sesión vencida");
    const { error } = await db
      .from("academic_content")
      .upsert({ ...row, updated_at: new Date().toISOString(), updated_by: user.id });
    if (error) throw error;
    await db.from("admin_audit_log").insert({
      actor_id: user.id,
      action,
      target: `${row.item_type}:${row.item_slug}`,
      detail: { published: row.published },
    });
    await queryClient.invalidateQueries({ queryKey: ["academic-content"] });
  };
}

export function useDeleteContent() {
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();
  return async (itemType: string, itemSlug: string) => {
    if (!user) throw new Error("Sesión vencida");
    const { count, error: countError } = await supabase
      .from("enrollments")
      .select("id", { count: "exact", head: true })
      .eq("item_type", itemType)
      .eq("item_slug", itemSlug);
    if (countError) throw countError;
    if ((count ?? 0) > 0)
      throw new Error(`Tiene ${count} inscripciones. Despublícalo en lugar de eliminarlo.`);
    const { error } = await db
      .from("academic_content")
      .delete()
      .eq("item_type", itemType)
      .eq("item_slug", itemSlug);
    if (error) throw error;
    await db.from("admin_audit_log").insert({
      actor_id: user.id,
      action: "eliminar",
      target: `${itemType}:${itemSlug}`,
      detail: {},
    });
    await queryClient.invalidateQueries({ queryKey: ["academic-content"] });
  };
}

/** Mensaje claro cuando la base todavía no tiene las tablas del panel. */
export function describeDbError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error ?? "");
  if (
    /academic_content|admin_audit_log|relation|schema cache|does not exist|42P01|PGRST2/i.test(
      message,
    )
  )
    return "La base de datos todavía no tiene las tablas del panel. Hay que aplicar una sola vez el archivo docs/supabase/gestion-academica.sql.";
  return message || "Error desconocido";
}
