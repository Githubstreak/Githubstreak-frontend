import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Faq from "./Faq";

describe("Faq", () => {
  it("opens and closes an answer when a question is clicked", async () => {
    const user = userEvent.setup();
    render(<Faq />);

    const question = screen.getByRole("button", {
      name: /what is githubstreak/i,
    });
    expect(question).toHaveAttribute("aria-expanded", "false");

    await user.click(question);
    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(/platform designed to help developers/i)
    ).toBeVisible();

    await user.click(question);
    expect(question).toHaveAttribute("aria-expanded", "false");
  });
});
