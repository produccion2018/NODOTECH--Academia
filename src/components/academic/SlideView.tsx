import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { LogoMark } from "@/components/brand/Logo";
import type { Presentation, Slide } from "@/data/curriculum-types";
import { photoCredit, photos } from "@/data/material/fotos";
import { checkPath, slideIcons } from "@/lib/slide-icons";
import {
  columnIcons,
  comparisonInCircles,
  coverPhotoWidth,
  coverTag,
  isNumbered,
  isStatement,
  pointIcons,
  pointsInColumns,
  presenterSpace,
  slideColors,
  slideLook,
  slideTexture,
  statementWidth,
  titleLines,
  type PointIcon,
} from "@/lib/slide-theme";
import { cn } from "@/lib/utils";
import { Diagram } from "./Diagram";
import { InlineText } from "./RichText";

/** Colores de la diapositiva como variables: Diagram e InlineText los heredan. */
function lookStyle(light: boolean): CSSProperties {
  const k = slideColors;
  return {
    "--slide-bg": light ? k.light : k.dark,
    "--slide-text": light ? k.ink : k.white,
    "--slide-soft": light ? k.lightSoft : k.darkSoft,
    "--slide-panel": light ? k.lightPanel : k.darkPanel,
    "--slide-border": light ? k.lightBorder : k.darkBorder,
    "--slide-line": light ? "#cecece" : k.darkBorder,
    "--slide-accent": light ? k.ink : k.lime,
    "--slide-code": light ? k.lightCode : k.lime,
    "--slide-head": light ? k.ink : k.lime,
    "--slide-head-text": light ? k.white : k.ink,
    "--slide-lime": k.lime,
    "--slide-bar": light ? k.lightBar : k.lime,
    // Los fragmentos de `código` de RichText usan los colores del sitio: aquí toman los de la hoja.
    "--muted": light ? k.lightPanel : k.darkPanel,
    "--foreground": light ? k.ink : k.white,
    backgroundColor: "var(--slide-bg)",
    color: "var(--slide-text)",
  } as CSSProperties;
}

function CircleIcon({ point, index, large }: { point: PointIcon; index: number; large?: boolean }) {
  const nodes = point.icon ? slideIcons[point.icon] : undefined;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-bold",
        large ? "size-[3.4em]" : "size-[1.75em]",
      )}
      style={{ backgroundColor: point.fill, color: point.stroke }}
    >
      {nodes ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-[56%]"
        >
          {nodes.map(([Tag, attrs], i) => {
            const Shape = Tag as "path";
            return <Shape key={i} {...attrs} />;
          })}
        </svg>
      ) : (
        <span className={large ? "text-[1.5em]" : "text-[0.9em]"}>{index + 1}</span>
      )}
    </span>
  );
}

