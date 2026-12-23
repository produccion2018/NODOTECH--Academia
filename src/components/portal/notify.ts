import { toast } from "sonner";

/**
 * Respuesta visual para acciones que dependen del backend. Deja claro que el cambio solo
 * existe en esta vista y que todavía no se guardó ni se envió.
 */
export function notifyPreview(action: string) {
  toast(action, {
    description:
      "Cambio visible solo en esta vista de demostración. Se guardará cuando se conecte la plataforma.",
  });
}
