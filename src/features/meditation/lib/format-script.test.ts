import { describe, expect, it } from "vitest";
import { toMarkdown } from "./format-script";

describe("toMarkdown", () => {
  it("normalises whitespace and emphasises breathwork cues", () => {
    const input = "Inhale softly\n\nexhale slowly";
    const markdown = toMarkdown(input);

    expect(markdown).toContain("**Inhale** softly");
    expect(markdown).toContain("**Exhale** slowly");
  });
});
