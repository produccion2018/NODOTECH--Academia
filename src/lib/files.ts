import { db, usesNeon } from "@/integrations/db/client";
import { readFileChunked } from "@/lib/class-materials";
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
/**
 * Las fotos del celular suelen pesar más de 4 MB (por ejemplo, la foto de una firma). Si la imagen es grande
 * o viene en un formato que la base no acepta, se reduce a 1600 px y se guarda como JPG (o PNG si es PNG).
 */
export async function shrinkImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || typeof document === "undefined") return file;
  const accepted = ["image/jpeg", "image/png", "image/webp"].includes(file.type);
  if (accepted && file.size <= 1.5 * 1024 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;
    const type = file.type === "image/png" ? "image/png" : "image/jpeg";
    if (type === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.88));
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + (type === "image/png" ? ".png" : ".jpg");
    return new File([blob], name, { type });
  } catch {
    return file; // El navegador no pudo abrir la imagen: se intenta subir tal cual y la base decide.
  }
}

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
  file = await shrinkImage(file);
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
  // Por partes: sirve para archivos chicos y para los de hasta 20 MB.
  return (await readFileChunked(id)).blob;
}
