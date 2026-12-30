import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import Project from "./Project";

describe("Project", () => {
  it("shows a finished empty state instead of debug copy", () => {
    render(
      <MemoryRouter>
        <Project />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: /project showcase is on the way/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/debug mode/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /view leaderboard/i })
    ).toHaveAttribute("href", "/dashboard");
  });
});
