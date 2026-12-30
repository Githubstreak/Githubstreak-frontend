import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import InputText from "./InputText";

describe("InputText", () => {
  it("associates the label with the input and accepts typing", async () => {
    const user = userEvent.setup();
    render(<InputText label="GitHub username" placeholder="octocat" />);

    const input = screen.getByLabelText("GitHub username");
    await user.type(input, "kwame");

    expect(input).toHaveValue("kwame");
  });
});
