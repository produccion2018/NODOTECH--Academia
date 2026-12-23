import { useEffect, useState } from "react";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db as supabase, rpcWithRetry } from "@/integrations/db/client";
import { uploadFile } from "@/lib/files";
import { processEmailOutbox } from "@/lib/email.functions";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Ban,
  CalendarClock,
  CheckCircle2,
  FileCheck2,
  MapPin,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { courses, getCatalogItem, programs } from "@/data/catalog";
import { useContentOverrides } from "@/lib/admin";
import { panelOnlyItems, useHiddenItems } from "@/lib/content-overrides";
import {
  activeCities,
  cities,
  daysUntil,
  enrollmentWindow,
  enrollmentWindowState,
  isCityEnabled,
} from "@/data/academic-demo";

function longDate(value: string) {
  return new Date(`${value}T12:00:00Z`).toLocaleDateString("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

type EnrollSearch = { type?: "program" | "course"; item?: string };

export const Route = createFileRoute("/inscribirme")({
  validateSearch: (search: Record<string, unknown>): EnrollSearch => ({
    ...(search["type"] === "program" || search["type"] === "course"
      ? { type: search["type"] }
      : {}),
    ...(typeof search["item"] === "string" ? { item: search["item"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Inscripción gratuita | NODOTECH" },
      {
        name: "description",
        content:
          "Solicita tu cupo gratuito en los programas y cursos de NODOTECH para residentes de Cartagena de Indias.",
      },
      { property: "og:title", content: "Inscripción gratuita | NODOTECH" },
      {
        property: "og:description",
        content: "Solicita tu cupo en un programa o curso de NODOTECH.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EnrollPage,
});

const steps = [
  {
    icon: FileCheck2,
    title: "Envías tu solicitud",
    text: "Completas tus datos y eliges un programa o curso.",
  },
  {
    icon: ShieldCheck,
    title: "Revisamos tus requisitos",
    text: "Validamos tu residencia en Cartagena de Indias.",
  },
  {
    icon: UserCheck,
    title: "Activas tu acceso",
    text: "Recibes una invitación para entrar a tu aula.",
  },
];

function EnrollPage() {
  const search = Route.useSearch();
  // Carreras y cursos creados y publicados desde el panel de propietarios.
  const overrideRows = useContentOverrides().data;
  const panelItems = panelOnlyItems(overrideRows);
  // Lo despublicado o archivado en el panel no recibe inscripciones (la base también lo rechaza).
  const hidden = useHiddenItems();
  const openPrograms = programs.filter((p) => !hidden.has(`program:${p.slug}`));
  const openCourses = courses.filter((c) => !hidden.has(`course:${c.slug}`));
  const findItem = (type: string | undefined, slug: string | undefined) =>
    hidden.has(`${type}:${slug}`)
      ? undefined
      : (getCatalogItem(type, slug) ?? panelItems.find((p) => p.type === type && p.slug === slug));
  const preset = findItem(search.type, search.item);
  const [selection, setSelection] = useState(preset ? `${preset.type}:${preset.slug}` : "");
  const presetKey = preset ? `${preset.type}:${preset.slug}` : "";
  useEffect(() => {
    if (presetKey && !selection) setSelection(presetKey);
  }, [presetKey, selection]);
  const [consent, setConsent] = useState(false);
  const [ready, setReady] = useState(false);
  const [issuePlace, setIssuePlace] = useState("");
  const issueBlocked = issuePlace !== "" && !isCityEnabled(issuePlace);
  // La fecha real solo se conoce en el navegador; en el servidor se muestra solo la fecha de cierre.
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);
  const windowState = today ? enrollmentWindowState(today) : "abierta";
  const daysLeft = today ? daysUntil(today, enrollmentWindow.closesAt) : null;

  const { user } = useCurrentUser();
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [reference, setReference] = useState("");
  const [existing, setExisting] = useState<{ reference_code: string; item_title: string; status: string } | null>(null);

  // Si la cuenta ya tiene una solicitud, se avisa antes de llenar el formulario (solo datos propios).
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    void supabase.rpc("my_enrollment_status").then(({ data }) => {
      const row = Array.isArray(data) ? data[0] : null;
      if (!cancelled && row) setExisting(row as { reference_code: string; item_title: string; status: string });
    });
    return () => {
      cancelled = true;
    };
  }, [user]);

  // Guarda la solicitud de verdad: perfil, soporte de residencia y la inscripción en estado pendiente.
  // Las políticas RLS de la base deciden qué puede escribir cada usuario.
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSendError("");
    if (!user) {
      setSendError("Para enviar la solicitud primero crea tu cuenta o ingresa con ella.");
      return;
    }
    const [type, slug] = selection.split(":");
    const item = findItem(type, slug);
    if (!item) {
      setSendError("Elige un programa o curso publicado.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    setSending(true);
    try {
      let residencePath: string | null = null;
      const file = form.get("residence_file");
      if (file instanceof File && file.size > 0) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        residencePath = `${user.id}/${Date.now()}-${safeName}`;
        residencePath = await uploadFile("residence-documents", residencePath, file);
      }

      // Una sola vía: la base normaliza el documento, verifica que nunca se haya usado (en ningún estado)
      // y guarda la solicitud y la huella del documento en la misma transacción.
      const { data, error: enrollError } = await rpcWithRetry("submit_enrollment", {
        _item_type: item.type,
        _item_slug: item.slug,
        _item_title: item.title,
        _full_name: text("full_name"),
        _document_type: text("document_type"),
        _document_number: text("document_number"),
        _email: text("email"),
        _phone: text("phone"),
        _city: activeCities.map((city) => city.name).join(", ") || "Cartagena de Indias",
        _neighborhood: text("neighborhood"),
        _birth_date: text("birth_date") || null,
        _issue_date: text("issue_date") || null,
        _issue_place: issuePlace || null,
        _knowledge_level: text("knowledge_level") || "Ninguno",
        _availability: text("availability") || "Noche",
        _motivation: text("motivation") || null,
        _residence_document_path: residencePath,
        _data_consent: consent,
      });
      if (enrollError) throw enrollError;
      const created = Array.isArray(data) ? data[0] : data;
      setReference((created as { reference_code?: string } | null)?.reference_code ?? "");
      // Los avisos ya quedaron registrados en la base; el envío se intenta aparte y no bloquea la solicitud.
      void processEmailOutbox().catch(() => undefined);

      setReady(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      const message =
        error && typeof error === "object" && "message" in error ? String((error as { message: unknown }).message) : "";
      if (/una sola inscripción/.test(message)) {
        setSendError(message);
      } else {
        setSendError(`No pudimos guardar la solicitud: ${message || "error desconocido"}. Inténtalo de nuevo.`);
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <PublicLayout>
      <PageHero
        eyebrow="Inscripción gratuita"
        title="Solicita tu cupo en NODOTECH"
        description="La formación es gratuita para personas que residen en Cartagena de Indias. Completa el formulario y revisaremos tu solicitud."
      />
      <section className="pt-10 sm:pt-12">
        <div className="container-site">
          <div
            className={`flex flex-col gap-2 rounded-2xl border px-5 py-4 text-sm sm:flex-row sm:items-center sm:gap-4 ${
              windowState === "abierta" ? "bg-mist" : "border-destructive/30 bg-destructive/5"
            }`}
          >
            <CalendarClock
              className={`h-5 w-5 shrink-0 ${windowState === "abierta" ? "text-teal" : "text-destructive"}`}
            />
            {windowState === "abierta" ? (
              <p className="flex-1 text-primary">
                <span className="font-bold">
                  Inscripciones abiertas hasta el {longDate(enrollmentWindow.closesAt)}
                </span>
                {daysLeft !== null && (
                  <span className="text-muted-foreground">
                    {" "}
                    ·{" "}
                    {daysLeft === 0
                      ? "Último día"
                      : `Faltan ${daysLeft} ${daysLeft === 1 ? "día" : "días"}`}
                  </span>
                )}
              </p>
            ) : windowState === "proxima" ? (
              <p className="flex-1 font-bold text-destructive">
                Las inscripciones abren el {longDate(enrollmentWindow.opensAt)}.
              </p>
            ) : (
              <p className="flex-1 font-bold text-destructive">
                Las inscripciones del {enrollmentWindow.term.toLowerCase()} están cerradas.
              </p>
            )}
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {enrollmentWindow.term} · Cupos limitados
            </span>
          </div>
        </div>
      </section>
      <section className="py-14 sm:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          {existing && !ready ? (
            <div role="status" className="h-fit rounded-2xl border bg-mist p-8">
              <h2 className="text-xl font-bold text-primary">Ya tienes una solicitud registrada</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Tu cuenta tiene la solicitud {existing.reference_code} para {existing.item_title} (
                {existing.status === "approved"
                  ? "aprobada"
                  : existing.status === "rejected"
                    ? "no aprobada"
                    : "en revisión"}
                ). Las reglas de NODOTECH permiten una sola inscripción por persona, así que no puedes
                enviar otra.
              </p>
              <Button asChild className="mt-6 bg-primary text-primary-foreground">
                <Link to="/campus">Ir a Mi aula</Link>
              </Button>
            </div>
          ) : ready ? (
            <div className="h-fit rounded-2xl border border-teal/30 bg-teal/5 p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-teal" />
              <h2 className="mt-4 text-xl font-bold text-primary">Solicitud enviada</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                Recibimos tu solicitud{reference ? ` (código ${reference})` : ""} y quedó guardada en estado pendiente. El equipo de NODOTECH la
                revisará; cuando la apruebe, verás tus clases en Mi aula. Si tienes dudas, escríbenos
                desde la página de contacto.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button asChild className="bg-primary text-primary-foreground">
                  <Link to="/contacto">Ir a contacto</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/campus">Ver mi solicitud</Link>
                </Button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="space-y-8 rounded-2xl border bg-card p-6 shadow-soft sm:p-8"
            >
              <fieldset className="space-y-5">
                <legend className="text-lg font-bold text-primary">
                  Formación que te interesa
                </legend>
                <div className="space-y-2">
                  <Label>Programa o curso</Label>
                  <Select value={selection} onValueChange={setSelection} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Elige una opción" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Programas integrales</SelectLabel>
                        {openPrograms.map((program) => (
                          <SelectItem key={program.slug} value={`program:${program.slug}`}>
                            {program.title}
                          </SelectItem>
                        ))}
                        {panelItems
                          .filter((p) => p.type === "program")
                          .map((p) => (
                            <SelectItem key={p.slug} value={`program:${p.slug}`}>
                              {p.title}
                            </SelectItem>
                          ))}
                      </SelectGroup>
                      <SelectGroup>
                        <SelectLabel>Cursos cortos</SelectLabel>
                        {openCourses.map((course) => (
                          <SelectItem key={course.slug} value={`course:${course.slug}`}>
                            {course.title}
                          </SelectItem>
                        ))}
                        {panelItems
                          .filter((p) => p.type === "course")
                          .map((p) => (
                            <SelectItem key={p.slug} value={`course:${p.slug}`}>
                              {p.title}
                            </SelectItem>
                          ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Conocimientos previos</Label>
                    <Select name="knowledge_level" defaultValue="Ninguno">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["Ninguno", "Básico", "Intermedio"].map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Disponibilidad</Label>
                    <Select name="availability" defaultValue="Noche">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["Mañana", "Tarde", "Noche", "Fines de semana"].map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </fieldset>

              <fieldset className="space-y-5 border-t pt-8">
                <legend className="text-lg font-bold text-primary">Tus datos</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="e-name">Nombre completo</Label>
                    <Input id="e-name" name="full_name" required minLength={3} maxLength={120} />
                  </div>
                  <div className="space-y-2">
                    <Label>Tipo de documento</Label>
                    <Select name="document_type" defaultValue="CC">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CC">Cédula de ciudadanía</SelectItem>
                        <SelectItem value="TI">Tarjeta de identidad</SelectItem>
                        <SelectItem value="CE">Cédula de extranjería</SelectItem>
                        <SelectItem value="PPT">Permiso por Protección Temporal</SelectItem>
                        <SelectItem value="PA">Pasaporte</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="e-doc">Número de documento</Label>
                    <Input id="e-doc" name="document_number" required autoComplete="off" maxLength={24} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="e-issue-date">Fecha de expedición</Label>
                    <Input id="e-issue-date" name="issue_date" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="e-issue">Lugar de expedición</Label>
                    <Select value={issuePlace} onValueChange={setIssuePlace} required>
                      <SelectTrigger id="e-issue" aria-invalid={issueBlocked}>
                        <SelectValue placeholder="Selecciona la ciudad" />
                      </SelectTrigger>
                      <SelectContent>
                        {cities.map((city) => (
                          <SelectItem key={city.id} value={city.name}>
                            {city.name}, {city.department}
                          </SelectItem>
                        ))}
                        <SelectItem value="Otra ciudad">Otra ciudad</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {issueBlocked && (
                    <div
                      role="alert"
                      className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm sm:col-span-2"
                    >
                      <Ban className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                      <p className="leading-6 text-destructive">
                        No puedes continuar: por ahora solo aceptamos documentos expedidos en{" "}
                        {activeCities.map((city) => city.name).join(", ")}. Te avisaremos cuando
                        abramos inscripciones en tu ciudad.
                      </p>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="e-birth">Fecha de nacimiento</Label>
                    <Input id="e-birth" name="birth_date" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="e-phone">Teléfono</Label>
                    <Input id="e-phone" name="phone" type="tel" required />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="e-email">Correo electrónico</Label>
                    <Input id="e-email" name="email" type="email" required placeholder="tu@correo.com" />
                  </div>
                </div>
              </fieldset>

              <fieldset className="space-y-5 border-t pt-8">
                <legend className="text-lg font-bold text-primary">Residencia</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="e-hood">Barrio o corregimiento</Label>
                    <Input id="e-hood" name="neighborhood" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="e-city">Municipio</Label>
                    <Input
                      id="e-city"
                      value={activeCities
                        .map((city) => `${city.name}, ${city.department}`)
                        .join(" · ")}
                      readOnly
                      className="bg-mist"
                    />
                    <p className="text-xs text-muted-foreground">
                      Por ahora solo recibimos inscripciones de{" "}
                      {activeCities.map((city) => city.name).join(", ")}.
                    </p>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="e-file">
                      Certificado de residencia o recibo de servicio público
                    </Label>
                    <Input
                      id="e-file" name="residence_file"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      required
                      className="cursor-pointer file:mr-3 file:font-semibold file:text-primary"
                    />
                    <p className="text-xs text-muted-foreground">
                      PDF o imagen (máximo 4 MB), a tu nombre y con dirección en la ciudad. Es obligatorio: con él
                      verificamos que vives en una ciudad habilitada.
                    </p>
                  </div>
                </div>
              </fieldset>

              <fieldset className="space-y-5 border-t pt-8">
                <legend className="text-lg font-bold text-primary">Motivación</legend>
                <div className="space-y-2">
                  <Label htmlFor="e-why">¿Por qué quieres estudiar esta formación?</Label>
                  <Textarea
                    id="e-why" name="motivation"
                    rows={4}
                    maxLength={1000}
                    placeholder="Cuéntanos brevemente qué te gustaría lograr."
                  />
                </div>
                <label className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                  <Checkbox
                    checked={consent}
                    onCheckedChange={(value) => setConsent(value === true)}
                    className="mt-1"
                    required
                  />
                  <span>
                    Autorizo el tratamiento de mis datos personales conforme a la Ley 1581 de 2012 y
                    la{" "}
                    <Link to="/privacidad" className="font-semibold text-teal hover:underline">
                      política de privacidad
                    </Link>
                    .
                  </span>
                </label>
              </fieldset>

              <p className="rounded-xl bg-mist px-4 py-3 text-sm leading-6 text-muted-foreground">
                Cada persona puede inscribirse una sola vez en NODOTECH: en una carrera o en un curso.
                La solicitud queda asociada a tu documento de forma permanente, aunque sea rechazada
                o borres tu cuenta. Elige con cuidado antes de enviar.
              </p>
              <Button
                type="submit"
                size="lg"
                disabled={
                  sending || !consent || !selection || !issuePlace || issueBlocked || windowState !== "abierta"
                }
                className="bg-primary text-primary-foreground"
              >
                {sending ? "Enviando…" : "Enviar solicitud"}
              </Button>
              {!user && (
                <p className="text-sm text-muted-foreground">
                  Necesitas una cuenta para enviar la solicitud.{" "}
                  <Link to="/auth" className="font-semibold text-teal hover:underline">
                    Crear cuenta o ingresar
                  </Link>
                </p>
              )}
              {sendError && (
                <p role="alert" className="text-sm font-semibold text-destructive">
                  {sendError}
                </p>
              )}
            </form>
          )}

          <aside className="h-fit space-y-6 lg:sticky lg:top-28">
            <div className="rounded-2xl border bg-mist p-7">
              <h2 className="text-xl font-extrabold text-primary">Cómo funciona</h2>
              <ol className="mt-6 space-y-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-card text-teal">
                      <step.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-primary">
                        {index + 1}. {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <p className="flex gap-3 text-xs leading-5 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-teal" />
              Los cupos son gratuitos para residentes de Cartagena de Indias. Los certificados
              acreditan la finalización de recorridos propios y no constituyen títulos oficiales.
            </p>
            <p className="text-sm text-muted-foreground">
              ¿Ya tienes cuenta?{" "}
              <Link to="/auth" className="font-semibold text-teal hover:underline">
                Ingresa aquí
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </PublicLayout>
  );
}
