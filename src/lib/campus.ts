import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db as supabase, readWithSessionRetry } from "@/integrations/db/client";

export type EnrollmentRow = {
  id: string;
  item_type: string;
  item_slug: string;
  item_title: string;
  status: string;
  created_at: string;
};
export type ProgressRow = { course_slug: string; lesson_id: string; completed_at: string };

/** Inscripciones y clases completadas del usuario actual, leídas de la base (RLS: cada estudiante ve lo suyo). */
export function useCampus() {
  const { user, isLoading: loadingUser } = useCurrentUser();
  const enrollments = useQuery({
    queryKey: ["campus-enrollments", user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const read = async () => {
        const { data, error } = await supabase
          .from("enrollments")
          .select("id,item_type,item_slug,item_title,status,created_at")
          .eq("user_id", user!.id)
          .order("created_at", { ascending: false });
        if (error) throw error;
        return data as EnrollmentRow[];
      };
      return readWithSessionRetry(read, (rows) => rows.length === 0);
    },
  });
  const progress = useQuery({
    queryKey: ["campus-progress", user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("lesson_progress")
        .select("course_slug,lesson_id,completed_at")
        .eq("user_id", user!.id);
      if (error) throw error;
      return data as ProgressRow[];
    },
  });
  return {
    user,
    loading: loadingUser || (Boolean(user) && (enrollments.isLoading || progress.isLoading)),
    error: enrollments.error ?? progress.error,
    enrollments: enrollments.data ?? [],
    progress: progress.data ?? [],
  };
}

export function useMarkComplete() {
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();
  return async (itemSlug: string, classId: string) => {
    if (!user) throw new Error("Sesión vencida");
    // La base verifica los requisitos (repaso previo y evaluación aprobada) antes de guardar el avance.
    const { error } = await supabase.rpc("complete_class", {
      _item_slug: itemSlug,
      _class_id: classId,
    });
    if (error) throw new Error(error.message);
    await queryClient.invalidateQueries({ queryKey: ["campus-progress", user.id] });
  };
}

/** Convierte una URL de YouTube o Vimeo en su dirección para insertar. Devuelve null si no la reconoce. */
export function embedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").pop();
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (u.hostname === "youtu.be") return `https://www.youtube-nocookie.com/embed${u.pathname}`;
    if (u.hostname.includes("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}
