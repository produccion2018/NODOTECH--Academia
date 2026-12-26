import { useQuery } from "@tanstack/react-query";
import { db, usesNeon } from "@/integrations/db/client";

/** Material de una clase (diapositivas, presentación, guía, complementario o ejercicio). */
export type ClassMaterial = {
  id: string;
  item_type: "program" | "course";
  item_slug: string;
  class_id: string;
  kind: MaterialKind;
  title: string;
  file_id: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  position: number;
  /** «generado»: lo cargó la plataforma; «panel»: lo subió o cambió un propietario. */
  source?: "panel" | "generado";
  scope?: "programa" | "modulo" | "clase";
  published: boolean;
  published_at: string | null;
  uploaded_by: string;
  created_at: string;
  updated_at: string;
};

export type MaterialKind =
  "diapositivas" | "presentacion" | "guia" | "complementario" | "ejercicio";

export const KIND_LABEL: Record<MaterialKind, string> = {
  diapositivas: "Diapositivas (PDF)",
  presentacion: "Presentación (PowerPoint)",
  guia: "Guía de estudio",
  complementario: "Material complementario",
  ejercicio: "Ejercicio práctico",
};

export const MAX_MATERIAL_BYTES = 20 * 1024 * 1024;
const CHUNK = 1536 * 1024; // 1,5 MB por parte: el pedido en base64 queda por debajo de 2,1 MB.
const READ_CHUNK = 2 * 1024 * 1024;

const BY_EXTENSION: Record<string, string> = {
  pdf: "application/pdf",
  ppt: "application/vnd.ms-powerpoint",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};
export const MATERIAL_ACCEPT = [
  ...Object.keys(BY_EXTENSION).map((e) => `.${e}`),
  ...new Set(Object.values(BY_EXTENSION)),
].join(",");

/** Tipo del archivo. En algunos celulares el navegador no informa el tipo de un PowerPoint: se deduce de la extensión. */
export function materialMime(file: File): string | null {
  const allowed = new Set(Object.values(BY_EXTENSION));
  if (allowed.has(file.type)) return file.type;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return BY_EXTENSION[ext] ?? null;
}

function chunkToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error ?? new Error("No se pudo leer el archivo"));
    reader.readAsDataURL(blob);
  });
}

/** Sube un archivo de material por partes (hasta 20 MB). Devuelve el id del archivo guardado. */
export async function uploadMaterialFile(
  file: File,
  itemSlug: string,
  onProgress?: (pct: number) => void,
): Promise<string> {
  const mime = materialMime(file);
  if (!mime)
    throw new Error("Solo se aceptan PDF, PowerPoint (PPT o PPTX), Word, Excel o imágenes");
  return uploadChunked(file, mime, "class-materials", itemSlug, onProgress);
}

/**
 * Sube por partes (hasta 20 MB) a un depósito: material de clase de un área, o la foto y el audio del
 * propio docente («teacher-media»). La base decide si la persona puede.
 */
export async function uploadChunked(
  file: File,
  mime: string,
  bucket: "class-materials" | "teacher-media",
  itemSlug: string | null,
  onProgress?: (pct: number) => void,
): Promise<string> {
  if (file.size < 1) throw new Error("El archivo está vacío");
  if (file.size > MAX_MATERIAL_BYTES) throw new Error("El archivo supera 20 MB");
  const begin = await db.rpc("upload_file_begin", {
    _bucket: bucket,
    _file_name: file.name.slice(0, 200),
    _mime_type: mime,
    _size_bytes: file.size,
    _item_slug: itemSlug,
  });
  if (begin.error) throw begin.error;
  const id = String(begin.data);
  for (let offset = 0; offset < file.size; offset += CHUNK) {
    const part = await chunkToBase64(file.slice(offset, offset + CHUNK));
    let attempt = 0;
    for (;;) {
      const { error } = await db.rpc("upload_file_chunk", {
        _id: id,
        _offset: offset,
        _chunk_base64: part,
      });
      if (!error) break;
      attempt += 1;
      if (attempt >= 3) throw error;
      await new Promise((r) => setTimeout(r, 800 * attempt));
    }
    onProgress?.(Math.min(100, Math.round(((offset + CHUNK) / file.size) * 100)));
  }
  const finish = await db.rpc("upload_file_finish", { _id: id });
  if (finish.error) throw finish.error;
  return id;
}

/** Descarga un archivo guardado por partes. La base decide si quien lo pide puede leerlo. */
export async function readFileChunked(
  id: string,
  onProgress?: (pct: number) => void,
): Promise<{ blob: Blob; name: string; mime: string }> {
  const info = await db.rpc("read_file_info", { _id: id });
  if (info.error) throw info.error;
  const row = (Array.isArray(info.data) ? info.data[0] : info.data) as
    { file_name: string; mime_type: string; size_bytes: number } | undefined;
  if (!row) throw new Error("El archivo no existe o no tienes permiso para verlo");
  const parts: BlobPart[] = [];
  for (let offset = 0; offset < row.size_bytes; offset += READ_CHUNK) {
    const { data, error } = await db.rpc("read_file_chunk", {
      _id: id,
      _offset: offset,
      _length: READ_CHUNK,
    });
    if (error) throw error;
    if (typeof data !== "string")
      throw new Error("El archivo no existe o no tienes permiso para verlo");
    parts.push(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)));
    onProgress?.(Math.min(100, Math.round(((offset + READ_CHUNK) / row.size_bytes) * 100)));
  }
  return {
    blob: new Blob(parts, { type: row.mime_type }),
    name: row.file_name,
    mime: row.mime_type,
  };
}

/** Materiales de una clase. El personal ve todos; el estudiante, solo los publicados de su formación (RLS). */
export function useClassMaterials(itemType: string, itemSlug: string, classId: string) {
  return useQuery({
    queryKey: ["class-materials", itemType, itemSlug, classId],
    enabled: usesNeon && Boolean(itemSlug && classId),
    queryFn: async () => {
      const { data, error } = await db
        .from("class_materials")
        .select("*")
        .eq("item_type", itemType)
        .eq("item_slug", itemSlug)
        .eq("class_id", classId)
        .order("position");
      if (error) throw error;
      return (data ?? []) as ClassMaterial[];
    },
  });
}

/** Se puede ver dentro de la página: PDF o imagen. PowerPoint y Word se descargan. */
export const canPreview = (mime: string) => mime === "application/pdf" || mime.startsWith("image/");

/** Descarga un blob con su nombre. */
export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
