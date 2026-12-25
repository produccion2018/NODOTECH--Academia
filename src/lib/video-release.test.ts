import { describe, expect, it } from "vitest";
import { releaseInstant } from "./video-release";

describe("estreno del video por turno", () => {
  it("usa la hora del turno en Colombia", () => {
    expect(releaseInstant("2027-02-01", "19:00", "Noche").toISOString()).toBe(
      "2027-02-02T00:00:00.000Z",
    );
    expect(releaseInstant("2027-02-01", "09:00", "Mañana").toISOString()).toBe(
      "2027-02-01T14:00:00.000Z",
    );
  });
  it("fines de semana pasa al sábado siguiente", () => {
    // 2027-02-01 es lunes; el sábado es el 6.
    expect(releaseInstant("2027-02-01", "09:00", "Fines de semana").toISOString()).toBe(
      "2027-02-06T14:00:00.000Z",
    );
    expect(releaseInstant("2027-02-06", "09:00", "Fines de semana").toISOString()).toBe(
      "2027-02-06T14:00:00.000Z",
    );
  });
  it("una hora mal escrita cae en las 09:00", () => {
    expect(releaseInstant("2027-02-01", "9", "Mañana").toISOString()).toBe(
      "2027-02-01T14:00:00.000Z",
    );
  });
});
