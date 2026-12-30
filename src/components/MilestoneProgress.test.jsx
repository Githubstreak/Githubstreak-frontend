import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import MilestoneProgress from "./MilestoneProgress";

describe("MilestoneProgress", () => {
  it("shows days remaining to the next streak milestone", () => {
    render(<MilestoneProgress currentStreak={3} />);
    expect(screen.getByText(/4 days to 7-day milestone/i)).toBeInTheDocument();
  });

  it("advances to the 30-day milestone after a week", () => {
    render(<MilestoneProgress currentStreak={7} />);
    expect(screen.getByText(/23 days to 30-day milestone/i)).toBeInTheDocument();
  });
});
