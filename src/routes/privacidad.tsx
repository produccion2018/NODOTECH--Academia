import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";

const sections = [
  ["Responsable y alcance", "NODOTECH es responsable del tratamiento de los datos personales recibidos mediante su sitio y aula virtual. Esta política aplica a registros, solicitudes de inscripción, documentos de residencia, progreso académico, certificados, mensajes y suscripciones."],
  ["Datos que recolectamos", "Podemos solicitar nombre, correo, teléfono, identificación, fecha de nacimiento, dirección y soporte de residencia en Cartagena. También registramos el avance académico necesario para habilitar cursos y emitir certificados."],
  ["Finalidades", "Usamos la información para validar elegibilidad, administrar inscripciones, prestar el aula, guardar el progreso, verificar certificados, atender consultas y enviar novedades cuando existe autorización."],
  ["Documentos de residencia", "Los soportes se almacenan en un espacio privado. No se publican y solo están disponibles para la persona que los cargó y para administradores autorizados que revisan la solicitud."],
  ["Derechos del titular", "Puedes solicitar acceso, corrección, actualización o eliminación de tus datos, y revocar la autorización para novedades. Escribe mediante el formulario de contacto para iniciar la solicitud."],
  ["Conservación y seguridad", "Conservamos los datos durante el tiempo necesario para las finalidades descritas y aplicamos controles de acceso por cuenta y rol. Ningún sistema está exento de riesgos, por lo que recomendamos no enviar información innecesaria."],
  ["Naturaleza de los certificados", "NODOTECH no es una universidad ni una institución de educación superior. Sus certificados acreditan finalización, no son títulos oficiales y no habilitan para el ejercicio profesional."],
];

export const Route = createFileRoute("/privacidad")({
  head: () => ({ meta: [
    { title: "Privacidad y tratamiento de datos | NODOTECH" },
    { name: "description", content: "Política de privacidad y tratamiento de datos personales de NODOTECH conforme a la Ley 1581 de 2012 de Colombia." },
    { property: "og:title", content: "Privacidad | NODOTECH" },
    { property: "og:description", content: "Cómo cuidamos y utilizamos la información de nuestra comunidad." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <PublicLayout><PageHero eyebrow="Transparencia" title="Política de privacidad y tratamiento de datos" description="Información clara sobre qué datos usamos, para qué y cómo puedes ejercer tus derechos conforme a la Ley 1581 de 2012 de Colombia." /><section className="py-16"><div className="container-site max-w-3xl">{sections.map(([title, body], index) => <section key={title} className="border-b py-7 last:border-0"><span className="text-xs font-bold text-teal">0{index + 1}</span><h2 className="mt-2 text-xl font-extrabold text-primary">{title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p></section>)}</div></section></PublicLayout>;
}
