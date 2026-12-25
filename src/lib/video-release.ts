/** Colombia no tiene horario de verano: siempre UTC-5. */
const BOGOTA_OFFSET = "-05:00";

/**
 * Momento en que un estudiante puede ver un video con fecha de estreno: ese día a la hora de su
 * turno. «Fines de semana» se corre al primer sábado desde la fecha de estreno.
 */
export function releaseInstant(releaseDate: string, hora: string, turno: string): Date {
  let date = releaseDate;
  if (turno === "Fines de semana") {
    const d = new Date(`${releaseDate}T12:00:00Z`);
    const toSaturday = (6 - d.getUTCDay() + 7) % 7;
    d.setUTCDate(d.getUTCDate() + toSaturday);
    date = d.toISOString().slice(0, 10);
  }
  const hhmm = /^\d{2}:\d{2}$/.test(hora) ? hora : "09:00";
  return new Date(`${date}T${hhmm}:00${BOGOTA_OFFSET}`);
}

export const formatRelease = (d: Date) =>
  d.toLocaleString("es-CO", { dateStyle: "full", timeStyle: "short", timeZone: "America/Bogota" });
