import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AdminShell } from "@/components/admin/AdminShell";
import { ResponsiveTable, type Column } from "@/components/ds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { courses, programs } from "@/data/catalog";
import { db } from "@/integrations/db/client";
import { describeDbError } from "@/lib/admin";
import type { StaffArea } from "@/lib/staff";
import {
  invitationLink,
  STATUS_LABEL,
  whatsappLink,
  mailtoLink,
  type TeacherInvitation,
} from "@/lib/teachers";

export const Route = createFileRoute("/admin/docentes")({
  head: () => ({
    meta: [{ title: "Docentes | NODOTECH" }, { name: "robots", content: "noindex" }],
  }),
  component: TeachersAdmin,
});

type Teacher = {
  user_id: string;
  email: string;
  full_name: string | null;
  areas: StaffArea[];
  mfa_configured: boolean;
};

const options = [
  ...programs
    .filter((p) => p.published)
    .map((p) => ({ type: "program" as const, slug: p.slug, label: `Carrera · ${p.title}` })),
  ...courses
    .filter((c) => c.published)
    .map((c) => ({ type: "course" as const, slug: c.slug, label: `Curso · ${c.title}` })),
];
const keyOf = (a: { type: string; slug: string }) => `${a.type}:${a.slug}`;
const labelOf = (a: StaffArea) => options.find((o) => keyOf(o) === keyOf(a))?.label ?? a.slug;

/**
 * Propietarios asignan a cada docente sus carreras o cursos. El docente entra con su propia cuenta
 * (correo y contraseña, más su código de verificación) y la base le deja ver solo su área.
 */
function TeachersAdmin() {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const teachers = useQuery({
    queryKey: ["owner-teachers"],
    queryFn: async () => {
      const { data, error } = await db.rpc("owner_list_teachers");
      if (error) throw error;
      return (data ?? []) as Teacher[];
    },
  });

  const toggle = (key: string) =>
    setSelected((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]));

  async function save(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    const areas = options
      .filter((o) => selected.includes(keyOf(o)))
      .map((o) => ({ type: o.type, slug: o.slug }));
    if (!email.trim() || areas.length === 0) {
      setMessage("Escribe el correo del docente y elige al menos una carrera o curso.");
      return;
    }
    setBusy(true);
    const { error } = await db.rpc("owner_set_teacher", { _email: email.trim(), _areas: areas });
    setBusy(false);
    if (error) {
      setMessage(describeDbError(error));
      return;
    }
    setMessage("Listo. El docente ya puede entrar al panel con su cuenta.");
    setEmail("");
    setSelected([]);
    await queryClient.invalidateQueries({ queryKey: ["owner-teachers"] });
  }

  async function remove(t: Teacher) {
    setMessage("");
    const { error } = await db.rpc("owner_remove_teacher", { _user_id: t.user_id });
    if (error) {
      setMessage(describeDbError(error));
      return;
    }
    setMessage(`${t.full_name || t.email} ya no tiene acceso de docente.`);
    await queryClient.invalidateQueries({ queryKey: ["owner-teachers"] });
  }

  function edit(t: Teacher) {
    setEmail(t.email);
    setSelected(t.areas.map(keyOf));
    setMessage("Cambia las áreas y guarda.");
  }

  const columns: Column<Teacher>[] = [
    { key: "name", header: "Docente", primary: true, cell: (t) => t.full_name || t.email },
    { key: "email", header: "Correo", cell: (t) => t.email },
    {
      key: "areas",
      header: "Áreas",
      cell: (t) => (
        <ul className="space-y-1">
          {t.areas.map((a) => (
            <li key={keyOf(a)}>{labelOf(a)}</li>
          ))}
        </ul>
      ),
    },
    {
      key: "mfa",
      header: "Código de verificación",
      cell: (t) => (t.mfa_configured ? "Configurado" : "Falta configurarlo"),
    },
    {
      key: "actions",
      header: "Acciones",
      cell: (t) => (
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" className="min-h-11" onClick={() => edit(t)}>
            Cambiar áreas
          </Button>
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => void remove(t)}
          >
            Quitar acceso
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AdminShell title="Docentes">
      <InviteTeacher />

      <h2 className="mt-10 text-lg font-bold text-foreground">
        Dar acceso a una cuenta que ya existe
      </h2>
      <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
        Si el docente ya creó su cuenta, escribe su correo y marca sus carreras o cursos.
      </p>

      <form
        onSubmit={(e) => void save(e)}
        className="mt-6 max-w-3xl space-y-4 rounded-xl border p-4"
      >
        <div className="max-w-md space-y-1">
          <Label htmlFor="docente-correo">Correo del docente</Label>
          <Input
            id="docente-correo"
            type="email"
            autoComplete="off"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-11"
          />
        </div>
        <AreaPicker selected={selected} onToggle={toggle} name="acceso-area" />
        <Button type="submit" variant="outline" className="min-h-11" disabled={busy}>
          {busy ? "Guardando…" : "Guardar docente"}
        </Button>
        {message && (
          <p role="status" className="text-sm text-foreground">
            {message}
          </p>
        )}
      </form>

      <div className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-foreground">Docentes con acceso</h2>
        {teachers.error ? (
          <p className="text-sm text-destructive">{describeDbError(teachers.error)}</p>
        ) : teachers.data && teachers.data.length === 0 ? (
          <p className="text-sm text-muted-foreground">Todavía no hay docentes asignados.</p>
        ) : (
          <ResponsiveTable
            caption="Docentes con acceso"
            rows={teachers.data ?? []}
            columns={columns}
            rowKey={(t) => t.user_id}
          />
        )}
      </div>
    </AdminShell>
  );
}

