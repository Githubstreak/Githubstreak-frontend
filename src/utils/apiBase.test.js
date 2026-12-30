import { describe, expect, it } from "vitest";
import { resolveApiBase } from "./apiBase";

describe("resolveApiBase", () => {
  it("prefers an explicit VITE_API_URL", () => {
    expect(
      resolveApiBase({ VITE_API_URL: "https://example.test", DEV: true })
    ).toBe("https://example.test");
  });

  it("uses localhost during development", () => {
    expect(resolveApiBase({ DEV: true })).toBe("http://localhost:3001");
  });

  it("uses the production API otherwise", () => {
    expect(resolveApiBase({ DEV: false })).toBe(
      "https://api.ggithubstreak.com"
    );
  });
});
