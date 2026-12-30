import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import Hero from "./Hero";

vi.mock("@clerk/clerk-react", () => ({
  SignedIn: () => null,
  SignedOut: ({ children }) => children,
  SignInButton: ({ children }) => children,
}));

describe("Hero", () => {
  it("presents the product headline and sign-in call to action", () => {
    render(
      <MemoryRouter>
        <Hero />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: /build your\s*coding habit/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /get started free/i })
    ).toBeInTheDocument();
  });
});
