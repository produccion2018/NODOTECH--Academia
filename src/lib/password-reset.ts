/* eslint-disable @typescript-eslint/no-explicit-any -- el cliente de Neon Auth no trae tipos para el plugin de códigos */
import { db, usesNeon } from "@/integrations/db/client";

/**
 * Recuperación de contraseña real con código de 6 dígitos enviado al correo (Neon Auth, plugin email OTP).
 * La contraseña nunca pasa por nuestro código de servidor ni se guarda en texto plano.
 */
type Result = { ok: true } | { ok: false; message: string };

function betterAuth(): any {
  return (db.auth as any).getBetterAuthInstance?.();
}

function fail(error: unknown, fallback: string): Result {
  const message = (error as { message?: string } | null)?.message;
  return { ok: false, message: message ? `${fallback} (${message})` : fallback };
}

export async function sendResetCode(email: string): Promise<Result> {
  try {
    if (usesNeon) {
      const res = await betterAuth().emailOtp.sendVerificationOtp({
        email,
        type: "forget-password",
      });
      if (res?.error) return fail(res.error, "No pudimos enviar el código");
      return { ok: true };
    }
    const { error } = await db.auth.resetPasswordForEmail(email);
    return error ? fail(error, "No pudimos enviar el código") : { ok: true };
  } catch (error) {
    return fail(error, "No pudimos enviar el código");
  }
}

export async function checkResetCode(email: string, otp: string): Promise<Result> {
  try {
    if (usesNeon) {
      const res = await betterAuth().emailOtp.checkVerificationOtp({
        email,
        otp,
        type: "forget-password",
      });
      if (res?.error || !res?.data?.success)
        return fail(res?.error, "El código no es válido o ya venció");
      return { ok: true };
    }
    const { error } = await db.auth.verifyOtp({ email, token: otp, type: "recovery" });
    return error ? fail(error, "El código no es válido o ya venció") : { ok: true };
  } catch (error) {
    return fail(error, "El código no es válido o ya venció");
  }
}

export async function resetPassword(email: string, otp: string, password: string): Promise<Result> {
  try {
    if (usesNeon) {
      const res = await betterAuth().emailOtp.resetPassword({ email, otp, password });
      if (res?.error) return fail(res.error, "No pudimos cambiar la contraseña");
      return { ok: true };
    }
    const { error } = await db.auth.updateUser({ password });
    return error ? fail(error, "No pudimos cambiar la contraseña") : { ok: true };
  } catch (error) {
    return fail(error, "No pudimos cambiar la contraseña");
  }
}
