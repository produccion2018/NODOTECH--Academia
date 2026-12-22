import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Barra inferior de inscripción que aparece al desplazarse más allá de `offset` píxeles. */
export function StickyCta({ title, detail, action, offset = 480 }: { title: string; detail?: string; action: ReactNode; offset?: number }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return (
    <div
      aria-hidden={!shown}
      className={cn(
        "dark fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur transition-transform duration-300",
        shown ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <div className="container-site flex items-center justify-between gap-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-foreground">{title}</p>
          {detail && <p className="truncate text-xs text-muted-foreground">{detail}</p>}
        </div>
        <div className="shrink-0">{action}</div>
      </div>
    </div>
  );
}