/** Áreas elegidas con casillas, compartidas por la invitación y el acceso directo. */
function AreaPicker({
  selected,
  onToggle,
  name,
}: {
  selected: string[];
  onToggle: (key: string) => void;
  name: string;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-foreground">Carreras y cursos que enseña</legend>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {options.map((o) => {
          const k = keyOf(o);
          return (
            <label
              key={k}
              className="flex min-h-11 items-center gap-3 rounded-lg border px-3 text-sm"
            >
              <input
                type="checkbox"
                name={name}
                value={k}
                className="h-4 w-4"
                checked={selected.includes(k)}
                onChange={() => onToggle(k)}
              />
              <span>{o.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/**
 * Invitación real: el propietario escribe nombre, correo y áreas; la base crea un enlace secreto que vence
 * a los 7 días. El propietario lo copia o lo manda por WhatsApp. El docente crea su cuenta con ese enlace
 * y queda como docente de esas áreas, sin que el propietario tenga que hacer nada más.
 */
function InviteTeacher() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [link, setLink] = useState<{ name: string; email: string; url: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const invitations = useQuery({
    queryKey: ["owner-teacher-invitations"],
    queryFn: async () => {
      const { data, error } = await db.rpc("owner_list_teacher_invitations");
      if (error) throw error;
      return (data ?? []) as TeacherInvitation[];
    },
  });

  const toggle = (key: string) =>
    setSelected((list) => (list.includes(key) ? list.filter((k) => k !== key) : [...list, key]));

  async function create(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setLink(null);
    setCopied(false);
    const areas = options
      .filter((o) => selected.includes(keyOf(o)))
      .map((o) => ({ type: o.type, slug: o.slug }));
    if (name.trim().length < 2 || !email.trim() || areas.length === 0) {
      setMessage("Escribe el nombre y el correo del docente y elige al menos una carrera o curso.");
      return;
    }
    setBusy(true);
    const { data, error } = await db.rpc("owner_create_teacher_invitation", {
      _email: email.trim(),
      _full_name: name.trim(),
      _areas: areas,
    });
    setBusy(false);
    if (error || typeof data !== "string") {
      setMessage(error ? describeDbError(error) : "No se pudo crear la invitación.");
      return;
    }
    setLink({ name: name.trim(), email: email.trim(), url: invitationLink(window.location.origin, data) });
    setName("");
    setEmail("");
    setSelected([]);
    await queryClient.invalidateQueries({ queryKey: ["owner-teacher-invitations"] });
  }

  async function copy() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link.url);
      setCopied(true);
    } catch {
      setMessage("No se pudo copiar. Mantén apretado el enlace para copiarlo.");
    }
  }

  async function revoke(inv: TeacherInvitation) {
    setMessage("");
    const { error } = await db.rpc("owner_revoke_teacher_invitation", { _id: inv.id });
    if (error) {
      setMessage(describeDbError(error));
      return;
    }
    setMessage(`La invitación de ${inv.full_name} quedó anulada.`);
    await queryClient.invalidateQueries({ queryKey: ["owner-teacher-invitations"] });
  }

  const columns: Column<TeacherInvitation>[] = [
    { key: "name", header: "Docente", primary: true, cell: (i) => i.full_name },
    { key: "email", header: "Correo", cell: (i) => i.email },
    {
      key: "areas",
      header: "Áreas",
      cell: (i) => (
        <ul className="space-y-1">
          {i.areas.map((a) => (
            <li key={keyOf(a)}>{labelOf(a)}</li>
          ))}
        </ul>
      ),
    },
    {
      key: "status",
      header: "Estado",
      cell: (i) => (
        <span data-invitation-status={i.status}>
          {STATUS_LABEL[i.status]}
          {i.status === "pendiente" &&
            ` · vence el ${new Date(i.expires_at).toLocaleDateString("es-CO")}`}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Acciones",
      cell: (i) =>
        i.status === "pendiente" ? (
          <Button
            type="button"
            variant="outline"
            className="min-h-11"
            onClick={() => void revoke(i)}
          >
            Anular
          </Button>
        ) : null,
    },
  ];

  return (
    <section aria-label="Invitar docente">
      <h2 className="text-lg font-bold text-foreground">Invitar a un docente</h2>
      <ol className="mt-1 max-w-3xl list-decimal space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
        <li>Escribe su nombre, su correo y marca sus carreras o cursos.</li>
        <li>Copia el enlace o mándalo por WhatsApp o por correo (se abre tu correo con el mensaje escrito). Vence en 7 días.</li>
        <li>
          El docente abre el enlace, crea su cuenta con ese correo y entra al panel. Ahí completa su
          perfil (presentación, foto o avatar y audio) y sube sus videos y PDF, solo de su área.
        </li>
      </ol>
      <form
        onSubmit={(e) => void create(e)}
        className="mt-4 max-w-3xl space-y-4 rounded-xl border p-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="invitar-nombre">Nombre del docente</Label>
            <Input
              id="invitar-nombre"
              name="invitar-nombre"
              autoComplete="off"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-h-11"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="invitar-correo">Correo del docente</Label>
            <Input
              id="invitar-correo"
              name="invitar-correo"
              type="email"
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-11"
            />
          </div>
        </div>
        <AreaPicker selected={selected} onToggle={toggle} name="invitar-area" />
        <Button type="submit" name="crear-invitacion" className="min-h-11" disabled={busy}>
          {busy ? "Creando…" : "Crear invitación"}
        </Button>
        {link && (
          <div className="space-y-3 rounded-lg border bg-muted/40 p-3" data-invitation-link>
            <p className="text-sm font-semibold text-foreground">
              Invitación para {link.name} lista. Este enlace se muestra una sola vez:
            </p>
            <p className="break-all rounded bg-background p-2 font-mono text-xs" data-link>
              {link.url}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button type="button" className="min-h-11" onClick={() => void copy()}>
                {copied ? "Copiado" : "Copiar enlace"}
              </Button>
              <Button asChild variant="outline" className="min-h-11">
                <a href={whatsappLink(link.name, link.url)} target="_blank" rel="noreferrer">
                  Enviar por WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" className="min-h-11">
                <a href={mailtoLink(link.email, link.name, link.url)} data-mailto>
                  Enviar por correo
                </a>
              </Button>
            </div>
          </div>
        )}
        {message && (
          <p role="status" className="text-sm text-foreground">
            {message}
          </p>
        )}
      </form>

      <h3 className="mb-3 mt-6 font-bold text-foreground">Invitaciones enviadas</h3>
      {invitations.error ? (
        <p className="text-sm text-destructive">{describeDbError(invitations.error)}</p>
      ) : invitations.data && invitations.data.length === 0 ? (
        <p className="text-sm text-muted-foreground">Todavía no hay invitaciones.</p>
      ) : (
        <ResponsiveTable
          caption="Invitaciones enviadas"
          rows={invitations.data ?? []}
          columns={columns}
          rowKey={(i) => i.id}
        />
      )}
    </section>
  );
}
