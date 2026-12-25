import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CurriculumClass, Presentation } from "@/data/curriculum-types";
import { cn } from "@/lib/utils";
import { SlideView } from "./SlideView";

/**
 * Visor de una presentación. El aspecto de las diapositivas está en slide-theme.ts.
 * Se navega con los botones, con las flechas del teclado o deslizando el dedo en el celular.
 */
export function SlideDeck({
  presentation,
  cls,
  className,
}: {
  presentation: Presentation;
  /** La clase de la presentación: permite descargar también su material de estudio. */
  cls?: CurriculumClass;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [pdf, setPdf] = useState<"listo" | "preparando" | "error">("listo");
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const total = presentation.slides.length;
  const slide = presentation.slides[index];

  const go = useCallback(
    (delta: number) => setIndex((i) => Math.min(Math.max(i + delta, 0), total - 1)),
    [total],
  );

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  async function toggleFullscreen() {
    const el = rootRef.current;
    if (!el) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (el.requestFullscreen) await el.requestFullscreen();
  }

  async function downloadPdf(what: "diapositivas" | "estudio") {
    setPdf("preparando");
    try {
      const { downloadClassPdf } = await import("@/lib/class-pdf");
      await (what === "estudio"
        ? downloadClassPdf(undefined, cls)
        : downloadClassPdf(presentation));
      setPdf("listo");
    } catch {
      setPdf("error");
    }
  }

  if (!slide) return null;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="presentación"
      aria-label={presentation.title}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "PageDown") go(1);
        if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
      }}
      onTouchStart={(e) => {
        // Deslizar una tabla, un código o una imagen ancha no cambia de diapositiva.
        const scroller = (e.target as HTMLElement).closest(".overflow-x-auto");
        touchX.current =
          scroller && scroller.scrollWidth > scroller.clientWidth
            ? null
            : (e.touches[0]?.clientX ?? null);
      }}
      onTouchEnd={(e) => {
        const start = touchX.current;
        const end = e.changedTouches[0]?.clientX;
        if (start != null && end != null && Math.abs(end - start) > 50) go(end < start ? 1 : -1);
        touchX.current = null;
      }}
      className={cn(
        "dark flex flex-col overflow-hidden rounded-2xl border border-border bg-[oklch(0.13_0.02_255)] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-teal",
        fullscreen && "rounded-none",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <p className="label-mono min-w-0 truncate uppercase text-muted-foreground">
          {presentation.title}
        </p>
        <div className="flex shrink-0 items-center gap-1">
          {presentation.pdfDownloadEnabled &&
            (presentation.pdfUrl ? (
              <Button asChild variant="ghost" className="h-11 px-3">
                <a href={presentation.pdfUrl} download aria-label="Descargar PDF">
                  <Download /> PDF
                </a>
              </Button>
            ) : (
              <Button
                variant="ghost"
                className="h-11 px-3"
                onClick={() => downloadPdf("diapositivas")}
                disabled={pdf === "preparando"}
                aria-label={pdf === "preparando" ? "Preparando el PDF" : "Descargar PDF"}
              >
                {pdf === "preparando" ? <Loader2 className="animate-spin" /> : <Download />} PDF
              </Button>
            ))}
          {presentation.pdfDownloadEnabled && cls?.theory && (
            <Button
              variant="ghost"
              className="h-11 px-3"
              onClick={() => downloadPdf("estudio")}
              disabled={pdf === "preparando"}
              aria-label="Descargar material de estudio"
            >
              <BookOpen /> <span className="hidden sm:inline">Estudio</span>
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
          >
            {fullscreen ? <Minimize2 /> : <Maximize2 />}
          </Button>
        </div>
      </div>

      {pdf === "error" && (
        <p role="alert" className="border-b border-border px-4 py-2 text-sm text-foreground">
          No pudimos preparar el PDF. Revisa tu conexión y vuelve a intentarlo.
        </p>
      )}

      <div
        className={cn(fullscreen && "flex flex-1 flex-col justify-center overflow-y-auto")}
        aria-live="polite"
      >
        <div className={cn(fullscreen && "mx-auto w-full max-w-[calc((100vh-8.5rem)*16/9)]")}>
          <SlideView slide={slide} index={index} presentation={presentation} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-3 sm:gap-3 sm:px-4">
        <Button
          variant="outline"
          className="min-h-11 px-3 max-[359px]:[&_svg]:hidden sm:px-4"
          onClick={() => go(-1)}
          disabled={index === 0}
        >
          <ChevronLeft /> Anterior
        </Button>
        <p className="whitespace-nowrap text-sm tabular-nums text-muted-foreground">
          {index + 1} de {total}
        </p>
        <Button
          className="min-h-11 px-3 max-[359px]:[&_svg]:hidden sm:px-4"
          onClick={() => go(1)}
          disabled={index === total - 1}
        >
          Siguiente <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
