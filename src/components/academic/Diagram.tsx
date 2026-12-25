import { ArrowDown, ArrowRight } from "lucide-react";
import type { SlideDiagram } from "@/data/curriculum-types";
import { iconCircles } from "@/lib/slide-theme";
import { InlineText } from "./RichText";

/**
 * Diagramas de las diapositivas: flujo, comparación, tabla y barras. Los colores son las variables
 * que define SlideView según el aspecto de la hoja.
 */
export function Diagram({ diagram }: { diagram: SlideDiagram }) {
  if (diagram.kind === "flujo")
    return (
      <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        {diagram.steps.map((step, i) => (
          <li key={i} className="flex flex-col items-center gap-2 sm:flex-row">
            {i > 0 && (
              <>
                <ArrowDown
                  className="size-5 shrink-0 text-[var(--slide-accent)] sm:hidden"
                  aria-hidden="true"
                />
                <ArrowRight
                  className="hidden size-5 shrink-0 text-[var(--slide-accent)] sm:block"
                  aria-hidden="true"
                />
              </>
            )}
            <span className="w-full rounded-xl border border-[var(--slide-accent)] bg-[var(--slide-panel)] px-4 py-3 text-center font-semibold sm:w-auto sm:max-w-[13em]">
              <InlineText text={step} />
            </span>
          </li>
        ))}
      </ol>
    );

  if (diagram.kind === "comparacion")
    return (
      <div className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
        {diagram.columns.map((column, i) => (
          <div
            key={i}
            className="rounded-xl border border-[var(--slide-border)] bg-[var(--slide-panel)] p-4"
          >
            <span
              aria-hidden="true"
              className="mb-3 block h-1 w-10 rounded-full"
              style={{ backgroundColor: iconCircles[i % iconCircles.length]!.fill }}
            />
            <p className="font-bold text-[var(--slide-accent)]">
              <InlineText text={column.title} />
            </p>
            <ul className="mt-2 space-y-1.5 leading-normal">
              {column.items.map((item, j) => (
                <li key={j}>
                  <InlineText text={item} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );

  if (diagram.kind === "tabla")
    return (
      <div
        className="overflow-x-auto rounded-xl border border-[var(--slide-border)]"
        tabIndex={0}
        role="group"
        aria-label="Tabla de la diapositiva"
      >
        <table className="w-full text-left text-[0.9em]">
          <thead>
            <tr>
              {diagram.headers.map((header, i) => (
                <th
                  key={i}
                  scope="col"
                  className="bg-[var(--slide-head)] px-3 py-2.5 font-bold text-[var(--slide-head-text)] sm:px-4"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {diagram.rows.map((row, i) => (
              <tr key={i} className="border-b border-[var(--slide-border)] last:border-0">
                {row.map((cell, j) => (
                  <td key={j} className="px-3 py-2.5 align-top sm:px-4">
                    <InlineText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );

  const max = Math.max(...diagram.items.map((item) => item.value), 1);
  return (
    <ul className="space-y-3">
      {diagram.items.map((item, i) => (
        <li key={i}>
          <div className="flex justify-between gap-3">
            <span>{item.label}</span>
            <span className="font-semibold">
              {item.value.toLocaleString("es-CO")}
              {diagram.unit ? ` ${diagram.unit}` : ""}
            </span>
          </div>
          <div className="mt-1 h-3 rounded-full bg-[var(--slide-border)]">
            <div
              className="h-3 rounded-full"
              style={{
                backgroundColor: "var(--slide-bar)",
                width: `${Math.max(0, (item.value / max) * 100)}%`,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
