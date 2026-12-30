import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import AchievementBadges from "./AchievementBadges";

describe("AchievementBadges", () => {
  it("unlocks streak and contribution badges from the given stats", () => {
    render(<AchievementBadges currentStreak={7} totalContributions={100} />);

    expect(
      screen.getByText((_, element) => element?.textContent === "3/9 unlocked")
    ).toBeInTheDocument();
  });

  it("reveals the remaining achievements", async () => {
    const user = userEvent.setup();
    render(<AchievementBadges currentStreak={0} totalContributions={0} />);

    await user.click(
      screen.getByRole("button", { name: /show 3 more achievements/i })
    );

    expect(
      screen.getByRole("button", { name: /show less/i })
    ).toBeInTheDocument();
  });
});
