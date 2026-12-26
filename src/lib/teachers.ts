import { useQuery } from "@tanstack/react-query";
import type { ClassVideo } from "@/data/curriculum-types";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db, usesNeon } from "@/integrations/db/client";
import type { StaffArea } from "@/lib/staff";

export type InvitationStatus = "pendiente" | "aceptada" | "anulada" | "vencida";

export type TeacherInvitation = {
  id: string;
  email: string;
  full_name: string;
  areas: StaffArea[];
  created_at: string;
  expires_at: string;
  status: InvitationStatus;
};

export type InvitationInfo = {
  full_name: string;
  email: string;
  areas: StaffArea[];
  status: InvitationStatus;
};

export type TeacherProfile = {
  user_id: string;
  display_name: string;
  presentation: string;
  photo_file_id: string | null;
  audio_file_id: string | null;
  avatar_video_url: string;
  updated_at: string;
};

export const STATUS_LABEL: Record<InvitationStatus, string> = {
  pendiente: "Pendiente",
  aceptada: "Aceptada",
  anulada: "Anulada",
  vencida: "Vencida",
};

/** Enlace que el propietario manda al docente (por WhatsApp o como quiera). Lleva el código secreto. */
export function invitationLink(origin: string, token: string) {
  return `${origin.replace(/\/$/, "")}/admin/invitacion?codigo=${encodeURIComponent(token)}`;
}

/** Texto listo para WhatsApp. El enlace abre WhatsApp con el mensaje; la persona elige a quién mandarlo. */
export function whatsappLink(name: string, link: string) {
  const text = `Hola ${name}, te invito a ser docente de NODOTECH. Crea tu cuenta con este enlace: ${link}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/**
 * Correo listo para mandar desde la aplicación de correo del propietario (por ahora nodotech23@gmail.com).
 * Abre el correo con destinatario, asunto y mensaje escritos; el propietario lo revisa y lo envía él.
 */
export function mailtoLink(email: string, name: string, link: string) {
  const subject = "Invitación para ser docente de NODOTECH";
  const body = `Hola ${name}:\n\nTe invito a ser docente de NODOTECH. Crea tu cuenta con este enlace (vale 7 días y sirve una sola vez):\n${link}\n\nUsa este mismo correo al crear la cuenta.`;
  return `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Fotos y audio que acepta el perfil del docente (la base controla lo mismo). */
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const AUDIO_TYPES = [
  "audio/mpeg",
  "audio/mp4",
  "audio/x-m4a",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/webm",
];

/**
 * Videos de las clases cargados por docentes o propietarios (tabla class_videos). El aula los usa antes
 * que el video del temario. Devuelve un mapa id de clase → video.
 */
export function useClassVideos(itemType: string, itemSlug: string) {
  const { user } = useCurrentUser();
  return useQuery({
    queryKey: ["class-videos", user?.id, itemType, itemSlug],
    enabled: usesNeon && Boolean(user && itemSlug),
    queryFn: async () => {
      const { data, error } = await db
        .from("class_videos")
        .select("class_id, video")
        .eq("item_type", itemType)
        .eq("item_slug", itemSlug);
      if (error) throw error;
      const map: Record<string, ClassVideo> = {};
      for (const row of (data ?? []) as { class_id: string; video: ClassVideo }[])
        map[row.class_id] = row.video;
      return map;
    },
  });
}

/** El video que ve el estudiante: el cargado en class_videos, si hay; si no, el del temario. */
export function pickVideo(
  fromTable: ClassVideo | undefined,
  fromCurriculum: ClassVideo | undefined,
): ClassVideo | undefined {
  return fromTable ?? fromCurriculum;
}
