import { ArrowDown, ArrowRight } from "lucide-react";
import type { SlideDiagram } from "@/data/curriculum-types";
import { InlineText } from "./RichText";

/** Diagramas de las diapositivas: flujo, comparación, tabla y barras. */
export function Diagram({ diagram }: { diagram: SlideDiagram }) {
  if (diagram.kind === "flujo")
    return (
      <ol className="mt-6 flex max-w-5xl flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        {diagram.steps.map((step, i) => (
          <li key={i} className="flex flex-col items-center gap-2 sm:flex-row">
            {i > 0 && (
              <>
                <ArrowDown className="size-5 shrink-0 text-teal sm:hidden" aria-hidden="true" />
                <ArrowRight
                  className="hidden size-5 shrink-0 text-teal sm:block"
                  aria-hidden="true"
                />
              </>
            )}
            <span className="w-full rounded-xl border border-teal/50 bg-teal/10 px-4 py-3 text-center text-base font-semibold sm:w-auto sm:max-w-56">
              <InlineText text={step} />
            </span>
          </li>
        ))}
      </ol>
    );

  if (diagram.kind === "comparacion")
    return (
      <div className="mt-6 grid max-w-5xl gap-3 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
        {diagram.columns.map((column, i) => (
          <div key={i} className="rounded-xl border border-border bg-black/30 p-4">
            <p className="font-bold text-teal">
              <InlineText text={column.title} />
            </p>
            <ul className="mt-2 space-y-1.5 text-base leading-6 text-foreground/85">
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
        className="mt-6 max-w-5xl overflow-x-auto rounded-xl border border-border bg-black/30"
        tabIndex={0}
        role="group"
        aria-label="Tabla de la diapositiva"
      >
        <table className="w-full text-left text-sm sm:text-base">
          <thead>
            <tr>
              {diagram.headers.map((header, i) => (
                <th
                  key={i}
                  scope="col"
                  className="border-b border-border px-3 py-2.5 font-bold text-teal sm:px-4"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {diagram.rows.map((row, i) => (
              <tr key={i} className="border-b border-border/60 last:border-0">
                {row.map((cell, j) => (
                  <td key={j} className="px-3 py-2.5 align-top text-foreground/85 sm:px-4">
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
    <ul className="mt-6 max-w-3xl space-y-3">
      {diagram.items.map((item, i) => (
        <li key={i}>
          <div className="flex justify-between gap-3 text-base">
            <span>{item.label}</span>
            <span className="font-semibold">
              {item.value.toLocaleString("es-CO")}
              {diagram.unit ? ` ${diagram.unit}` : ""}
            </span>
          </div>
          <div className="mt-1 h-3 rounded-full bg-border/60">
            <div
              className="h-3 rounded-full bg-teal"
              style={{ width: `${Math.max(0, (item.value / max) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
