import { useQuery } from "@tanstack/react-query";
import { db, readWithSessionRetry } from "@/integrations/db/client";
import { useCurrentUser } from "@/hooks/use-current-user";

export type StaffArea = { type: "program" | "course"; slug: string };
export type StaffRole = { isOwner: boolean; isTeacher: boolean; areas: StaffArea[] };

const none: StaffRole = { isOwner: false, isTeacher: false, areas: [] };

/**
 * Rol de la persona actual en el panel: propietario (ve todo) o docente (solo su área). Sirve para mostrar
 * el panel y los botones que corresponden; la base valida cada lectura y escritura igual.
 */
export function useStaff() {
  const { user, isLoading } = useCurrentUser();
  const role = useQuery({
    queryKey: ["staff-role", user?.id],
    enabled: Boolean(user),
    queryFn: () =>
      readWithSessionRetry(
        async (): Promise<StaffRole> => {
          const { data, error } = await db.rpc("staff_role");
          if (error) {
            // Sin la migración 006 se usa el rol de propietario de siempre.
            const admin = await db.rpc("has_role", { _role: "admin", _user_id: user!.id });
            return { ...none, isOwner: admin.data === true };
          }
          const row = (Array.isArray(data) ? data[0] : data) as
            { is_owner: boolean; is_teacher: boolean; areas: StaffArea[] | null } | undefined;
          return row
            ? { isOwner: row.is_owner, isTeacher: row.is_teacher, areas: row.areas ?? [] }
            : none;
        },
        (r) => !r.isOwner && !r.isTeacher,
      ),
  });
  const data = role.data ?? none;
  return {
    user,
    loading: isLoading || (Boolean(user) && role.isLoading),
    ...data,
    isStaff: data.isOwner || data.isTeacher,
  };
}
