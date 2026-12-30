import { describe, expect, it } from "vitest";
import { getImpactfulProgress } from "./impactfulProgress";

describe("getImpactfulProgress", () => {
  it("returns empty highlights when there are no projects", () => {
    expect(getImpactfulProgress(null)).toEqual({
      topContributor: null,
      topStreak: null,
      recentMilestone: null,
    });
    expect(getImpactfulProgress([])).toEqual({
      topContributor: null,
      topStreak: null,
      recentMilestone: null,
    });
  });

  it("selects the top contributor, longest streak, and most recent project", () => {
    const result = getImpactfulProgress([
      {
        owner: "alice",
        name: "alpha",
        contributions: 12,
        streak: 3,
        lastUpdated: "2026-12-01",
      },
      {
        owner: "bob",
        name: "beta",
        contributions: 40,
        streak: 2,
        lastUpdated: "2026-12-20",
      },
      {
        owner: "cara",
        name: "gamma",
        contributions: 8,
        streak: 15,
        lastUpdated: "2026-12-10",
      },
    ]);

    expect(result.topContributor).toEqual({
      username: "bob",
      contributions: 40,
    });
    expect(result.topStreak).toEqual({ username: "cara", streak: 15 });
    expect(result.recentMilestone.label).toBe("beta");
  });
});
