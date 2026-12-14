import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 42" className={cn("h-10 w-10", className)} aria-hidden="true">
      <rect width="42" height="42" rx="13" className="fill-primary" />
      <path d="M12 29.5 21 20.5 30 11.5" fill="none" className="stroke-primary-foreground/45" strokeWidth="1.8" />
      <circle cx="12" cy="29.5" r="3.5" className="fill-teal" />
      <circle cx="21" cy="20.5" r="3.5" className="fill-teal" />
      <circle cx="30" cy="11.5" r="3.5" className="fill-gold" />
    </svg>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      {!compact && (
        <span className="font-heading text-xl font-extrabold tracking-tight">
          <span className={light ? "text-primary-foreground" : "text-primary"}>NODO</span>
          <span className="text-teal">TECH</span>
        </span>
      )}
    </span>
  );
}
