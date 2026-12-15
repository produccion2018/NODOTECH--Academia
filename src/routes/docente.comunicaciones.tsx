import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Panel, PortalHeader } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getTeacherContext } from "@/components/portal/teacher-context";
import {
  DEMO_TODAY,
  announcements,
  formatDate,
  inboxMessages,
  type Announcement,
} from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

export const Route = createFileRoute("/docente/comunicaciones")({
  head: () => ({ meta: [{ title: "Comunicaciones | Portal docente" }] }),
  component: TeacherCommunicationsPage,
});

function TeacherCommunicationsPage() {
  const { teacher, courses, slugs } = getTeacherContext();
  const [list, setList] = useState<Announcement[]>(() =>
    announcements.filter((item) => item.courseSlug && slugs.includes(item.courseSlug)),
  );
  const [draft, setDraft] = useState({ course: slugs[0] ?? "", title: "", body: "" });
  const messages = inboxMessages.filter((item) => item.channel === "estudiante");

  function publish(event: React.FormEvent) {
    event.preventDefault();
    setList([
      {
        id: `nuevo-${list.length}`,
        title: draft.title,
        body: draft.body,
        author: teacher?.name ?? "",
        audience: "curso",
        courseSlug: draft.course,
        date: DEMO_TODAY,
      },
      ...list,
    ]);
    setDraft({ ...draft, title: "", body: "" });
    notifyPreview("Aviso agregado al listado");
  }

  return (
    <>
      <PortalHeader
        eyebrow="Seguimiento"
        title="Comunicaciones"
        description="Publica avisos para tus cursos y revisa los mensajes de tus estudiantes."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <Panel title="Nuevo aviso">
            <form onSubmit={publish} className="space-y-4">
              <div className="space-y-2">
                <Label>Curso</Label>
                <Select
                  value={draft.course}
                  onValueChange={(value) => setDraft({ ...draft, course: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.slug} value={course.slug}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="n-title">Título</Label>
                <Input
                  id="n-title"
                  required
                  value={draft.title}
                  onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="n-body">Mensaje</Label>
                <Textarea
                  id="n-body"
                  required
                  rows={4}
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
          <Panel title="Mensajes de estudiantes" flush>
            <ul className="divide-y">
              {messages.map((message) => (
                <li key={message.id} className="px-5 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-primary">{message.subject}</p>
                    {!message.read && (
                      <span className="h-2 w-2 rounded-full bg-teal" aria-label="Sin leer" />
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{message.body}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      {message.from} · {formatDate(message.date)}
                    </p>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => notifyPreview("Respuesta al estudiante")}
                    >
                      Responder
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
        <Panel title="Avisos publicados" flush className="h-fit">
          <ul className="divide-y">
            {list.map((notice) => (
              <li key={notice.id} className="px-5 py-4">
                <p className="text-xs font-semibold text-teal">
                  {getCourse(notice.courseSlug ?? "")?.title}
                </p>
                <p className="mt-1 font-bold text-primary">{notice.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{notice.body}</p>
                <p className="mt-1 text-xs text-muted-foreground">{formatDate(notice.date)}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
