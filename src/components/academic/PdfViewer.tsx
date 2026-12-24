import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type PdfDoc = {
  numPages: number;
  getPage: (n: number) => Promise<{
    getViewport: (o: { scale: number }) => { width: number; height: number };
    render: (o: {
      canvasContext: CanvasRenderingContext2D;
      viewport: unknown;
      canvas: HTMLCanvasElement;
    }) => {
      promise: Promise<void>;
      cancel: () => void;
    };
  }>;
  destroy: () => Promise<void>;
};

/**
 * Visor de PDF dentro de la página. Dibuja cada hoja con pdf.js, así funciona también en celulares
 * Android, donde el navegador no muestra un PDF dentro de la página.
 */
export function PdfViewer({ blob, title }: { blob: Blob; title: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<PdfDoc | null>(null);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    let loaded: PdfDoc | null = null;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
        const data = new Uint8Array(await blob.arrayBuffer());
        loaded = (await pdfjs.getDocument({ data }).promise) as unknown as PdfDoc;
        if (alive) {
          setDoc(loaded);
          setPage(1);
        }
      } catch {
        if (alive)
          setError("No se pudo mostrar el PDF. Puedes descargarlo y abrirlo en tu equipo.");
      }
    })();
    return () => {
      alive = false;
      void loaded?.destroy();
    };
  }, [blob]);

  useEffect(() => {
    if (!doc || !canvasRef.current || !boxRef.current) return;
    let task: { promise: Promise<void>; cancel: () => void } | null = null;
    let alive = true;
    (async () => {
      const p = await doc.getPage(page);
      if (!alive || !canvasRef.current || !boxRef.current) return;
      const width = boxRef.current.clientWidth || 800;
      const base = p.getViewport({ scale: 1 });
      const ratio = window.devicePixelRatio || 1;
      const viewport = p.getViewport({ scale: (width / base.width) * ratio });
      const canvas = canvasRef.current;
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = "100%";
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      task = p.render({ canvasContext: ctx, viewport, canvas });
      await task.promise.catch(() => undefined);
    })();
    return () => {
      alive = false;
      task?.cancel();
    };
  }, [doc, page]);

  if (error) return <p className="text-sm text-destructive">{error}</p>;
  return (
    <figure className="space-y-2" data-pdf-viewer>
      <div ref={boxRef} className="overflow-hidden rounded-md border bg-muted">
        {!doc && <p className="p-6 text-sm text-muted-foreground">Cargando el PDF…</p>}
        <canvas
          ref={canvasRef}
          aria-label={`${title}, hoja ${page}`}
          className={doc ? "block" : "hidden"}
        />
      </div>
      {doc && (
        <figcaption className="flex items-center justify-between gap-2 text-sm">
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            disabled={page <= 1}
            onClick={() => setPage((n) => n - 1)}
          >
            <ChevronLeft className="size-4" aria-hidden /> Anterior
          </Button>
          <span data-pdf-page>
            Hoja {page} de {doc.numPages}
          </span>
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            disabled={page >= doc.numPages}
            onClick={() => setPage((n) => n + 1)}
          >
            Siguiente <ChevronRight className="size-4" aria-hidden />
          </Button>
        </figcaption>
      )}
    </figure>
  );
}
