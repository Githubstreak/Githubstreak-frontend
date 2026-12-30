import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Features from "./Features";

describe("Features", () => {
  it("lists the core product features and onboarding steps", () => {
    render(<Features />);

    expect(screen.getByText("Streak Tracking")).toBeInTheDocument();
    expect(screen.getByText("Leaderboards")).toBeInTheDocument();
    expect(screen.getByText("Achievements")).toBeInTheDocument();
    expect(screen.getByText("Connect GitHub")).toBeInTheDocument();
    expect(screen.getByText("Compete & Grow")).toBeInTheDocument();
  });
});
