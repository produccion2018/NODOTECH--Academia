import { createFileRoute } from "@tanstack/react-router";
import { Clock3, MapPin, MessageSquareText } from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contacto")({
  head: () => ({ meta: [
    { title: "Contacto | NODOTECH" },
    { name: "description", content: "Resuelve dudas sobre cursos, programas, inscripciones y validación de residencia en NODOTECH." },
    { property: "og:title", content: "Contacto | NODOTECH" },
    { property: "og:description", content: "Estamos para orientarte en tu próximo paso de aprendizaje." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  return <PublicLayout><PageHero eyebrow="Hablemos" title="Una pregunta puede ser el comienzo" description="Si tienes dudas sobre programas, cursos o la validación de residencia, escríbenos desde este formulario." /><section className="py-16 sm:py-20"><div className="container-site grid gap-12 lg:grid-cols-[0.75fr_1.25fr]"><aside><h2 className="text-2xl font-extrabold text-primary">Estamos para orientarte</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Los mensajes llegan al espacio administrativo de NODOTECH para su revisión.</p><div className="mt-8 space-y-6"><div className="flex gap-4"><MapPin className="h-5 w-5 shrink-0 text-teal" /><div><h3 className="text-sm font-bold text-primary">Ubicación</h3><p className="mt-1 text-sm text-muted-foreground">Cartagena de Indias, Colombia</p></div></div><div className="flex gap-4"><Clock3 className="h-5 w-5 shrink-0 text-teal" /><div><h3 className="text-sm font-bold text-primary">Revisión</h3><p className="mt-1 text-sm text-muted-foreground">Consultas revisadas en días hábiles</p></div></div><div className="flex gap-4"><MessageSquareText className="h-5 w-5 shrink-0 text-teal" /><div><h3 className="text-sm font-bold text-primary">Temas frecuentes</h3><p className="mt-1 text-sm text-muted-foreground">Inscripciones, contenidos y certificados</p></div></div></div></aside><ContactForm /></div></section></PublicLayout>;
}
