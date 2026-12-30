import { describe, expect, it } from "vitest";
import {
  transformLeaderboard,
  transformLeaderboardUser,
  transformUserStats,
} from "./transforms";

describe("transformUserStats", () => {
  it("returns null for missing data", () => {
    expect(transformUserStats(null)).toBeNull();
    expect(transformUserStats(undefined)).toBeNull();
  });

  it("normalizes a complete backend payload", () => {
    const result = transformUserStats({
      username: "octocat",
      currentStreak: { count: 12, startDate: "2026-12-18" },
      longestStreak: {
        count: 40,
        startDate: "2026-10-01",
        endDate: "2026-11-09",
      },
      contributions: 321,
      lastContributionDate: "2026-12-29",
      contributionDays: ["2026-12-28", "2026-12-29"],
    });

    expect(result).toEqual({
      currentStreak: { count: 12, startDate: "2026-12-18" },
      longestStreak: {
        count: 40,
        startDate: "2026-10-01",
        endDate: "2026-11-09",
      },
      contributions: 321,
      lastContributionDate: "2026-12-29",
      username: "octocat",
      contributionDays: ["2026-12-28", "2026-12-29"],
    });
  });

  it("fills defaults when streak fields are missing", () => {
    const result = transformUserStats({});

    expect(result.currentStreak).toEqual({ count: 0, startDate: null });
    expect(result.longestStreak.count).toBe(0);
    expect(result.contributions).toBe(0);
    expect(result.contributionDays).toEqual([]);
  });

  it("reads contribution days from a nested contributions object", () => {
    const result = transformUserStats({
      contributions: { days: [{ date: "2026-12-01", count: 2 }] },
    });

    expect(result.contributionDays).toEqual([{ date: "2026-12-01", count: 2 }]);
  });

  it("builds contribution days from the current streak window as a fallback", () => {
    const result = transformUserStats({
      currentStreak: { count: 3, startDate: "2026-12-27" },
      lastContributionDate: "2026-12-29",
    });

    expect(result.contributionDays).toEqual([
      "2026-12-27",
      "2026-12-28",
      "2026-12-29",
    ]);
  });
});

describe("transformLeaderboardUser", () => {
  it("returns null for a missing user", () => {
    expect(transformLeaderboardUser(null, 0)).toBeNull();
  });

  it("adds an avatar size when the URL has no size query", () => {
    const result = transformLeaderboardUser(
      {
        username: "octocat",
        avatar: "https://github.com/octocat.png",
        contributions: 10,
        currentStreak: { count: 4 },
      },
      2
    );

    expect(result.avatar).toBe("https://github.com/octocat.png?s=48");
    expect(result.rank).toBe(3);
  });

  it("appends the size param when the avatar already has a query string", () => {
    const result = transformLeaderboardUser(
      { username: "octocat", avatar: "https://github.com/octocat.png?foo=1" },
      0
    );

    expect(result.avatar).toBe("https://github.com/octocat.png?foo=1&s=48");
  });
});

describe("transformLeaderboard", () => {
  it("returns an empty array for non-array input", () => {
    expect(transformLeaderboard(null)).toEqual([]);
    expect(transformLeaderboard({})).toEqual([]);
  });

  it("sorts by current streak and reassigns ranks", () => {
    const result = transformLeaderboard([
      { username: "low", currentStreak: { count: 2 }, contributions: 50 },
      { username: "high", currentStreak: { count: 20 }, contributions: 10 },
      { username: "mid", currentStreak: { count: 8 }, contributions: 90 },
    ]);

    expect(result.map((user) => user.username)).toEqual(["high", "mid", "low"]);
    expect(result.map((user) => user.rank)).toEqual([1, 2, 3]);
  });
});
