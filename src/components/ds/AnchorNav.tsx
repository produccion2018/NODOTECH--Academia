import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type Anchor = { id: string; label: string };

/** Menú de anclas fijo de una ficha (Programa, Cursada, Certificado...). Se desplaza en horizontal en móvil. */
export function AnchorNav({ anchors, className }: { anchors: Anchor[]; className?: string }) {
  const [active, setActive] = useState(anchors[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    anchors.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [anchors]);

  return (
    <nav aria-label="Secciones de la página" className={cn("sticky top-20 z-30 border-b border-border bg-background/95 backdrop-blur", className)}>
      <ul className="container-site flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
        {anchors.map(({ id, label }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold transition-colors",
                active === id ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
