import { useQuery } from "@tanstack/react-query";
import { db as supabase } from "@/integrations/db/client";

type Settings = Record<string, unknown>;

export type Institution = {
  nombre: string;
  ciudad: string;
  correo_contacto: string;
  telefono: string;
  sitio: string;
};
export type EvaluationDefaults = {
  prep_seconds: number;
  eval_seconds: number;
  per_question_seconds: number;
  question_count: number;
  attempts_allowed: number;
  nota_minima: number;
};
export const evaluationDefaults: EvaluationDefaults = {
  prep_seconds: 300,
  eval_seconds: 120,
  per_question_seconds: 60,
  question_count: 3,
  attempts_allowed: 2,
  nota_minima: 3,
};

export function useInstitutionSettings() {
  return useQuery({
    queryKey: ["institution-settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("institution_settings").select("key,value");
      if (error) throw error;
      return Object.fromEntries(
        (data as { key: string; value: unknown }[]).map((r) => [r.key, r.value]),
      ) as Settings;
    },
  });
}
