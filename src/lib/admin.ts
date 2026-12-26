import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCurrentUser } from "@/hooks/use-current-user";
import { db } from "@/integrations/db/client";
import type { Evaluation, ProgramCurriculum } from "@/data/curriculum-types";
import { getLearningPath } from "@/lib/learning-path";

/**
 * Las tablas del panel no están en los tipos generados, así que se consultan con un cliente sin tipos
 * (Neon en la vista previa, Supabase en el resto). La seguridad la imponen GRANT y RLS en la base.
 */
export { db };
const supabase = db;

export type ContentData = {
  title?: string;
  summary?: string;
  duration?: string;
  hours?: number;
  image?: string;
  prerequisites?: string[];
  /** Cursos que forman parte de una carrera (solo carreras). */
  courseSlugs?: string[];
  curriculum?: ProgramCurriculum;
  /** Archivado: no se publica ni se muestra en la lista principal del panel. No borra nada. */
  archived?: boolean;
  /** Ficha académica editada en el panel. Lo que no se edite se sigue tomando de src/data/fichas.ts. */
  ficha?: FichaOverride;
};

export type FichaOverride = {
  /** Objetivos (carreras: competencias; cursos: lo que podrá hacer al terminar). */
  objectives?: string[];
  entryProfile?: string;
  /** Solo carreras. */
  graduateProfile?: string;
  /** Solo carreras. */
  requirements?: string[];
  /** Solo carreras: descripción del proyecto integrador. */
  finalProject?: string;
  /** Criterios propios de aprobación; se suman a las reglas comunes. */
  approval?: string[];
};

export type ContentRow = {
  item_type: "program" | "course";
  item_slug: string;
  published: boolean | null;
  data: ContentData;
  updated_at: string;
};

/** Comprueba el rol en la base (función has_role). Ocultar botones no es seguridad: la base también lo valida. */
export function useIsAdmin() {
  const { user, isLoading } = useCurrentUser();
  const role = useQuery({
    queryKey: ["is-admin", user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase.rpc("has_role", {
        _role: "admin",
        _user_id: user!.id,
      });
      if (error) throw error;
      return Boolean(data);
    },
  });
  return {
    user,
    loading: isLoading || (Boolean(user) && role.isLoading),
    isAdmin: role.data === true,
  };
}

/** Contenido editado desde el panel. Si la tabla no existe todavía, devuelve el error para mostrarlo. */
export function useContentOverrides() {
  return useQuery({
    queryKey: ["academic-content"],
    queryFn: async () => {
      const { data, error } = await db
        .from("academic_content")
        .select("item_type,item_slug,published,data,updated_at");
      if (error) throw error;
      return (data ?? []) as ContentRow[];
    },
    retry: false,
    staleTime: 60_000,
  });
}

/**
 * Copia la clave de respuestas de cada evaluación a la tabla privada evaluation_keys.
 * La nota la calcula la base con esa clave (función submit_evaluation_attempt).
 */
export async function syncEvaluationKeys(
  itemSlug: string,
  classes: { id: string; evaluation?: Evaluation | undefined }[],
) {
  const rows = classes
    .filter((c) => c.evaluation && c.evaluation.questions.length > 0)
    .map((c) => ({
      item_slug: itemSlug,
      class_id: c.id,
      questions: c.evaluation!.questions,
      attempts_allowed: c.evaluation!.attemptsAllowed,
      passing_grade: c.evaluation!.passingGrade,
      updated_at: new Date().toISOString(),
    }));
  if (rows.length === 0) return 0;
  const { error } = await db.from("evaluation_keys").upsert(rows);
  if (error) throw error;
  return rows.length;
}

export function curriculumClasses(curriculum: ProgramCurriculum | undefined) {
  return (curriculum?.stages ?? []).flatMap((s) =>
    s.modules.flatMap((m) => m.units.flatMap((u) => u.classes)),
  );
}

