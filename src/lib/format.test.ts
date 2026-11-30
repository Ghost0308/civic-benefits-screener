import { describe, expect, it } from "vitest";
import { formatInr, plural } from "./format";

describe("formatInr", () => {
  it("formats rupees using the Indian digit grouping", () => {
    expect(formatInr(0)).toBe("₹0");
    expect(formatInr(6000)).toBe("₹6,000");
    expect(formatInr(180_000)).toBe("₹1,80,000");
    expect(formatInr(1_234_567)).toBe("₹12,34,567");
  });

  it("rounds to whole rupees", () => {
    expect(formatInr(249_999.6)).toBe("₹2,50,000");
    expect(formatInr(1.4)).toBe("₹1");
  });

  it("handles negative values without throwing", () => {
    expect(formatInr(-500)).toContain("500");
  });
});

describe("plural", () => {
  it("uses the singular form for one", () => {
    expect(plural(1, "scheme")).toBe("scheme");
    expect(plural(1, "match", "matches")).toBe("match");
  });

  it("adds an s by default", () => {
    expect(plural(0, "scheme")).toBe("schemes");
    expect(plural(2, "scheme")).toBe("schemes");
    expect(plural(-1, "scheme")).toBe("schemes");
  });

  it("accepts an explicit plural form", () => {
    expect(plural(2, "match", "matches")).toBe("matches");
  });
});
