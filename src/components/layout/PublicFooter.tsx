import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { NewsletterForm } from "@/components/site/NewsletterForm";

export function PublicFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.15fr_0.65fr_0.65fr_1.25fr]">
        <div>
          <Link to="/"><Logo light /></Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-primary-foreground/65">El conocimiento abre caminos. Formación digital gratuita para personas que residen en Cartagena de Indias.</p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm text-primary-foreground/75"><MapPin className="h-4 w-4 text-gold" />Cartagena de Indias, Colombia</p>
        </div>
        <div>
          <h2 className="text-sm font-bold">Explora</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-primary-foreground/65">
            <Link to="/programas" className="hover:text-gold">Programas integrales</Link>
            <Link to="/cursos" className="hover:text-gold">Cursos cortos</Link>
            <Link to="/inteligencia-artificial" className="hover:text-gold">Inteligencia artificial</Link>
            <Link to="/blog" className="hover:text-gold">Actualidad</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold">NODOTECH</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-primary-foreground/65">
            <Link to="/nosotros" className="hover:text-gold">Nosotros</Link>
            <Link to="/contacto" className="hover:text-gold">Contacto</Link>
            <Link to="/verificar" className="hover:text-gold">Verificar certificado</Link>
            <Link to="/privacidad" className="hover:text-gold">Privacidad</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold">Aprende con nuestra comunidad</h2>
          <p className="mb-4 mt-3 text-sm leading-6 text-primary-foreground/65">Recibe nuevos cursos, artículos y oportunidades de formación.</p>
          <NewsletterForm dark />
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-site py-7">
          <p className="text-xs leading-5 text-primary-foreground/50">NODOTECH es una plataforma educativa independiente. No es una universidad ni una institución de educación superior. Sus certificados son de finalización, no constituyen títulos oficiales ni habilitan para el ejercicio profesional.</p>
          <p className="mt-4 text-xs text-primary-foreground/45">© NODOTECH · Tratamiento de datos conforme a la Ley 1581 de 2012.</p>
        </div>
      </div>
    </footer>
  );
}
