import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <span className={cn("eyebrow", invert && "text-gold")}>{eyebrow}</span>
      <h2 className={cn("mt-4 text-balance text-3xl font-extrabold leading-tight sm:text-4xl", invert ? "text-primary-foreground" : "text-primary")}>
        {title}
      </h2>
      {description && <p className={cn("mt-4 text-base leading-7", invert ? "text-primary-foreground/70" : "text-muted-foreground")}>{description}</p>}
    </div>
  );
}
