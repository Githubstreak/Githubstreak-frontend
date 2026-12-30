import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import LevelProgress from "./LevelProgress";

describe("LevelProgress", () => {
  it("starts new developers at the Newbie level", () => {
    render(
      <LevelProgress
        totalContributions={0}
        currentStreak={0}
        longestStreak={0}
      />
    );

    expect(screen.getAllByText("Newbie").length).toBeGreaterThan(0);
    expect(screen.getByText("0 XP")).toBeInTheDocument();
  });

  it("adds contribution and streak bonuses into total XP", () => {
    render(
      <LevelProgress
        totalContributions={100}
        currentStreak={10}
        longestStreak={20}
      />
    );

    // 100 + (10 * 2) + (20 * 3) = 180 XP, which is Beginner (100 XP)
    expect(screen.getByText("180 XP")).toBeInTheDocument();
    expect(screen.getAllByText("Beginner").length).toBeGreaterThan(0);
  });
});
