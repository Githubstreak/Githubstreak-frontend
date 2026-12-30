import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Topthree from "./Topthree";

describe("Topthree", () => {
  it("renders nothing without leaderboard data", () => {
    const { container } = render(<Topthree topThree={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("asks for more contributors when fewer than three users exist", () => {
    render(
      <Topthree
        topThree={[
          { username: "octocat", currentStreak: { count: 4 }, contributions: 9 },
        ]}
      />
    );

    expect(
      screen.getByText(/more contributors needed for the podium/i)
    ).toBeInTheDocument();
  });
});
