import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ErrorBoundary from "./ErrorBoundary";

const Boom = ({ shouldThrow }) => {
  if (shouldThrow) {
    throw new Error("boom");
  }
  return <p>Recovered content</p>;
};

describe("ErrorBoundary", () => {
  it("renders children when nothing throws", () => {
    render(
      <ErrorBoundary>
        <p>Healthy section</p>
      </ErrorBoundary>
    );

    expect(screen.getByText("Healthy section")).toBeInTheDocument();
  });

  it("shows a retry fallback after a child crash", async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    const { rerender } = render(
      <ErrorBoundary>
        <Boom shouldThrow />
      </ErrorBoundary>
    );

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();

    rerender(
      <ErrorBoundary>
        <Boom shouldThrow={false} />
      </ErrorBoundary>
    );

    await user.click(screen.getByRole("button", { name: /retry/i }));
    expect(screen.getByText("Recovered content")).toBeInTheDocument();

    spy.mockRestore();
  });
});
