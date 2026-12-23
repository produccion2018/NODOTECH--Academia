import { useQuery } from "@tanstack/react-query";
import { db as supabase } from "@/integrations/db/client";

export function useCurrentUser() {
  const { data: user, isLoading } = useQuery({
    queryKey: ["auth-user"],
    queryFn: async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) return null;
      return data.user;
    },
    staleTime: 30_000,
  });

  return { user: user ?? null, isLoading };
}
