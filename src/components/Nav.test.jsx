import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Nav from "./Nav";

vi.mock("@clerk/clerk-react", () => ({
  SignedIn: () => null,
  SignedOut: ({ children }) => children,
  SignInButton: ({ children, className }) =>
    children ?? (
      <button type="button" className={className}>
        Sign in
      </button>
    ),
  UserButton: () => <div>User</div>,
}));

vi.mock("../context/UserStatsContext", () => ({
  useUserStats: () => ({ userStats: null, streakStatus: null }),
}));

describe("Nav", () => {
  it("renders the GitHubStreak brand and primary destinations", () => {
    render(
      <MemoryRouter>
        <Nav />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: /^github\s*streak$/i })
    ).toHaveAttribute("href", "/");
    expect(
      screen.getAllByRole("link", { name: /dashboard/i })[0]
    ).toHaveAttribute("href", "/dashboard");
    expect(
      screen.getAllByRole("link", { name: /projects/i })[0]
    ).toHaveAttribute("href", "/project");
  });
});
