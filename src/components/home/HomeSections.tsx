import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Bot, Check, ChevronRight, CircleDollarSign, FileCheck2, Laptop2, Lightbulb, MapPin, MessageCircle, Rocket, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/site/CourseCard";
import { ProgramCard } from "@/components/site/ProgramCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { courses, programs } from "@/data/catalog";
import { posts } from "@/data/posts";
import { virtualTeachers } from "@/data/people";

export function IntroSection() {
  const benefits = [
    { icon: CircleDollarSign, title: "Gratuito de verdad", text: "Sin matrículas, mensualidades ni cobros ocultos." },
    { icon: Laptop2, title: "A tu propio ritmo", text: "Clases y materiales disponibles desde cualquier dispositivo." },
    { icon: Lightbulb, title: "Aprender haciendo", text: "Actividades y proyectos que convierten ideas en evidencia." },
    { icon: BadgeCheck, title: "Progreso verificable", text: "Completa un recorrido y obtén un certificado de finalización." },
  ];
  return (
    <section className="py-20 sm:py-24">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading eyebrow="Qué es NODOTECH" title="Una puerta de entrada al mundo digital" />
          <p className="max-w-xl text-base leading-8 text-muted-foreground lg:justify-self-end">Somos una plataforma educativa independiente para residentes de Cartagena. Creamos recorridos claros para que empieces desde cero, practiques con propósito y construyas habilidades que puedas demostrar.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border bg-card p-6"><Icon className="h-7 w-7 text-teal" /><h3 className="mt-5 text-lg font-bold text-primary">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function ProgramsSection() {
  return (
    <section className="bg-mist py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Programas integrales" title="Elige una ruta. Construye tu futuro." description="Recorridos organizados para pasar de los fundamentos a proyectos cada vez más completos." /><Button asChild variant="outline" className="w-fit"><Link to="/programas">Ver los {programs.length} programas<ArrowRight className="h-4 w-4" /></Link></Button></div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">{programs.slice(0, 4).map((program) => <ProgramCard key={program.slug} program={program} />)}</div>
      </div>
    </section>
  );
}

export function CoursesSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Cursos cortos" title="Una habilidad nueva empieza con una clase" description="Cursos enfocados para aprender algo útil sin comprometerte con una ruta larga." /><Button asChild variant="outline" className="w-fit"><Link to="/cursos">Explorar cursos<ArrowRight className="h-4 w-4" /></Link></Button></div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{courses.filter((course) => course.featured).slice(0, 3).map((course) => <CourseCard key={course.slug} course={course} />)}</div>
      </div>
    </section>
  );
}

export function AiSection() {
  return (
    <section className="bg-primary py-20 text-primary-foreground sm:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
        <div><SectionHeading eyebrow="Inteligencia artificial" title="Tecnología que potencia tu criterio, no que lo reemplaza" description="Aprende a usar herramientas de IA con instrucciones claras, verificación y responsabilidad. Nuestros profesores virtuales son personajes educativos, no personas reales." invert /><Button asChild className="mt-7 bg-gold text-primary hover:bg-gold/90"><Link to="/inteligencia-artificial">Explorar IA y automatización<ArrowRight className="h-4 w-4" /></Link></Button></div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[{ icon: MessageCircle, title: "Mejores preguntas", text: "Contexto, objetivos y formato para conversar con IA." }, { icon: ShieldCheck, title: "Uso responsable", text: "Verificación, privacidad y decisiones con criterio humano." }, { icon: Bot, title: "Procesos inteligentes", text: "Identifica tareas que puedes simplificar y automatizar." }, { icon: Sparkles, title: "Práctica aplicada", text: "Ejercicios conectados con estudio, trabajo y proyectos." }].map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-6"><Icon className="h-6 w-6 text-gold" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-primary-foreground/60">{text}</p></div>)}
        </div>
      </div>
    </section>
  );
}

