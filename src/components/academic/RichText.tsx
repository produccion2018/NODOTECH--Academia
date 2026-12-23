import { cn } from "@/lib/utils";

/** Texto con fragmentos de `código` y **negrita** en línea. */
export function InlineText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) =>
        part.length > 2 && part.startsWith("`") && part.endsWith("`") ? (
          <code
            key={i}
            className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.88em] [font-variant-ligatures:none] text-foreground [overflow-wrap:anywhere]"
          >
            {part.slice(1, -1)}
          </code>
        ) : part.length > 4 && part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-bold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Teoría de una clase: párrafos, subtítulos con «## » y listas con «- ». */
export function TheoryText({ text, className }: { text: string; className?: string }) {
  const blocks = text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
  return (
    <div className={cn("space-y-4 text-base leading-7 text-foreground/85", className)}>
      {blocks.map((block, i) => {
        if (block.startsWith("## "))
          return (
            <h3 key={i} className="pt-3 text-lg font-bold text-foreground">
              {block.slice(3)}
            </h3>
          );
        const rows = block.split("\n");
        if (rows.every((row) => row.startsWith("- ")))
          return (
            <ul key={i} className="list-disc space-y-2 pl-5">
              {rows.map((row, j) => (
                <li key={j}>
                  <InlineText text={row.slice(2)} />
                </li>
              ))}
            </ul>
          );
        return (
          <p key={i} className="whitespace-pre-line">
            <InlineText text={block} />
          </p>
        );
      })}
    </div>
  );
}
