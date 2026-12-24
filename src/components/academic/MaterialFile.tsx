import { useEffect, useState } from "react";
import { Download, Eye, EyeOff } from "lucide-react";
import { PdfViewer } from "@/components/academic/PdfViewer";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/admin";
import { canPreview, readFileChunked, saveBlob, type ClassMaterial } from "@/lib/class-materials";

type Loaded = { blob: Blob; name: string; mime: string };

/** Botones Ver y Descargar de un material. El archivo se pide a la base, que revisa el permiso. */
export function MaterialFile({
  material,
  openAtStart = false,
}: {
  material: ClassMaterial;
  openAtStart?: boolean;
}) {
  const [file, setFile] = useState<Loaded | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);

  async function load(): Promise<Loaded | null> {
    if (file) return file;
    setError("");
    try {
      const loaded = await readFileChunked(material.file_id, (pct) =>
        setBusy(`Cargando… ${pct} %`),
      );
      setFile(loaded);
      return loaded;
    } catch (e) {
      setError(errorMessage(e));
      return null;
    } finally {
      setBusy("");
    }
  }

  const [imageUrl, setImageUrl] = useState("");
  useEffect(() => {
    if (!file || !file.mime.startsWith("image/")) return;
    const url = URL.createObjectURL(file.blob);
    setImageUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!openAtStart || started) return;
    setStarted(true);
    setOpen(true);
    void load();
    // Se abre una sola vez al cargar la clase.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openAtStart]);

  const canView = canPreview(material.mime_type);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {canView && (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={async () => {
              if (open) return setOpen(false);
              if (await load()) setOpen(true);
            }}
          >
            {open ? (
              <EyeOff className="size-4" aria-hidden />
            ) : (
              <Eye className="size-4" aria-hidden />
            )}
            {open ? "Ocultar" : "Ver"}
          </Button>
        )}
        <Button
          type="button"
          className="min-h-11"
          onClick={async () => {
            const f = await load();
            if (f) saveBlob(f.blob, f.name);
          }}
        >
          <Download className="size-4" aria-hidden /> Descargar
        </Button>
        {busy && (
          <span role="status" className="self-center text-sm text-muted-foreground">
            {busy}
          </span>
        )}
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {open && file && file.mime === "application/pdf" && (
        <PdfViewer blob={file.blob} title={material.title} />
      )}
      {open && imageUrl && (
        <img src={imageUrl} alt={material.title} className="max-h-[70vh] rounded-md border" />
      )}
    </div>
  );
}
