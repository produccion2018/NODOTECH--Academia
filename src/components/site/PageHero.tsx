import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-20">
      <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-site relative">
        <span className="eyebrow text-gold">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-primary-foreground/75">{description}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
