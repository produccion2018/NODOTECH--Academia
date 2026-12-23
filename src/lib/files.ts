import { db, usesNeon } from "@/integrations/db/client";
import { OFFICE_TYPES } from "@/lib/library";

export const MAX_FILE_BYTES = 4 * 1024 * 1024;
const ALLOWED = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error ?? new Error("No se pudo leer el archivo"));
    reader.readAsDataURL(file);
  });
}

/**
 * Sube un archivo. En Neon va a la base con la función upload_file (la base decide quién puede);
 * devuelve "neon:<id>". En Supabase usa el bucket de Storage como antes y devuelve la ruta.
 */
export type Bucket =
  | "residence-documents"
  | "academic-resources"
  | "final-projects"
  | "signatures"
  | "activity-submissions";

export async function uploadFile(bucket: Bucket, path: string, file: File): Promise<string> {
  if (!usesNeon) {
    const { error } = await db.storage.from(bucket).upload(path, file);
    if (error) throw error;
    return path;
  }
  const allowed = bucket === "academic-resources" ? [...ALLOWED, ...OFFICE_TYPES] : ALLOWED;
  if (!allowed.includes(file.type))
    throw new Error(
      bucket === "academic-resources"
        ? "Solo se aceptan PDF, imágenes (JPG, PNG, WEBP) o documentos Word, Excel y PowerPoint"
        : "Solo se aceptan PDF, JPG, PNG o WEBP",
    );
  if (file.size > MAX_FILE_BYTES) throw new Error("El archivo supera 4 MB");
  const { data, error } = await db.rpc("upload_file", {
    _bucket: bucket,
    _file_name: file.name.slice(0, 200),
    _mime_type: file.type,
    _content_base64: await toBase64(file),
  });
  if (error) throw error;
  return `neon:${String(data)}`;
}

/** Dirección pública del material de clase subido. */
export function publicFileUrl(bucket: "academic-resources", stored: string): string {
  if (stored.startsWith("neon:")) return `/archivo/${stored.slice(5)}`;
  return db.storage.from(bucket).getPublicUrl(stored).data.publicUrl;
}

/** Abre un archivo guardado (soporte de residencia o material), respetando los permisos de la base. */
export async function openStoredFile(bucket: Bucket, stored: string) {
  if (!stored.startsWith("neon:")) {
    const { data, error } = await db.storage.from(bucket).createSignedUrl(stored, 120);
    if (error || !data) throw error ?? new Error("Sin enlace");
    window.open(data.signedUrl, "_blank", "noopener");
    return;
  }
  const blob = await readStoredFile(stored.slice(5));
  window.open(URL.createObjectURL(blob), "_blank", "noopener");
}

export async function readStoredFile(id: string): Promise<Blob> {
  const { data, error } = await db.rpc("read_file", { _id: id });
  if (error) throw error;
  const row = (Array.isArray(data) ? data[0] : data) as
    { file_name: string; mime_type: string; content_base64: string } | undefined;
  if (!row) throw new Error("El archivo no existe o no tienes permiso para verlo");
  const bytes = Uint8Array.from(atob(row.content_base64), (c) => c.charCodeAt(0));
  return new Blob([bytes], { type: row.mime_type });
}
