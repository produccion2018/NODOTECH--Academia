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
      <ol className="max-w-3xl list-decimal space-y-1 pl-5 text-sm leading-6 text-muted-foreground">
        <li>
          El docente crea su cuenta en Ingresar → Crear cuenta, con su correo y su contraseña.
        </li>
        <li>Aquí escribes ese correo y marcas sus carreras o cursos.</li>
        <li>
          Al entrar al panel, el docente configura su código de verificación y ve solo su área.
        </li>
      </ol>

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
        <fieldset>
          <legend className="text-sm font-medium text-foreground">
            Carreras y cursos que enseña
          </legend>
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
                    className="h-4 w-4"
                    checked={selected.includes(k)}
                    onChange={() => toggle(k)}
                  />
                  <span>{o.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <Button type="submit" className="min-h-11" disabled={busy}>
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
