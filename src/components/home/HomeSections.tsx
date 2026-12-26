import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Bot, Check, CircleDollarSign, Laptop2, Lightbulb, MapPin, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { FaqList, Section, SectionHeader, type Faq } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { courses, programs } from "@/data/catalog";
import { virtualTeachers } from "@/data/people";
import { usePublishedPosts } from "@/lib/blog";

export function IntroSection() {
  const benefits = [
    { icon: CircleDollarSign, title: "Gratuito de verdad", text: "Sin matrículas, mensualidades ni cobros ocultos." },
    { icon: Laptop2, title: "A tu propio ritmo", text: "Clases y materiales disponibles desde cualquier dispositivo." },
    { icon: Lightbulb, title: "Aprender haciendo", text: "Actividades y proyectos que convierten ideas en evidencia." },
    { icon: BadgeCheck, title: "Progreso verificable", text: "Completa un recorrido y obtén un certificado de finalización." },
  ];
  return (
    <Section>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <SectionHeader label="Qué es NODOTECH" title="Una puerta de entrada al mundo digital" />
        <p className="max-w-xl text-base leading-8 text-muted-foreground lg:justify-self-end">
          Somos una plataforma educativa independiente para residentes de Cartagena. Creamos recorridos claros para que empieces desde cero,
          practiques con propósito y construyas habilidades que puedas demostrar.
        </p>
      </div>
      <ul className="mt-10 grid divide-y divide-border rounded-xl border border-border bg-card sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {benefits.map(({ icon: Icon, title, text }) => (
          <li key={title} className="p-6 sm:[&:nth-child(-n+2)]:border-b sm:[&:nth-child(-n+2)]:border-border lg:[&:nth-child(-n+2)]:border-b-0">
            <Icon className="h-6 w-6 text-teal" aria-hidden="true" />
            <h3 className="mt-4 text-base font-bold text-foreground">{title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** «De 4 a 12 semanas», según las duraciones publicadas. */
function durationRange(items: { duration: string }[], unit: string) {
  const values = items.map((item) => parseInt(item.duration, 10)).filter((n) => !Number.isNaN(n));
  return `De ${Math.min(...values)} a ${Math.max(...values)} ${unit}`;
}

/** Curso o carrera, lado a lado. Las cifras salen del catálogo. */
export function FormatsSection() {
  const formats = [
    {
      title: "Curso",
      tagline: "Una habilidad concreta",
      points: [durationRange(courses, "semanas"), "Un solo tema, con práctica en cada clase", "Certificado al completarlo"],
      to: "/cursos" as const,
      action: `Ver los ${courses.length} cursos`,
    },
    {
      title: "Carrera",
      tagline: "Un área completa, desde cero",
      points: [durationRange(programs, "meses"), "Varias etapas que avanzan de lo básico a lo completo", "Proyecto final y certificado al completarla"],
      to: "/programas" as const,
      action: `Ver las ${programs.length} carreras`,
    },
  ];
  return (
    <Section>
      <SectionHeader label="Curso o carrera" title="Dos formas de aprender, las dos gratis" />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {formats.map(({ title, tagline, points, to, action }) => (
          <article key={title} className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h3 className="text-2xl font-extrabold text-foreground sm:text-3xl">{title}</h3>
            <p className="mt-1 text-muted-foreground">{tagline}</p>
            <ul className="mb-7 mt-6 space-y-3 border-t border-border pt-6">
              {points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-foreground">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <Button asChild variant="outline" size="cta" className="mt-auto w-full sm:w-fit">
              <Link to={to}>
                {action}
                <ArrowRight />
              </Link>
            </Button>
          </article>
        ))}
      </div>
      <p className="mt-5 rounded-xl border-l-4 border-gold bg-mist px-4 py-3 text-sm leading-6 text-foreground">
        Elige con calma: cada persona puede inscribirse una sola vez, en una carrera o en un curso.
      </p>
    </Section>
  );
}

export function AiSection() {
  const items = [
    { icon: MessageCircle, title: "Mejores preguntas", text: "Contexto, objetivos y formato para conversar con IA." },
    { icon: ShieldCheck, title: "Uso responsable", text: "Verificación, privacidad y decisiones con criterio humano." },
    { icon: Bot, title: "Procesos inteligentes", text: "Identifica tareas que puedes simplificar y automatizar." },
    { icon: Sparkles, title: "Práctica aplicada", text: "Ejercicios conectados con estudio, trabajo y proyectos." },
  ];
  return (
    <Section tone="muted">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeader
            label="Inteligencia artificial"
            title="Tecnología que potencia tu criterio, no que lo reemplaza"
            lead="Aprende a usar herramientas de IA con instrucciones claras, verificación y responsabilidad. Nuestros profesores virtuales son personajes educativos, no personas reales."
          />
          <Button asChild size="cta" className="mt-7">
            <Link to="/inteligencia-artificial">
              Explorar IA y automatización
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {items.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-xl border border-border bg-card p-4 sm:p-5">
              <Icon className="h-5 w-5 text-teal" aria-hidden="true" />
              <h3 className="mt-3 font-bold text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function MethodSection() {
  const steps = [
    { title: "Explora", text: "Compara rutas y cursos según tus intereses." },
    { title: "Inscríbete", text: "Crea tu cuenta y comparte tu soporte de residencia." },
    { title: "Validamos", text: "El equipo revisa tu solicitud y habilita tu aula." },
    { title: "Aprende y crea", text: "Completa clases, practica y emite tu certificado." },
  ];
  return (
    <Section>
      <SectionHeader label="Cómo funciona" title="De la curiosidad a tu primer proyecto" />
      <ol className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
        {steps.map(({ title, text }, index) => (
          <li key={title} className="bg-card p-6">
            <span className="label-mono text-teal">Paso {String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-lg font-bold text-foreground">{title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function TeachersSection() {
  return (
    <Section tone="muted">
      <SectionHeader
        label="Profesores virtuales"
        title="Una guía para cada área de conocimiento"
        lead="Personajes educativos creados por NODOTECH para acompañar los contenidos. No son personas reales ni docentes contratados."
      />
      <ul
        tabIndex={0}
        aria-label="Profesores virtuales"
        className="-mx-5 mt-10 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
      >
        {virtualTeachers.slice(0, 4).map((teacher) => (
          <li key={teacher.name} className="w-64 shrink-0 snap-start sm:w-auto rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy font-heading text-base font-extrabold text-white" aria-hidden="true">
                {teacher.initials}
              </span>
              <div>
                <h3 className="font-bold text-foreground">{teacher.name}</h3>
                <span className="label-mono uppercase text-teal">Personaje virtual</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{teacher.specialty}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const faqs: Faq[] = [
  { id: "costo", category: "Inscripción", question: "¿NODOTECH tiene algún costo?", answer: "No. Los programas, cursos y certificados de finalización son gratuitos en esta etapa." },
  {
    id: "quien",
    category: "Inscripción",
    question: "¿Quién puede inscribirse?",
    answer: "Personas que residen en Cartagena de Indias y puedan presentar un soporte de residencia junto con sus datos de identificación.",
  },
  {
    id: "una-vez",
    category: "Inscripción",
    question: "¿Puedo inscribirme en más de una carrera o curso?",
    answer: "No. Cada persona puede inscribirse una sola vez, en una carrera o en un curso, y la solicitud queda asociada a su documento. Revisa el temario antes de elegir.",
  },
  {
    id: "titulo",
    category: "Certificado",
    question: "¿Los certificados son títulos oficiales?",
    answer: "No. Son certificados de finalización de NODOTECH. No contamos con aval académico externo y no habilitan para el ejercicio profesional.",
  },
  {
    id: "previos",
    category: "Cursada",
    question: "¿Necesito conocimientos previos?",
    answer: "No para los recorridos marcados como principiantes. Cada curso indica su nivel y las habilidades que practicarás.",
  },
  {
    id: "celular",
    category: "Cursada",
    question: "¿Puedo estudiar desde mi celular?",
    answer: "Sí. El aula está diseñada para computadores, tabletas y celulares. Algunos proyectos serán más cómodos en un computador.",
  },
];

const requirements = [
  "Residir en Cartagena de Indias",
  "Tener un correo electrónico activo",
  "Presentar identificación y soporte de residencia",
  "Contar con acceso a internet y disposición para practicar",
];

export function RequirementsFaqSection() {
  return (
    <Section id="preguntas">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeader label="Requisitos" title="Lo esencial para empezar" />
          <ul className="mt-7 space-y-4">
            {requirements.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-7 flex gap-2 rounded-xl border border-border bg-muted p-4 text-xs leading-5 text-muted-foreground">
            <MapPin className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
            La validación de residencia hace parte del proceso y protege el propósito local de la plataforma.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-foreground">Preguntas frecuentes</h2>
          <FaqList className="mt-5" faqs={faqs} />
        </div>
      </div>
    </Section>
  );
}

export function BlogSection() {
  const posts = usePublishedPosts().data ?? [];
  if (posts.length === 0) return null;
  return (
    <Section tone="muted">
      <SectionHeader
        label="Actualidad y oportunidades"
        title="Ideas para seguir aprendiendo"
        action={
          <Button asChild variant="outline" className="min-h-11">
            <Link to="/blog">
              Ver el blog
              <ArrowRight />
            </Link>
          </Button>
        }
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <article key={post.slug} className="group overflow-hidden rounded-xl border border-border bg-card">
            <Link to="/blog/$slug" params={{ slug: post.slug }} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
              <img src={post.image} alt={post.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" />
            </Link>
            <div className="p-5">
              <p className="label-mono uppercase text-teal">
                {post.category} · {post.readTime}
              </p>
              <h3 className="mt-2 text-lg font-bold leading-snug text-foreground">
                <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-teal">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function FinalCta() {
  return (
    <Section tone="dark" className="relative overflow-hidden">
      <div className="relative mx-auto max-w-2xl text-center">
        <p className="label-mono uppercase text-teal">Tu próximo paso</p>
        <h2 className="mt-4 text-balance text-3xl font-extrabold text-foreground sm:text-4xl">Hoy puede empezar una habilidad que cambie tu camino</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Explora el catálogo, crea tu cuenta y solicita tu cupo sin costo.</p>
        <Button asChild size="cta" className="mt-7">
          <Link to="/inscribirme">
            Quiero inscribirme
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
