import { useQuery } from "@tanstack/react-query";
import { db, usesNeon } from "@/integrations/db/client";

/** Archivo de la biblioteca de materiales (sin el contenido). */
export type LibraryFile = {
  id: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  folder: string;
  private: boolean;
  created_at: string;
};

export const OFFICE_TYPES = [
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

/** Lista de la biblioteca. La base solo responde a propietarios con doble factor (list_library). */
export function useLibrary(enabled = true) {
  return useQuery({
    queryKey: ["library"],
    enabled: enabled && usesNeon,
    queryFn: async () => {
      const { data, error } = await db.rpc("list_library");
      if (error) throw error;
      return (data ?? []) as LibraryFile[];
    },
  });
}

export function fileKind(mime: string): "pdf" | "imagen" | "documento" {
  if (mime === "application/pdf") return "pdf";
  if (mime.startsWith("image/")) return "imagen";
  return "documento";
}

export function kindLabel(mime: string) {
  if (mime === "application/pdf") return "PDF";
  if (mime.startsWith("image/")) return "Imagen";
  if (mime.includes("wordprocessing")) return "Word";
  if (mime.includes("spreadsheet")) return "Excel";
  if (mime.includes("presentation")) return "PowerPoint";
  return "Archivo";
}

export function formatSize(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/** Dirección con la que una clase enlaza el archivo. */
export const libraryUrl = (id: string) => `/archivo/${id}`;