export function MethodSection() {
  const steps = [
    { icon: Lightbulb, title: "Explora", text: "Compara rutas y cursos según tus intereses." },
    { icon: FileCheck2, title: "Inscríbete", text: "Crea tu cuenta y comparte tu soporte de residencia." },
    { icon: Users, title: "Validamos", text: "El equipo revisa tu solicitud y habilita tu aula." },
    { icon: Rocket, title: "Aprende y crea", text: "Completa clases, practica y emite tu certificado." },
  ];
  return (
    <section className="py-20 sm:py-24"><div className="container-site"><SectionHeading eyebrow="Cómo funciona" title="De la curiosidad a tu primer proyecto" align="center" /><div className="relative mt-12 grid gap-5 md:grid-cols-4">{steps.map(({ icon: Icon, title, text }, index) => <div key={title} className="relative rounded-2xl border bg-card p-6 text-center"><span className="absolute right-4 top-3 font-heading text-4xl font-extrabold text-mist">0{index + 1}</span><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal"><Icon className="h-6 w-6" /></span><h3 className="mt-5 text-lg font-bold text-primary">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div>)}</div></div></section>
  );
}

export function TeachersSection() {
  return (
    <section className="bg-mist py-20 sm:py-24"><div className="container-site"><SectionHeading eyebrow="Profesores virtuales" title="Una guía para cada área de conocimiento" description="Personajes educativos creados por NODOTECH para acompañar los contenidos. No son personas reales ni docentes contratados." /><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{virtualTeachers.slice(0, 4).map((teacher) => <div key={teacher.name} className="rounded-2xl border bg-card p-5"><div className="flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary font-heading text-lg font-extrabold text-primary-foreground">{teacher.initials}</span><div><h3 className="font-bold text-primary">{teacher.name}</h3><span className="text-[0.65rem] font-bold uppercase tracking-wider text-teal">Personaje virtual</span></div></div><p className="mt-4 text-sm leading-6 text-muted-foreground">{teacher.specialty}</p></div>)}</div></div></section>
  );
}

const faqs = [
  ["¿NODOTECH tiene algún costo?", "No. Los programas, cursos y certificados de finalización son gratuitos en esta etapa."],
  ["¿Quién puede inscribirse?", "Personas que residen en Cartagena de Indias y puedan presentar un soporte de residencia junto con sus datos de identificación."],
  ["¿Los certificados son títulos oficiales?", "No. Son certificados de finalización de NODOTECH. No contamos con aval académico externo y no habilitan para el ejercicio profesional."],
  ["¿Necesito conocimientos previos?", "No para los recorridos marcados como principiantes. Cada curso indica su nivel y las habilidades que practicarás."],
  ["¿Puedo estudiar desde mi celular?", "Sí. El aula está diseñada para computadores, tabletas y celulares. Algunos proyectos serán más cómodos en un computador."],
];

export function RequirementsFaqSection() {
  return (
    <section className="py-20 sm:py-24"><div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><SectionHeading eyebrow="Requisitos" title="Lo esencial para empezar" /><ul className="mt-7 space-y-4">{["Residir en Cartagena de Indias", "Tener un correo electrónico activo", "Presentar identificación y soporte de residencia", "Contar con acceso a internet y disposición para practicar"].map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal"><Check className="h-3.5 w-3.5" /></span>{item}</li>)}</ul><p className="mt-7 flex gap-2 rounded-xl bg-mist p-4 text-xs leading-5 text-muted-foreground"><MapPin className="h-5 w-5 shrink-0 text-teal" />La validación de residencia hace parte del proceso y protege el propósito local de la plataforma.</p></div><div><h2 className="text-2xl font-extrabold text-primary">Preguntas frecuentes</h2><div className="mt-5 divide-y rounded-2xl border bg-card px-6">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-primary">{question}<ChevronRight className="h-4 w-4 shrink-0 text-teal transition group-open:rotate-90" /></summary><p className="mt-3 text-sm leading-6 text-muted-foreground">{answer}</p></details>)}</div></div></div></section>
  );
}

export function BlogSection() {
  return (
    <section className="bg-mist py-20 sm:py-24"><div className="container-site"><div className="flex items-end justify-between gap-5"><SectionHeading eyebrow="Actualidad y oportunidades" title="Ideas para seguir aprendiendo" /><Button asChild variant="outline" className="hidden w-fit sm:inline-flex"><Link to="/blog">Ver el blog<ArrowRight className="h-4 w-4" /></Link></Button></div><div className="mt-10 grid gap-6 md:grid-cols-3">{posts.slice(0, 3).map((post) => <article key={post.slug} className="group"><Link to="/blog/$slug" params={{ slug: post.slug }} className="block overflow-hidden rounded-2xl"><img src={post.image} alt="" className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105" /></Link><p className="mt-5 text-xs font-bold uppercase tracking-wider text-teal">{post.category} · {post.readTime}</p><h3 className="mt-2 text-xl font-bold leading-snug text-primary"><Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link></h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{post.excerpt}</p></article>)}</div></div></section>
  );
}

export function FinalCta() {
  return <section className="py-20"><div className="container-site relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12"><div className="hero-grid absolute inset-0 opacity-50" /><div className="relative"><span className="eyebrow text-gold">Tu próximo paso</span><h2 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-extrabold sm:text-4xl">Hoy puede empezar una habilidad que cambie tu camino</h2><p className="mx-auto mt-4 max-w-xl text-primary-foreground/70">Explora el catálogo, crea tu cuenta y solicita tu cupo sin costo.</p><Button asChild size="lg" className="mt-7 bg-teal text-accent-foreground hover:bg-teal/90"><Link to="/inscribirme">Quiero inscribirme<ArrowRight className="h-4 w-4" /></Link></Button></div></div></section>;
}
