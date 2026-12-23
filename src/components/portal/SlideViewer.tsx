import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Slide } from "@/data/academic-demo";

/**
 * Diapositivas didácticas de la clase sobre fondo oscuro, con ejemplos de código cuando
 * el curso lo permite. Acompañan al video grabado por el avatar.
 */
export function SlideViewer({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  if (!slide) return null;
  return (
    <div>
      <div className="relative flex aspect-video flex-col justify-center overflow-hidden rounded-2xl bg-graphite px-6 py-8 text-primary-foreground sm:px-12">
        <p className="absolute left-6 top-5 text-[0.65rem] font-bold uppercase tracking-[0.17em] text-gold sm:left-12">
          {slide.kind === "portada"
            ? "Clase"
            : slide.kind === "concepto"
              ? "Concepto"
              : slide.kind === "ejemplo"
                ? "Ejemplo"
                : "Práctica"}
        </p>
        <h3
          className={cn(
            "font-heading font-extrabold leading-tight",
            slide.kind === "portada" ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl",
          )}
        >
          {slide.title}
        </h3>
        {slide.code && (
          <pre className="mt-5 overflow-x-auto rounded-xl bg-black/35 p-4 font-mono text-xs leading-6 text-primary-foreground/90 sm:text-sm">
            <code>{slide.code}</code>
          </pre>
        )}
        {slide.body && (
          <ul
            className={cn(
              "mt-4 space-y-2 text-sm leading-6 text-primary-foreground/75 sm:text-base",
              slide.kind !== "portada" && "list-disc pl-5",
            )}
          >
            {slide.body.map((line) => (
              <li key={line} className={slide.kind === "portada" ? "list-none" : undefined}>
                {line}
              </li>
            ))}
          </ul>
        )}
        <span className="absolute bottom-4 right-6 text-xs tabular-nums text-primary-foreground/50">
          {index + 1} / {slides.length}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          <ChevronLeft className="h-4 w-4" />
          Anterior
        </Button>
        <div className="flex gap-1.5" aria-hidden="true">
          {slides.map((item, dot) => (
            <span
              key={item.title + dot}
              className={cn("h-1.5 w-5 rounded-full", dot === index ? "bg-teal" : "bg-mist")}
            />
          ))}
        </div>
        <Button
          variant="outline"
          size="sm"
          disabled={index === slides.length - 1}
          onClick={() => setIndex(index + 1)}
        >
          Siguiente
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
