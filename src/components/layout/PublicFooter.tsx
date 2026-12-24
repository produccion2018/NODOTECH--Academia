import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NewsletterForm } from "@/components/site/NewsletterForm";

const groups = [
  {
    title: "Explora",
    links: [
      { to: "/programas", label: "Carreras" },
      { to: "/cursos", label: "Cursos" },
      { to: "/inteligencia-artificial", label: "Inteligencia artificial" },
      { to: "/blog", label: "Blog" },
    ],
  },
  {
    title: "NODOTECH",
    links: [
      { to: "/nosotros", label: "Nosotros" },
      { to: "/contacto", label: "Contacto" },
      { to: "/verificar", label: "Verificar certificado" },
      { to: "/privacidad", label: "Privacidad" },
    ],
  },
] as const;

export function PublicFooter() {
  return (
    <footer className="dark border-t border-border bg-background text-foreground">
      <p className="container-site text-balance border-b border-border py-12 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:py-16 sm:text-6xl lg:text-7xl">
        El conocimiento <span className="text-teal">abre caminos.</span>
      </p>
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.15fr_0.65fr_0.65fr_1.25fr]">
        <div>
          <Link to="/" aria-label="NODOTECH, ir al inicio">
            <Logo />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
            Formación digital gratuita para personas que residen en Cartagena de Indias.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-gold" />
            Cartagena de Indias, Colombia
          </p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="label-mono uppercase text-muted-foreground">{group.title}</h2>
            <ul className="mt-3 flex flex-col">
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="inline-flex min-h-11 items-center text-sm text-foreground/80 transition-colors hover:text-teal">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="label-mono uppercase text-muted-foreground">Novedades</h2>
          <p className="mb-4 mt-3 text-sm leading-6 text-muted-foreground">Recibe nuevos cursos, artículos y oportunidades de formación.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site py-7">
          <p className="text-xs leading-5 text-muted-foreground">
            NODOTECH es una plataforma educativa independiente. No es una universidad ni una institución de educación superior. Sus certificados son
            de finalización, no constituyen títulos oficiales ni habilitan para el ejercicio profesional.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">© NODOTECH · Tratamiento de datos conforme a la Ley 1581 de 2012.</p>
        </div>
      </div>
    </footer>
  );
}
