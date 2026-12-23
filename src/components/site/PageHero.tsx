import type { ReactNode } from "react";

/** Encabezado oscuro de las páginas internas del sitio público. */
export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="dark relative overflow-hidden border-b border-border bg-background py-14 text-foreground sm:py-20">
      <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative">
        <p className="label-mono uppercase text-teal">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
