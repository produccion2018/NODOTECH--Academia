import { cn } from "@/lib/utils";

/** Etiquetas de herramientas o tecnologías. Muestra hasta `max` y resume el resto como "+N". */
export function TechTags({ items, max = 4, className }: { items: string[]; max?: number; className?: string }) {
  if (items.length === 0) return null;
  const visible = items.slice(0, max);
  const rest = items.length - visible.length;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Herramientas y temas">
      {visible.map((item) => (
        <li key={item} className="label-mono rounded-md border border-border bg-muted px-2 py-1 text-muted-foreground">
          {item}
        </li>
      ))}
      {rest > 0 && (
        <li className="label-mono rounded-md px-2 py-1 text-muted-foreground" aria-label={`${rest} más`}>
          +{rest}
        </li>
      )}
    </ul>
  );
}
