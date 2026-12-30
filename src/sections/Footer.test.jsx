import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Footer from "./Footer";

vi.mock("@vercel/analytics", () => ({
  track: vi.fn(),
}));

describe("Footer", () => {
  it("uses the GitHubStreak brand and current live links", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    expect(screen.getByText(/GitHubStreak\. All rights reserved/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /leaderboard/i })).toHaveAttribute(
      "href",
      "/dashboard#leaderboard"
    );
  });
});
