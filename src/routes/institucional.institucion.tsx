import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DetailList, Panel, PersonAvatar, PortalHeader } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { founders } from "@/data/people";
import { courses, programs } from "@/data/catalog";

export const Route = createFileRoute("/institucional/institucion")({
  head: () => ({ meta: [{ title: "Información general | Portal institucional" }] }),
  component: InstitutionPage,
});

const info = {
  name: "NODOTECH",
  tagline: "El conocimiento abre caminos.",
  location: "Cartagena de Indias, Colombia",
  mission:
    "Abrir caminos de aprendizaje digital para que más personas puedan crear, resolver y participar en la economía digital.",
  vision:
    "Ser una comunidad de formación reconocida por su claridad, su impacto local y la calidad práctica de sus recorridos.",
  legal:
    "NODOTECH es una plataforma educativa independiente. No es una universidad ni una institución de educación superior. Sus certificados son de finalización, no constituyen títulos oficiales ni habilitan para el ejercicio profesional.",
};

function InstitutionPage() {
  const [editing, setEditing] = useState(false);
  return (
    <>
      <PortalHeader
        eyebrow="Institución"
        title="Información general"
        description="Datos institucionales que se muestran en el sitio público y en los certificados."
        actions={
          !editing && (
            <Button variant="outline" onClick={() => setEditing(true)}>
              <Pencil className="h-4 w-4" />
              Editar
            </Button>
          )
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Identidad">
          {editing ? (
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                setEditing(false);
                notifyPreview("Información institucional actualizada");
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="f-name">Nombre</Label>
                  <Input id="f-name" defaultValue={info.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="f-tag">Lema</Label>
                  <Input id="f-tag" defaultValue={info.tagline} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="f-mission">Misión</Label>
                <Textarea id="f-mission" rows={3} defaultValue={info.mission} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="f-vision">Visión</Label>
                <Textarea id="f-vision" rows={3} defaultValue={info.vision} />
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="bg-primary text-primary-foreground">
                  Guardar
                </Button>
                <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
                  Cancelar
                </Button>
              </div>
            </form>
          ) : (
            <DetailList
              items={[
                { label: "Nombre", value: info.name },
                { label: "Lema", value: info.tagline },
                { label: "Sede", value: info.location },
                {
                  label: "Oferta publicada",
                  value: `${programs.length} programas · ${courses.length} cursos`,
                },
                { label: "Misión", value: info.mission },
                { label: "Visión", value: info.vision },
              ]}
            />
          )}
        </Panel>
        <div className="space-y-6">
          <Panel title="Equipo fundador" flush>
            <ul className="divide-y">
              {founders.map((person) => (
                <li key={person.name} className="flex items-center gap-3 px-5 py-3">
                  <PersonAvatar name={person.name} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-primary">{person.name}</p>
                    <p className="text-xs text-muted-foreground">{person.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Aviso legal">
            <p className="text-sm leading-6 text-muted-foreground">{info.legal}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              Tratamiento de datos conforme a la Ley 1581 de 2012.
            </p>
          </Panel>
        </div>
      </div>
    </>
  );
}
