import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Clock3, FolderOpen, GraduationCap, Layers, Signal, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { SlideDeck } from "@/components/academic/SlideDeck";
import { Logo } from "@/components/brand/Logo";
import {
  AnchorNav,
  ConfirmAction,
  EmptyState,
  FactList,
  FaqList,
  FormField,
  ProgramTile,
  ResponsiveTable,
  Section,
  SectionHeader,
  Stat,
  StatusBadge,
  StickyCta,
  TechTags,
  type Column,
  type Faq,
  type ProgramTileData,
} from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { courses, programs, type Course } from "@/data/catalog";
import { javascriptVariables } from "@/data/presentations/javascript-variables";

/**
 * Página interna de muestra del sistema visual (etapa 2 del plan). No se enlaza desde el sitio
 * y no se indexa. Usa solo datos reales del catálogo y textos que ya existen en el sitio.
 */
export const Route = createFileRoute("/sistema-visual")({
  head: () => ({
    meta: [{ title: "Sistema visual | NODOTECH" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: DesignSystemPage,
});

const anchors = [
  { id: "marca", label: "Marca" },
  { id: "tipografia", label: "Tipografía" },
  { id: "botones", label: "Botones" },
  { id: "catalogo", label: "Catálogo" },
  { id: "ficha", label: "Ficha" },
  { id: "formularios", label: "Formularios" },
  { id: "panel", label: "Panel" },
  { id: "preguntas", label: "Preguntas" },
  { id: "presentacion", label: "Presentación" },
];

const swatches = [
  { name: "Navy", token: "--navy", use: "Fondo de marca y tema oscuro" },
  { name: "Teal", token: "--teal", use: "Acciones y enlaces" },
  { name: "Dorado", token: "--gold", use: "Acento puntual" },
  { name: "Grafito", token: "--graphite", use: "Texto secundario" },
  { name: "Niebla", token: "--mist", use: "Fondos suaves" },
];

// Preguntas tomadas de lo que el sitio ya afirma hoy (pie de página y portada).
const faqs: Faq[] = [
  { id: "costo", category: "Inscripción", question: "¿Cuánto cuesta estudiar en NODOTECH?", answer: "La formación es gratuita." },
  { id: "quien", category: "Inscripción", question: "¿Quién puede inscribirse?", answer: "En esta primera etapa, personas que residen en Cartagena de Indias." },
  { id: "certificado", category: "Certificado", question: "¿Qué certificado recibo?", answer: "Un certificado de finalización de NODOTECH con código verificable. No es un título oficial ni habilita para el ejercicio profesional." },
];

function tileFromProgram(slug: string): ProgramTileData | undefined {
  const p = programs.find((x) => x.slug === slug);
  if (!p) return undefined;
  const tags = courses.filter((c) => p.courseSlugs.includes(c.slug)).map((c) => c.title);
  return { kind: "carrera", slug: p.slug, title: p.title, summary: p.summary, category: p.area, duration: p.duration, tags };
}

function tileFromCourse(c: Course): ProgramTileData {
  return { kind: "curso", slug: c.slug, title: c.title, summary: c.summary, category: c.category, duration: c.duration, tags: c.skills };
}

const tableColumns: Column<Course>[] = [
  { key: "title", header: "Curso", primary: true, cell: (c) => c.title },
  { key: "category", header: "Categoría", cell: (c) => c.category },
  { key: "duration", header: "Duración", cell: (c) => (c.hours > 0 ? c.duration : "A definir") },
  {
    key: "status",
    header: "Temario",
    cell: (c) => <StatusBadge status={c.syllabusStatus === "propuesta" ? "en revisión" : "borrador"} />,
  },
];

function DesignSystemPage() {
  const fullStack = programs[0];
  const tiles = [tileFromProgram("desarrollo-full-stack"), ...courses.filter((c) => c.featured).slice(0, 3).map(tileFromCourse)].filter(
    (t): t is ProgramTileData => Boolean(t),
  );

  return (
    <div className="pb-24">
      <header className="dark border-b border-border">
        <div className="container-site flex h-20 items-center justify-between gap-4">
          <Link to="/" aria-label="NODOTECH, ir al inicio">
            <Logo />
          </Link>
          <span className="label-mono uppercase text-muted-foreground">Sistema visual · etapa 2</span>
        </div>
      </header>

      <Section tone="dark" className="pt-14 sm:pt-20">
        <p className="label-mono uppercase text-teal">Página interna de muestra</p>
        <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] text-foreground sm:text-6xl">
          El sistema visual de NODOTECH
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Colores, tipografía y componentes que comparten el sitio público, el campus y el panel. Los ejemplos usan la oferta académica real
          cargada hoy.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="cta" asChild>
            <a href="#catalogo">
              Ver componentes <ArrowRight />
            </a>
          </Button>
          <Button size="cta" variant="outline" asChild>
            <a href="#panel">Ver el panel</a>
          </Button>
        </div>
      </Section>

      <AnchorNav anchors={anchors} />

      <Section id="marca">
        <SectionHeader label="Marca" title="Logotipo y colores" lead="El logotipo no cambia. Se ve igual sobre fondo claro y oscuro." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex h-32 items-center justify-center rounded-xl border border-border bg-background">
            <Logo />
          </div>
          <div className="dark flex h-32 items-center justify-center rounded-xl border border-border">
            <Logo />
          </div>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {swatches.map((s) => (
            <li key={s.token} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="h-20" style={{ background: `var(${s.token})` }} />
              <div className="p-3">
                <p className="text-sm font-semibold text-foreground">{s.name}</p>
                <p className="label-mono text-muted-foreground">{s.token}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tipografia" tone="muted">
        <SectionHeader label="Tipografía" title="Tres familias, una jerarquía" />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="label-mono text-muted-foreground">Plus Jakarta Sans · títulos</p>
            <p className="mt-3 font-heading text-4xl font-extrabold text-foreground">Aa 48/40</p>
            <p className="mt-2 font-heading text-2xl font-bold text-foreground">Título de sección</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="label-mono text-muted-foreground">Inter · texto</p>
            <p className="mt-3 text-base leading-7 text-foreground">
              Texto de lectura a 16 px con interlineado amplio. Pensado para leer temarios y consignas desde el teléfono.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="label-mono text-muted-foreground">JetBrains Mono · rótulos y código</p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-navy p-4 font-mono text-sm text-white">
              <code>{'const curso = "Python";\nconsole.log(curso);'}</code>
            </pre>
          </div>
        </div>
      </Section>

      <Section id="botones">
        <SectionHeader label="Botones" title="Acciones claras, objetivos táctiles de 44 px o más" />
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {(["light", "dark"] as const).map((tone) => (
            <div key={tone} className={tone === "dark" ? "dark rounded-xl border border-border p-6" : "rounded-xl border border-border bg-card p-6"}>
              <p className="label-mono uppercase text-muted-foreground">{tone === "dark" ? "Fondo oscuro" : "Fondo claro"}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button size="cta">Inscribirme</Button>
                <Button size="cta" variant="outline">
                  Ver temario
                </Button>
                <Button size="cta" variant="ghost">
                  Cancelar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="catalogo" tone="dark">
        <SectionHeader
          label="Catálogo"
          title="Tarjetas compactas"
          lead="Tipo, nombre, bajada, herramientas y duración. Si un dato no está cargado se muestra «A definir»."
          action={
            <Button variant="outline" asChild>
              <Link to="/programas">Ver todo el catálogo</Link>
            </Button>
          }
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <ProgramTile key={t.slug} item={t} index={i} />
          ))}
        </div>
      </Section>

      <Section id="ficha">
        <SectionHeader label="Ficha de programa" title={fullStack?.title ?? "Programa"} lead={fullStack?.summary} />
        <FactList
          className="mt-8"
          facts={[
            { label: "Duración", value: fullStack?.duration, icon: Clock3 },
            { label: "Horas por semana", value: null, icon: BarChart3 },
            { label: "Nivel", value: fullStack?.level, icon: Signal },
            { label: "Cursos", value: fullStack?.courseSlugs.length, icon: Layers },
          ]}
        />
        <div className="mt-6">
          <p className="text-sm font-semibold text-foreground">Herramientas</p>
          <TechTags className="mt-3" max={12} items={courses.filter((c) => fullStack?.courseSlugs.includes(c.slug)).map((c) => c.title)} />
        </div>
      </Section>

      <Section id="formularios" tone="muted">
        <SectionHeader label="Formularios" title="Campos con etiqueta, ayuda y error" />
        <form className="mt-8 grid max-w-2xl gap-5 rounded-xl border border-border bg-card p-6" onSubmit={(e) => e.preventDefault()}>
          <FormField label="Nombre completo" required hint="Como figura en tu documento.">
            <Input className="h-11" autoComplete="name" />
          </FormField>
          <FormField label="Correo electrónico" required error="Escribe un correo con el formato nombre@dominio.com.">
            <Input className="h-11" type="email" autoComplete="email" defaultValue="correo-incompleto" />
          </FormField>
          <FormField label="¿Por qué quieres estudiar este programa?">
            <Textarea rows={4} />
          </FormField>
          <p className="text-xs text-muted-foreground">Ejemplo visual: este formulario no envía datos.</p>
        </form>
      </Section>

      <Section id="panel">
        <SectionHeader label="Panel de propietarios" title="Indicadores, tablas y confirmaciones" lead="Mientras no haya base de datos conectada, los indicadores dicen «Sin datos»." />
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat label="Estudiantes" value={null} />
          <Stat label="Solicitudes pendientes" value={null} />
          <Stat label="Carreras en el catálogo" value={programs.length} hint="Oferta inicial" />
          <Stat label="Cursos en el catálogo" value={courses.length} hint="Oferta inicial" />
        </div>
        <div className="mt-6">
          <ResponsiveTable caption="Cursos de la oferta inicial" rows={courses.slice(0, 6)} columns={tableColumns} rowKey={(c) => c.slug} />
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <EmptyState icon={FolderOpen} title="Todavía no hay entregas" text="Cuando los estudiantes envíen trabajos, aparecerán aquí para revisar." />
          <div className="flex flex-col items-start justify-center gap-3 rounded-xl border border-border bg-card p-6">
            <p className="text-sm font-semibold text-foreground">Operación destructiva</p>
            <p className="text-sm text-muted-foreground">Toda eliminación pide confirmación.</p>
            <ConfirmAction
              trigger={
                <Button variant="outline" className="min-h-11">
                  <Trash2 /> Eliminar clase
                </Button>
              }
              title="¿Eliminar esta clase?"
              description="Ejemplo de confirmación. En el panel real, la clase se eliminará y quedará registrado en la auditoría."
              confirmLabel="Eliminar"
              onConfirm={() => toast("Ejemplo: no se eliminó nada.")}
            />
          </div>
        </div>
      </Section>

      <Section id="preguntas" tone="muted">
        <SectionHeader label="Preguntas frecuentes" title="Filtradas por categoría" />
        <FaqList className="mt-8 max-w-3xl" faqs={faqs} />
      </Section>

      <Section id="presentacion">
        <SectionHeader
          label="Material previo"
          title="Visor de presentaciones"
          lead="Fondo oscuro, letra grande y código legible. Flechas del teclado, deslizar en el celular y pantalla completa."
        />
        <SlideDeck className="mt-8" presentation={javascriptVariables} />
      </Section>

      <StickyCta
        title={fullStack?.title ?? "NODOTECH"}
        detail="Formación gratuita"
        action={
          <Button asChild className="min-h-11">
            <Link to="/inscribirme">
              <GraduationCap /> Inscribirme
            </Link>
          </Button>
        }
      />
    </div>
  );
}
