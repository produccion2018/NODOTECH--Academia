import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Loader2, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CurriculumClass, Presentation } from "@/data/curriculum-types";
import { cn } from "@/lib/utils";
import { Diagram } from "./Diagram";
import { InlineText } from "./RichText";

/**
 * Visor de la presentación previa a una clase. Fondo oscuro, tipografía grande y código legible.
 * Se navega con los botones, con las flechas del teclado o deslizando el dedo en el celular.
 */
export function SlideDeck({
  presentation,
  cls,
  className,
}: {
  presentation: Presentation;
  /** La clase de la presentación: su material de estudio se agrega al PDF. */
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

  async function downloadPdf() {
    setPdf("preparando");
    try {
      const { downloadClassPdf } = await import("@/lib/class-pdf");
      await downloadClassPdf(presentation, cls);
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
                onClick={downloadPdf}
                disabled={pdf === "preparando"}
                aria-label={pdf === "preparando" ? "Preparando el PDF" : "Descargar PDF"}
              >
                {pdf === "preparando" ? <Loader2 className="animate-spin" /> : <Download />} PDF
              </Button>
            ))}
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
        className={cn(
          "flex min-h-[22rem] flex-1 flex-col justify-center px-6 py-8 sm:min-h-[28rem] sm:px-12 sm:py-12",
          fullscreen && "px-[8vw]",
        )}
        aria-live="polite"
      >
        <p className="label-mono text-teal">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <h2
          className={cn(
            "mt-4 text-balance text-3xl font-extrabold leading-tight sm:text-5xl",
            fullscreen && "sm:text-6xl",
          )}
        >
          {slide.title}
        </h2>
        {slide.points && slide.points.length > 0 && (
          <ul className="mt-6 max-w-3xl space-y-3 text-lg leading-8 text-foreground/85 sm:text-xl">
            {slide.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span
                  className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <InlineText text={point} />
                </span>
              </li>
            ))}
          </ul>
        )}
        {slide.diagram && <Diagram diagram={slide.diagram} />}
        {slide.image && (
          // En el celular la imagen conserva un ancho legible y se desliza dentro de su recuadro.
          <>
            <div
              className="mt-6 w-fit max-w-full overflow-x-auto rounded-xl border border-border"
              tabIndex={0}
              role="group"
              aria-label="Imagen de la diapositiva"
            >
              <img
                src={slide.image}
                alt={slide.imageAlt ?? ""}
                className={cn(
                  "h-auto max-w-full",
                  slide.image.startsWith("/material/") && "min-w-[34rem]",
                )}
              />
            </div>
            {slide.image.startsWith("/material/") && (
              <p className="mt-2 text-sm text-muted-foreground sm:hidden">
                Desliza la imagen para verla completa.
              </p>
            )}
          </>
        )}
        {slide.code && (
          <pre className="mt-6 max-w-3xl overflow-x-auto rounded-xl border border-border bg-black/40 p-5 font-mono text-sm leading-7 [font-variant-ligatures:none] text-foreground sm:text-base">
            <code data-language={slide.code.language}>{slide.code.source}</code>
          </pre>
        )}
        {slide.note && (
          <p className="mt-6 max-w-3xl border-l-2 border-gold pl-4 text-sm leading-6 text-muted-foreground sm:text-base">
            <InlineText text={slide.note} />
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
        <Button
          variant="outline"
          className="min-h-11"
          onClick={() => go(-1)}
          disabled={index === 0}
        >
          <ChevronLeft /> Anterior
        </Button>
        <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
          {presentation.slides.map((s, i) => (
            <span
              key={s.id}
              className={cn("h-1.5 w-5 rounded-full", i === index ? "bg-teal" : "bg-border")}
            />
          ))}
        </div>
        <Button className="min-h-11" onClick={() => go(1)} disabled={index === total - 1}>
          Siguiente <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