function Title({
  slide,
  light,
  split = false,
  className,
}: {
  slide: Slide;
  light: boolean;
  /** Palabra clave en su propio renglón. */
  split?: boolean;
  className?: string;
}) {
  return (
    <h2 className={cn(className, "text-balance font-extrabold leading-[1.15] wrap-anywhere")}>
      {titleLines(slide, split).map((line, i) => (
        <span key={i} className={split ? "block" : undefined}>
          {i > 0 && " "}
          {line.map((part, j) => (
            <span
              key={j}
              style={part.strong && !light ? { color: "var(--slide-lime)" } : undefined}
            >
              {part.text}
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}

function Brand({ light }: { light: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2" aria-hidden="true">
      <LogoMark className="size-[1.7em]" />
      <span className="text-[0.85em] font-extrabold tracking-tight">
        NODO<span style={{ color: light ? "#0d7a70" : "#2dc8b8" }}>TECH</span>
      </span>
    </span>
  );
}

/** Columnas con un círculo cada una, unidos por una línea fina. En el celular van una debajo de otra. */
function Circles({
  columns,
  numbered = false,
}: {
  columns: { title?: string; items: string[] }[];
  numbered?: boolean;
}) {
  const icons = columnIcons(columns, numbered);
  return (
    <ul className="grid gap-[1.4em] sm:auto-cols-fr sm:grid-flow-col sm:gap-x-0">
      {columns.map(({ title, items }, i) => (
        <li
          key={i}
          className="relative flex min-w-0 items-center gap-4 sm:flex-col sm:gap-[1em] sm:px-[0.8em] sm:text-center"
        >
          {i > 0 && (
            <span
              aria-hidden="true"
              className="absolute right-[calc(50%+1.7em)] top-[1.7em] hidden h-px w-[calc(100%-3.4em)] sm:block"
              style={{ backgroundColor: "var(--slide-line)" }}
            />
          )}
          <span className="relative shrink-0">
            <CircleIcon point={icons[i]!} index={i} large />
          </span>
          <div className="min-w-0 space-y-[0.4em] leading-snug">
            {title && (
              <p className="text-[1.1em] font-bold">
                <InlineText text={title} />
              </p>
            )}
            {items.map((item, j) => (
              <p key={j} className={title ? undefined : "text-[1.05em]"}>
                <InlineText text={item} />
              </p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--slide-lime)"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-[0.25em] size-[1.3em] shrink-0"
      aria-hidden="true"
    >
      <path d={checkPath} />
    </svg>
  );
}

function Points({ slide, light }: { slide: Slide; light: boolean }) {
  const points = slide.points?.filter(Boolean) ?? [];
  if (!points.length) return null;
  const alone = !slide.diagram && !slide.code && !slide.image;
  if (points.length === 1 || slide.code)
    return (
      <div className={cn("max-w-[48em] space-y-[0.5em]", alone && "text-[1.35em] leading-normal")}>
        {points.map((point, i) => (
          <p key={i}>
            <InlineText text={point} />
          </p>
        ))}
      </div>
    );
  const numbered = isNumbered(slide);
  if (alone && pointsInColumns(slide))
    return <Circles columns={points.map((point) => ({ items: [point] }))} numbered={numbered} />;
  const icons = pointIcons(points, numbered);
  return (
    <ul
      className={cn(
        "grid gap-x-[2em] gap-y-[0.7em]",
        alone && points.length >= 5 && "sm:grid-cols-2",
      )}
    >
      {points.map((point, i) => (
        <li key={i} className="flex min-w-0 gap-[0.9em]">
          {light || numbered ? <CircleIcon point={icons[i]!} index={i} /> : <Check />}
          <span className="min-w-0 pt-[0.15em] leading-normal">
            <InlineText text={point} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Frase sola: título centrado y texto en un recuadro de borde fino. */
function Statement({ slide }: { slide: Slide }) {
  const text = slide.points?.find(Boolean);
  const width = text ? statementWidth(text) : 0;
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-[1.5em] py-[1em] text-center">
      <Title
        slide={slide}
        light={false}
        split
        className="text-[2em] sm:max-w-[62cqw] sm:text-[2.8em]"
      />
      {text && (
        <p
          className="w-full border px-[1.4em] py-[1.2em] text-[1.1em] leading-normal sm:w-(--box) sm:text-[1.25em]"
          style={
            { borderColor: "var(--slide-lime)", "--box": `${width * 100}cqw` } as CSSProperties
          }
        >
          <InlineText text={text} />
        </p>
      )}
      {slide.note && (
        <p className="max-w-[44em] leading-normal" style={{ color: "var(--slide-soft)" }}>
          <InlineText text={slide.note} />
        </p>
      )}
    </div>
  );
}

function Cover({ slide, presentation }: { slide: Slide; presentation: Presentation }) {
  const photo = slide.photo ? photos[slide.photo] : undefined;
  const [first, ...rest] = (slide.points ?? []).filter(Boolean);
  // Una fotografía dentro de la presentación acompaña una lista con marcas.
  const checks = slide.id !== "portada" && first && rest.length ? [first, ...rest] : null;
  return (
    <div className="flex flex-1 flex-col sm:flex-row">
      {photo && (
        <figure
          className="relative h-52 w-full shrink-0 sm:h-auto sm:w-(--photo)"
          style={{ "--photo": `${coverPhotoWidth * 100}%` } as CSSProperties}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <figcaption className="absolute bottom-1.5 left-1.5 max-w-[95%] rounded bg-black/70 px-1.5 py-0.5 text-[10px] leading-4 text-white">
            <a
              href={photo.source}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              {photoCredit(photo)}
            </a>
          </figcaption>
        </figure>
      )}
      <div className="flex min-w-0 flex-1 flex-col p-6 sm:px-[2.6em] sm:pb-[1.6em] sm:pt-(--presenter)">
        <div className="flex flex-1 flex-col justify-center gap-[0.9em] pb-[1em]">
          <p className="uppercase tracking-wide" style={{ color: "var(--slide-soft)" }}>
            {coverTag(presentation, slide)}
          </p>
          <Title
            slide={slide}
            light={false}
            split
            className={
              // Una palabra muy larga no debe partirse ni salirse del espacio junto a la foto.
              slide.title.split(/\s+/).some((word) => word.length > 13)
                ? "text-[1.8em] sm:text-[2.3em]"
                : "text-[2em] sm:text-[2.8em]"
            }
          />
          {checks ? (
            <ul className="space-y-[0.6em]">
              {checks.map((point, i) => (
                <li key={i} className="flex min-w-0 gap-[0.7em]">
                  <Check />
                  <span className="min-w-0 leading-normal">
                    <InlineText text={point} />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <>
              {first && (
                <p className="leading-normal">
                  <InlineText text={first} />
                </p>
              )}
              {rest.map((point, i) => (
                <p key={i} className="leading-normal" style={{ color: "var(--slide-soft)" }}>
                  <InlineText text={point} />
                </p>
              ))}
            </>
          )}
        </div>
        <div className="flex justify-end">
          <Brand light={false} />
        </div>
      </div>
    </div>
  );
}

/** Un ejemplo corto se muestra con letra más grande, como en el PDF. */
const shortCode = (source: string) => {
  const lines = source.split("\n");
  return lines.length <= 7 && lines.every((line) => line.length <= 52);
};

/** Tamaño de la letra, en porcentaje del ancho, desde el más grande. */
const sizes = [2.35, 2.1, 1.9, 1.7, 1.55, 1.4];

/**
 * Una diapositiva en 16:9. En pantallas anchas la letra crece con la hoja y baja si el contenido no
 * entra; en el celular la hoja toma el alto que necesita para que se lea sin ampliar.
 */
export function SlideView({
  slide,
  index,
  presentation,
}: {
  slide: Slide;
  index: number;
  presentation: Presentation;
}) {
  const look = slideLook(slide, index);
  const light = look === "clara";
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  /** La imagen ocupa su lugar al terminar de descargarse: entonces se vuelve a medir. */
  const [loaded, setLoaded] = useState("");

  useLayoutEffect(() => setStep(0), [slide]);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || step >= sizes.length - 1) return;
    const tall = el.offsetWidth >= 640 && el.offsetHeight > (el.offsetWidth * 9) / 16 + 2;
    if (tall) setStep((s) => s + 1);
  }, [step, slide, loaded]);

  return (
    <div className="[container-type:inline-size]">
      <div
        ref={ref}
        data-look={look}
        className="relative flex min-h-[24rem] flex-col text-[1.0625rem] sm:aspect-video sm:min-h-auto sm:text-[length:max(0.95rem,var(--slide-size))]"
        style={
          {
            ...lookStyle(light),
            // Hasta dónde llega el espacio del docente, desde el borde.
            "--presenter": `${(presenterSpace.size + presenterSpace.margin) * 100 + 0.8}cqw`,
            "--slide-size": `${sizes[step]}cqw`,
            ...(!light ? { backgroundImage: `url(${slideTexture})`, backgroundSize: "cover" } : {}),
          } as CSSProperties
        }
      >
        {look === "portada" ? (
          <Cover slide={slide} presentation={presentation} />
        ) : isStatement(slide, look) ? (
          <div className="flex flex-1 flex-col px-6 py-6 sm:px-[2.6em] sm:py-[1.6em]">
            <Statement slide={slide} />
            <div className="flex justify-end">
              <Brand light={false} />
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col px-6 py-6 sm:px-[2.6em] sm:py-[1.6em]">
            <div className="min-w-0 sm:min-h-[calc(var(--presenter)-1.6em)] sm:pr-(--presenter)">
              <Title
                slide={slide}
                light={light}
                className={cn(
                  "text-[1.65em]",
                  slide.title.length > 60 ? "sm:text-[1.75em]" : "sm:text-[2.1em]",
                )}
              />
            </div>
            <div className="flex flex-1 flex-col justify-center gap-[1.1em] py-[1.4em]">
              <Points slide={slide} light={light} />
              {slide.diagram &&
                (slide.diagram.kind === "comparacion" &&
                comparisonInCircles(slide.diagram.columns) ? (
                  <Circles columns={slide.diagram.columns} />
                ) : (
                  <Diagram diagram={slide.diagram} />
                ))}
              {slide.image && (
                // En el celular la imagen conserva un ancho legible y se desliza dentro de su recuadro.
                <div>
                  <div
                    className="mx-auto w-fit max-w-full overflow-x-auto rounded-xl"
                    tabIndex={0}
                    role="group"
                    aria-label="Imagen de la diapositiva"
                  >
                    <img
                      src={slide.image}
                      alt={slide.imageAlt ?? ""}
                      onLoad={() => setLoaded(slide.image ?? "")}
                      className={cn(
                        "h-auto max-w-full sm:max-h-[29cqw]",
                        slide.image.startsWith("/material/") && "min-w-[34rem] sm:min-w-0",
                      )}
                    />
                  </div>
                  {slide.image.startsWith("/material/") && (
                    <p className="mt-2 text-sm sm:hidden" style={{ color: "var(--slide-soft)" }}>
                      Desliza la imagen para verla completa.
                    </p>
                  )}
                </div>
              )}
              {slide.code && (
                <pre
                  className={cn(
                    "overflow-x-auto rounded-xl border p-[1.1em] font-mono text-[0.85em] leading-relaxed [font-variant-ligatures:none]",
                    shortCode(slide.code.source) && "sm:text-[1.15em]",
                  )}
                  style={{
                    borderColor: "var(--slide-border)",
                    backgroundColor: "var(--slide-panel)",
                  }}
                >
                  <code data-language={slide.code.language}>{slide.code.source}</code>
                </pre>
              )}
              {slide.note && (
                <p
                  className="border-l-4 pl-[0.9em] text-[0.85em] leading-normal"
                  style={{ borderColor: "var(--slide-lime)", color: "var(--slide-soft)" }}
                >
                  <InlineText text={slide.note} />
                </p>
              )}
            </div>
            <div className="flex justify-end">
              <Brand light={light} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
