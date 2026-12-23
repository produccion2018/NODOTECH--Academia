import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FilterPills, Panel, PortalHeader } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { getStudentContext } from "@/components/portal/student-context";
import { announcementsFor, formatDate } from "@/data/academic-demo";
import { getCourse } from "@/data/catalog";

export const Route = createFileRoute("/aula/avisos")({
  head: () => ({ meta: [{ title: "Avisos | NODOTECH" }] }),
  component: StudentNoticesPage,
});

function StudentNoticesPage() {
  const { courses, slugs } = getStudentContext();
  const [scope, setScope] = useState("todos");
  const [course, setCourse] = useState(slugs[0] ?? "");
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const notices = announcementsFor(slugs).filter(
    (notice) =>
      scope === "todos" ||
      (scope === "institucional"
        ? notice.audience === "institucional"
        : notice.courseSlug === scope),
  );

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setReady(true);
    notifyPreview("Mensaje preparado");
  }

  return (
    <>
      <PortalHeader
        eyebrow="Mi cuenta"
        title="Avisos y comunicación"
        description="Avisos de la institución y de tus docentes. También puedes escribirle a tu docente sobre un curso."
      />
      <FilterPills
        value={scope}
        onChange={setScope}
        options={[
          { value: "todos", label: "Todos" },
          { value: "institucional", label: "Institucionales" },
          ...courses.map((item) => ({ value: item.course.slug, label: item.course.title })),
        ]}
      />
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel flush>
          <ul className="divide-y">
            {notices.map((notice) => (
              <li key={notice.id} className="px-5 py-5">
                <p className="text-xs font-semibold text-teal">
                  {notice.audience === "institucional"
                    ? "Aviso institucional"
                    : getCourse(notice.courseSlug ?? "")?.title}
                </p>
                <h2 className="mt-1 font-bold text-primary">{notice.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{notice.body}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {notice.author} · {formatDate(notice.date)}
                </p>
              </li>
            ))}
            {!notices.length && (
              <li className="px-5 py-8 text-center text-sm text-muted-foreground">
                No hay avisos en esta categoría.
              </li>
            )}
          </ul>
        </Panel>
        <Panel title="Escribir al docente" className="h-fit">
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label>Curso</Label>
              <Select value={course} onValueChange={setCourse}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((item) => (
                    <SelectItem key={item.course.slug} value={item.course.slug}>
                      {item.course.title} · {item.teacherName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="teacher-message">Mensaje</Label>
              <Textarea
                id="teacher-message"
                rows={5}
                required
                minLength={10}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Escribe tu consulta con el mayor detalle posible."
              />
            </div>
            {ready ? (
              <p className="rounded-lg bg-gold/10 px-4 py-3 text-sm text-graphite">
                Mensaje preparado en esta vista. La mensajería con docentes se habilitará cuando se
                conecte la plataforma.
              </p>
            ) : (
              <Button type="submit" className="bg-primary text-primary-foreground">
                <Send className="h-4 w-4" />
                Preparar mensaje
              </Button>
            )}
          </form>
        </Panel>
      </div>
    </>
  );
}
