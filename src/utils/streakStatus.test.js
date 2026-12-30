import { describe, expect, it } from "vitest";
import { getStreakStatus, getTimeUntilReset } from "./streakStatus";

describe("getStreakStatus", () => {
  const now = new Date("2026-12-30T15:00:00.000Z");

  it("returns null when there is no last contribution", () => {
    expect(getStreakStatus(null, now)).toBeNull();
    expect(getStreakStatus("not-a-date", now)).toBeNull();
  });

  it("returns today when the last contribution is the current UTC day", () => {
    expect(getStreakStatus("2026-12-30T01:00:00.000Z", now)).toBe("today");
  });

  it("returns pending when the last contribution was yesterday UTC", () => {
    expect(getStreakStatus("2026-12-29T23:00:00.000Z", now)).toBe("pending");
  });

  it("returns broken when the last contribution is older than yesterday", () => {
    expect(getStreakStatus("2026-12-28T12:00:00.000Z", now)).toBe("broken");
  });
});

describe("getTimeUntilReset", () => {
  it("counts down to the next UTC midnight", () => {
    const now = new Date("2026-12-30T21:30:00.000Z");
    expect(getTimeUntilReset(now)).toEqual({
      hours: 2,
      minutes: 30,
      msUntilReset: 2.5 * 60 * 60 * 1000,
    });
  });
});
