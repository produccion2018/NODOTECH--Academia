import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Column<T> = { key: string; header: string; cell: (row: T) => ReactNode; className?: string; primary?: boolean };

/**
 * Tabla del panel. En pantallas medianas y grandes es una tabla; en el teléfono cada fila
 * pasa a ser un bloque con sus datos apilados, sin desplazamiento horizontal.
 */
export function ResponsiveTable<T>({
  rows,
  columns,
  rowKey,
  caption,
  empty = "No hay registros todavía.",
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  caption: string;
  empty?: string;
}) {
  if (rows.length === 0) {
    return <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">{empty}</p>;
  }
  const primary = columns.find((c) => c.primary) ?? columns[0];
  if (!primary) return null;
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="hidden w-full text-sm md:table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border text-left text-xs text-muted-foreground">
            {columns.map((c) => (
              <th key={c.key} scope="col" className={cn("px-4 py-3 font-semibold", c.className)}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-b border-border last:border-0 hover:bg-muted/50">
              {columns.map((c) => (
                <td key={c.key} className={cn("px-4 py-3 align-middle text-foreground [overflow-wrap:anywhere]", c.className)}>
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="divide-y divide-border md:hidden" aria-label={caption}>
        {rows.map((row) => (
          <li key={rowKey(row)} className="p-4">
            <div className="font-semibold text-foreground [overflow-wrap:anywhere]">{primary.cell(row)}</div>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
              {columns
                .filter((c) => c !== primary)
                .map((c) => (
                  <div key={c.key} className="contents">
                    <dt className="text-muted-foreground">{c.header}</dt>
                    <dd className="min-w-0 text-foreground [overflow-wrap:anywhere]">{c.cell(row)}</dd>
                  </div>
                ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
