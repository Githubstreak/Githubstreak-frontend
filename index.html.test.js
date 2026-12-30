import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("index.html", () => {
  const html = readFileSync(resolve("index.html"), "utf8");

  it("uses GitHubStreak as the document title", () => {
    expect(html).toContain("<title>GitHubStreak");
    expect(html).not.toContain("GGithubstreak");
  });

  it("points the canonical URL at the live site", () => {
    expect(html).toContain('href="https://www.ggithubstreak.com"');
  });
});
