import { describe, expect, it } from "vitest";
import { capitalize } from "./utils";

describe("capitalize", () => {
  it("uppercases the first character", () => {
    expect(capitalize("streak")).toBe("Streak");
  });
});