export function useSaveContent() {
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();
  return async (row: Omit<ContentRow, "updated_at">, action: string) => {
    if (!user) throw new Error("Sesión vencida");
    const { error } = await db
      .from("academic_content")
      .upsert({ ...row, updated_at: new Date().toISOString(), updated_by: user.id });
    if (error) throw error;
    // Las respuestas correctas van a evaluation_keys (privada) para que la base corrija las evaluaciones.
    const classes = getLearningPath(row.item_type, row.item_slug, row.data.curriculum)?.classes;
    if (classes) await syncEvaluationKeys(row.item_slug, classes);
    // Parciales de módulo: se corrigen con la misma tabla, con la clave «parcial:<módulo>».
    const exams = (row.data.curriculum?.stages ?? [])
      .flatMap((s) => s.modules)
      .filter((m) => m.exam)
      .map((m) => ({ id: `parcial:${m.id}`, evaluation: m.exam }));
    if (exams.length) await syncEvaluationKeys(row.item_slug, exams);
    await db.from("admin_audit_log").insert({
      actor_id: user.id,
      action,
      target: `${row.item_type}:${row.item_slug}`,
      detail: { published: row.published },
    });
    await queryClient.invalidateQueries({ queryKey: ["academic-content"] });
  };
}

/** Filas de claves de corrección de un temario (clases y parciales de módulo). */
export function evaluationKeyRows(
  itemType: string,
  itemSlug: string,
  curriculum: ProgramCurriculum | undefined,
) {
  const classes = getLearningPath(itemType, itemSlug, curriculum)?.classes ?? [];
  const exams = (curriculum?.stages ?? [])
    .flatMap((s) => s.modules)
    .filter((m) => m.exam)
    .map((m) => ({ id: `parcial:${m.id}`, evaluation: m.exam }));
  return [...classes, ...exams]
    .filter((c) => c.evaluation && c.evaluation.questions.length > 0)
    .map((c) => ({
      class_id: c.id,
      questions: c.evaluation!.questions,
      attempts_allowed: c.evaluation!.attemptsAllowed,
      passing_grade: c.evaluation!.passingGrade,
    }));
}

/**
 * Guardado del docente: la base guarda SOLO el temario de su área y sus claves de corrección
 * (función teacher_save_content). Nombre, ficha y «Publicado» quedan como los dejó el propietario.
 */
export function useTeacherSaveContent() {
  const queryClient = useQueryClient();
  return async (itemType: string, itemSlug: string, curriculum: ProgramCurriculum) => {
    const { error } = await db.rpc("teacher_save_content", {
      _item_type: itemType,
      _item_slug: itemSlug,
      _curriculum: curriculum,
      _keys: evaluationKeyRows(itemType, itemSlug, curriculum),
    });
    if (error) throw error;
    await queryClient.invalidateQueries({ queryKey: ["academic-content"] });
  };
}

export function useDeleteContent() {
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();
  return async (itemType: string, itemSlug: string) => {
    if (!user) throw new Error("Sesión vencida");
    const { count, error: countError } = await supabase
      .from("enrollments")
      .select("id", { count: "exact", head: true })
      .eq("item_type", itemType)
      .eq("item_slug", itemSlug);
    if (countError) throw countError;
    if ((count ?? 0) > 0)
      throw new Error(`Tiene ${count} inscripciones. Despublícalo en lugar de eliminarlo.`);
    const { error } = await db
      .from("academic_content")
      .delete()
      .eq("item_type", itemType)
      .eq("item_slug", itemSlug);
    if (error) throw error;
    await db.from("admin_audit_log").insert({
      actor_id: user.id,
      action: "eliminar",
      target: `${itemType}:${itemSlug}`,
      detail: {},
    });
    await queryClient.invalidateQueries({ queryKey: ["academic-content"] });
  };
}

/** Texto del error, venga como Error o como objeto de Supabase ({ message, code }). */
export function errorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (error && typeof error === "object" && "message" in error)
    return String((error as { message: unknown }).message);
  return String(error ?? "");
}

/** Mensaje claro cuando la base todavía no tiene las tablas del panel. */
export function describeDbError(error: unknown) {
  const message = errorMessage(error);
  if (
    /academic_content|admin_audit_log|evaluation_keys|evaluation_attempts|submit_evaluation_attempt|relation|schema cache|does not exist|42P01|PGRST2/i.test(
      message,
    )
  )
    return "La base de datos todavía no tiene activadas las tablas del panel (migración docs/neon/esquema-nodotech.sql).";
  if (/row-level security|permission denied|42501/i.test(message))
    return "La base rechazó la operación por permisos. Revisa que tu cuenta sea de propietario y que hayas verificado el doble factor.";
  return message || "Error desconocido";
}

/** Registra una acción del propietario en la auditoría (la base exige que sea él mismo y con doble factor). */
export async function logAudit(
  action: string,
  target: string,
  detail: Record<string, unknown> = {},
) {
  const { data } = await db.auth.getSession();
  const actor = data.session?.user?.id;
  if (!actor) return;
  await db.from("admin_audit_log").insert({ actor_id: actor, action, target, detail });
}
