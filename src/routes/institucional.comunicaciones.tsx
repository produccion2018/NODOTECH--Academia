import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FilterPills, Panel, PortalHeader } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import {
  DEMO_TODAY,
  announcements,
  formatDate,
  inboxMessages,
  type Announcement,
  type InboxMessage,
} from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/institucional/comunicaciones")({
  head: () => ({ meta: [{ title: "Comunicaciones | Portal institucional" }] }),
  component: CommunicationsPage,
});

type Channel = "todos" | InboxMessage["channel"];

function CommunicationsPage() {
  const [notices, setNotices] = useState<Announcement[]>(announcements);
  const [draft, setDraft] = useState({ title: "", body: "" });
  const [channel, setChannel] = useState<Channel>("todos");
  const [selected, setSelected] = useState(inboxMessages[0]?.id ?? "");
  const [read, setRead] = useState<string[]>(
    inboxMessages.filter((item) => item.read).map((item) => item.id),
  );
  const messages = inboxMessages.filter((item) => channel === "todos" || item.channel === channel);
  const current = inboxMessages.find((item) => item.id === selected);

  function publish(event: React.FormEvent) {
    event.preventDefault();
    setNotices([
      {
        id: `nuevo-${notices.length}`,
        title: draft.title,
        body: draft.body,
        author: "Coordinación académica",
        audience: "institucional",
        date: DEMO_TODAY,
      },
      ...notices,
    ]);
    setDraft({ title: "", body: "" });
    notifyPreview("Aviso agregado al listado");
  }

  return (
    <>
      <PortalHeader
        eyebrow="Institución"
        title="Comunicaciones"
        description="Avisos para toda la comunidad y mensajes recibidos desde el sitio, estudiantes y docentes."
      />
      <Tabs defaultValue="mensajes">
        <TabsList className="bg-mist">
          <TabsTrigger value="mensajes">
            Mensajes recibidos ({inboxMessages.length - read.length} sin leer)
          </TabsTrigger>
          <TabsTrigger value="avisos">Avisos</TabsTrigger>
        </TabsList>
        <TabsContent value="mensajes" className="mt-5">
          <FilterPills<Channel>
            value={channel}
            onChange={setChannel}
            options={[
              { value: "todos", label: "Todos" },
              { value: "contacto", label: "Formulario de contacto" },
              { value: "estudiante", label: "Estudiantes" },
              { value: "docente", label: "Docentes" },
            ]}
          />
          <div className="mt-4 grid overflow-hidden rounded-2xl border bg-card md:grid-cols-[18rem_1fr]">
            <ul className="divide-y border-b md:border-b-0 md:border-r">
              {messages.map((message) => (
                <li key={message.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(message.id);
                      setRead((list) => (list.includes(message.id) ? list : [...list, message.id]));
                    }}
                    className={cn(
                      "w-full px-4 py-3 text-left transition hover:bg-mist/60",
                      selected === message.id && "bg-sidebar-accent",
                    )}
                  >
                    <div className="flex items-center gap-2">
                      {!read.includes(message.id) && (
                        <span
                          className="h-2 w-2 shrink-0 rounded-full bg-teal"
                          aria-label="Sin leer"
                        />
                      )}
                      <span className="truncate text-sm font-semibold text-primary">
                        {message.from}
                      </span>
                      <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                        {formatDate(message.date).split(" ").slice(0, 2).join(" ")}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {message.subject}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
            <div className="p-6">
              {current ? (
                <>
                  <p className="text-xs font-semibold capitalize text-teal">{current.channel}</p>
                  <h2 className="mt-1 text-lg font-bold text-primary">{current.subject}</h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {current.from} · {current.email} · {formatDate(current.date)}
                  </p>
                  <p className="mt-5 text-sm leading-7">{current.body}</p>
                  <div className="mt-6 space-y-2 border-t pt-5">
                    <Label htmlFor="reply">Respuesta</Label>
                    <Textarea id="reply" rows={4} placeholder="Escribe una respuesta…" />
                    <Button
                      className="bg-primary text-primary-foreground"
                      onClick={() =>
                        notifyPreview("Respuesta preparada (no se envió ningún correo)")
                      }
                    >
                      Responder
                    </Button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Selecciona un mensaje.</p>
              )}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="avisos" className="mt-5">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.3fr]">
            <Panel title="Nuevo aviso institucional" className="h-fit">
              <form onSubmit={publish} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="a-title">Título</Label>
                  <Input
                    id="a-title"
                    required
                    value={draft.title}
                    onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="a-body">Mensaje</Label>
                  <Textarea
                    id="a-body"
                    required
                    rows={5}
                    value={draft.body}
                    onChange={(event) => setDraft({ ...draft, body: event.target.value })}
                  />
                </div>
                <Button type="submit" className="bg-primary text-primary-foreground">
                  <Megaphone className="h-4 w-4" />
                  Publicar aviso
                </Button>
              </form>
            </Panel>
            <Panel title="Avisos publicados" flush>
              <ul className="divide-y">
                {notices.map((notice) => (
                  <li key={notice.id} className="px-5 py-4">
                    <p className="text-xs font-semibold text-teal">
                      {notice.audience === "institucional"
                        ? "Toda la comunidad"
                        : getCourse(notice.courseSlug ?? "")?.title}
                    </p>
                    <p className="mt-1 font-bold text-primary">{notice.title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{notice.body}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {notice.author} · {formatDate(notice.date)}
                    </p>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
