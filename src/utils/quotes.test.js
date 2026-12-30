import { describe, expect, it } from "vitest";
import QUOTES, { getDailyQuote, getRandomQuote, getStreakQuote } from "./quotes";

describe("quotes", () => {
  it("exposes a non-empty quote list with text and author", () => {
    expect(QUOTES.length).toBeGreaterThan(5);
    expect(QUOTES[0]).toEqual(
      expect.objectContaining({
        text: expect.any(String),
        author: expect.any(String),
      })
    );
  });

  it("returns a quote from the list for the daily and random helpers", () => {
    expect(QUOTES).toContainEqual(getDailyQuote());
    expect(QUOTES).toContainEqual(getRandomQuote());
  });

  it("returns milestone copy for empty, weekly, and monthly streaks", () => {
    expect(getStreakQuote(0).text).toMatch(/single commit/i);
    expect(getStreakQuote(7).author).toBe("GitHubStreak");
    expect(getStreakQuote(30).text).toMatch(/30 days/i);
  });
});
