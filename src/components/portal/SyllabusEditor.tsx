import { useState } from "react";
import { FileUp, Plus, Presentation, Youtube } from "lucide-react";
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
import { Panel, StatusBadge } from "@/components/portal/PortalUi";
import { notifyPreview } from "@/components/portal/notify";
import { formatDate, isReleased, releaseFor } from "@/data/academic-demo";
import type { Course } from "@/data/catalog";

type DraftLesson = { id: string; title: string; duration: string; isNew?: boolean };
type DraftModule = { id: string; title: string; lessons: DraftLesson[] };

/**
 * Temario del curso: módulos y clases, con el estado de publicación de cada clase grabada.
 * Los cambios quedan solo en esta vista; la carga real de archivos llega con el backend.
 */
export function SyllabusEditor({ course }: { course: Course }) {
  const [modules, setModules] = useState<DraftModule[]>(() =>
    course.modules.map((module) => ({
      id: module.id,
      title: module.title,
      lessons: module.lessons.map((lesson) => ({
        id: lesson.id,
        title: lesson.title,
        duration: lesson.duration,
      })),
    })),
  );
  const [moduleTitle, setModuleTitle] = useState("");
  const [lessonDraft, setLessonDraft] = useState({
    moduleId: course.modules[0]?.id ?? "",
    title: "",
  });

  function addModule(event: React.FormEvent) {
    event.preventDefault();
    if (!moduleTitle.trim()) return;
    setModules((list) => [
      ...list,
      { id: `nuevo-modulo-${list.length + 1}`, title: moduleTitle.trim(), lessons: [] },
    ]);
    setModuleTitle("");
    notifyPreview("Nuevo módulo en el temario");
  }

  function addLesson(event: React.FormEvent) {
    event.preventDefault();
    if (!lessonDraft.title.trim() || !lessonDraft.moduleId) return;
    setModules((list) =>
      list.map((module) =>
        module.id === lessonDraft.moduleId
          ? {
              ...module,
              lessons: [
                ...module.lessons,
                {
                  id: `${module.id}-nueva-${module.lessons.length + 1}`,
                  title: lessonDraft.title.trim(),
                  duration: "Por definir",
                  isNew: true,
                },
              ],
            }
          : module,
      ),
    );
    setLessonDraft((draft) => ({ ...draft, title: "" }));
    notifyPreview("Nueva clase en el temario");
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-2xl border bg-card p-5 md:grid-cols-2">
        <form onSubmit={addModule} className="space-y-2">
          <Label htmlFor="new-module">Agregar módulo</Label>
          <div className="flex gap-2">
            <Input
              id="new-module"
              value={moduleTitle}
              onChange={(event) => setModuleTitle(event.target.value)}
              placeholder="Título del módulo"
            />
            <Button type="submit" variant="outline" disabled={!moduleTitle.trim()}>
              <Plus className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only">Agregar</span>
            </Button>
          </div>
        </form>
        <form onSubmit={addLesson} className="space-y-2">
          <Label htmlFor="new-lesson">Agregar clase</Label>
          <div className="flex gap-2">
            <Select
              value={lessonDraft.moduleId}
              onValueChange={(value) => setLessonDraft((draft) => ({ ...draft, moduleId: value }))}
            >
              <SelectTrigger className="w-28 shrink-0" aria-label="Módulo">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {modules.map((module, index) => (
                  <SelectItem key={module.id} value={module.id}>
                    Módulo {index + 1}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              id="new-lesson"
              value={lessonDraft.title}
              onChange={(event) =>
                setLessonDraft((draft) => ({ ...draft, title: event.target.value }))
              }
              placeholder="Título de la clase"
            />
            <Button type="submit" variant="outline" disabled={!lessonDraft.title.trim()}>
              <Plus className="h-4 w-4" />
              <span className="sr-only sm:not-sr-only">Agregar</span>
            </Button>
          </div>
        </form>
        <div className="flex flex-wrap items-center gap-3 border-t pt-3 md:col-span-2">
          <Button
            variant="outline"
            onClick={() => notifyPreview("Carga del temario en PDF o Word")}
          >
            <FileUp className="h-4 w-4" />
            Cargar temario (PDF o Word)
          </Button>
          <p className="text-xs text-muted-foreground">
            Cada clase se graba con el avatar del curso, lleva diapositivas de fondo oscuro con
            ejemplos y se publica en el canal de YouTube.
          </p>
        </div>
      </div>

      {modules.map((module, index) => (
        <Panel key={module.id} title={`Módulo ${index + 1}. ${module.title}`} flush>
          {module.lessons.length ? (
            <ol className="divide-y">
              {module.lessons.map((lesson, lessonIndex) => {
                const release = releaseFor(course.slug, lesson.id);
                const status = lesson.isNew
                  ? "borrador"
                  : release
                    ? isReleased(release)
                      ? "publicada"
                      : "programada"
                    : "publicada";
                return (
                  <li
                    key={lesson.id}
                    className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 py-3 text-sm"
                  >
                    <span className="w-8 text-xs font-semibold text-teal">
                      {index + 1}.{lessonIndex + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      {lesson.title}
                      <span className="block text-xs text-muted-foreground">
                        {lesson.duration}
                        {release && !isReleased(release)
                          ? ` · Se publica el ${formatDate(release.date)}`
                          : ""}
                      </span>
                    </span>
                    <StatusBadge status={status} />
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => notifyPreview(`Enlace de YouTube de "${lesson.title}"`)}
                      >
                        <Youtube className="h-4 w-4" />
                        <span className="sr-only sm:not-sr-only">Video</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => notifyPreview(`Diapositivas de "${lesson.title}"`)}
                      >
                        <Presentation className="h-4 w-4" />
                        <span className="sr-only sm:not-sr-only">Diapositivas</span>
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="px-5 py-4 text-sm text-muted-foreground">
              Módulo sin clases. Agrégalas desde el formulario de arriba.
            </p>
          )}
        </Panel>
      ))}
    </div>
  );
}
