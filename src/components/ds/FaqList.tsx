import { useMemo, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export type Faq = { id: string; category: string; question: string; answer: string };

/** Preguntas frecuentes con filtro por categoría. Las preguntas vienen de la base (CMS). */
export function FaqList({ faqs, className }: { faqs: Faq[]; className?: string }) {
  const categories = useMemo(() => ["Todas", ...new Set(faqs.map((f) => f.category))], [faqs]);
  const [category, setCategory] = useState("Todas");
  const shown = category === "Todas" ? faqs : faqs.filter((f) => f.category === category);

  if (faqs.length === 0) return null;
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={cn(
              "min-h-10 rounded-full border px-4 text-sm font-semibold transition-colors",
              category === c ? "border-teal bg-teal/10 text-foreground" : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <Accordion type="single" collapsible className="mt-6 border-t border-border">
        {shown.map((f) => (
          <AccordionItem key={f.id} value={f.id} className="border-border">
            <AccordionTrigger className="py-5 text-base font-semibold text-foreground hover:no-underline">{f.question}</AccordionTrigger>
            <AccordionContent className="max-w-3xl text-sm leading-7 text-muted-foreground">{f.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
