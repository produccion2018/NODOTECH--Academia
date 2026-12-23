/* eslint-disable @typescript-eslint/no-explicit-any -- las tablas nuevas no están en los tipos generados */
import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@neon/neon-js/supabase";
import { supabase } from "@/integrations/supabase/client";

/**
 * Cliente de base de datos del sitio.
 *
 * Si están definidas VITE_NEON_AUTH_URL y VITE_NEON_DATA_API_URL (vista previa de Vercel), usa la base
 * de NODOTECH en Neon (Neon Auth + Data API) con el cliente compatible con Supabase de @neon/neon-js.
 * Si no, sigue usando el Supabase de Lovable Cloud que ya estaba configurado, sin cambios.
 * Las direcciones son públicas (no son claves); los permisos los decide la base con RLS.
 */
const NEON_AUTH_URL = import.meta.env["VITE_NEON_AUTH_URL"] as string | undefined;
const NEON_DATA_API_URL = import.meta.env["VITE_NEON_DATA_API_URL"] as string | undefined;

export const usesNeon = Boolean(NEON_AUTH_URL && NEON_DATA_API_URL);

let neonClient: SupabaseClient<any> | undefined;

function getNeonClient(): SupabaseClient<any> {
  neonClient ??= createClient({
    // Sin sesión, pide un token anónimo: así el sitio público lee lo publicado y envía formularios.
    auth: { url: NEON_AUTH_URL as string, allowAnonymous: true },
    dataApi: { url: NEON_DATA_API_URL as string },
  }) as unknown as SupabaseClient<any>;
  return neonClient;
}

export const db: SupabaseClient<any> = usesNeon
  ? new Proxy({} as SupabaseClient<any>, {
      get(_, prop) {
        const client = getNeonClient();
        const value = Reflect.get(client, prop, client) as unknown;
        return typeof value === "function"
          ? (value as (...a: unknown[]) => unknown).bind(client)
          : value;
      },
    })
  : (supabase as unknown as SupabaseClient<any>);

/** Crea el perfil y el rol de estudiante si faltan (en Neon no hay disparadores sobre las cuentas). */
export async function ensureAccount(fullName?: string) {
  if (!usesNeon) return;
  const call = () => db.rpc("ensure_my_account", { _full_name: fullName ?? null });
  let { error } = await call();
  if (error) {
    // Justo después de ingresar, el primer pedido puede salir antes de que el cliente tenga el token nuevo.
    await db.auth.getSession();
    await new Promise((resolve) => setTimeout(resolve, 800));
    ({ error } = await call());
  }
  if (error) console.warn("[NODOTECH] No se pudo preparar la cuenta:", error.message);
}

/**
 * Llama una función de la base y, si el primer pedido salió sin el token listo (la Data API lo recibe sin
 * cuerpo o sin sesión), renueva la sesión y reintenta una vez. Solo para operaciones que la base protege
 * contra duplicados (por ejemplo, submit_enrollment).
 */
export async function rpcWithRetry(fn: string, args: Record<string, unknown>) {
  let result = await db.rpc(fn, args);
  if (result.error && /schema cache|JWT|Inicia sesión|401/i.test(result.error.message)) {
    await db.auth.getSession();
    await new Promise((resolve) => setTimeout(resolve, 800));
    result = await db.rpc(fn, args);
  }
  return result;
}

/**
 * Repite una lectura una vez si su resultado parece hecho sin la sesión del usuario (por ejemplo, una lista
 * vacía o "no es propietario"): justo después de ingresar o al renovar el token, la Data API puede recibir el
 * token anónimo y las políticas devuelven vacío en lugar de un error.
 */
export async function readWithSessionRetry<T>(
  read: () => Promise<T>,
  looksAnonymous: (value: T) => boolean,
): Promise<T> {
  const first = await read();
  if (!usesNeon || !looksAnonymous(first)) return first;
  await db.auth.getSession();
  await new Promise((resolve) => setTimeout(resolve, 600));
  return read();
}
