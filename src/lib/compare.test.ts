import { describe, expect, it } from "vitest";
import {
  DEFAULT_COMPARE_IDS,
  parseCompareIds,
  resolveComparedSchemes,
  sharedDocuments,
} from "./compare";
import { SCHEMES } from "./schemes";

describe("scheme comparison helpers", () => {
  it("falls back to default IDs when input is empty or invalid", () => {
    expect(parseCompareIds(null)).toEqual([...DEFAULT_COMPARE_IDS]);
    expect(parseCompareIds("")).toEqual([...DEFAULT_COMPARE_IDS]);
    expect(parseCompareIds("unknown-1,unknown-2")).toEqual([
      ...DEFAULT_COMPARE_IDS,
    ]);
  });

  it("deduplicates valid scheme IDs and caps at max", () => {
    const ids = parseCompareIds("apy, pm-kisan, apy, mgnrega, ujjwala, pm-jay");
    expect(ids).toEqual(["apy", "pm-kisan", "mgnrega", "ujjwala"]);
  });

  it("ignores unknown IDs mixed with valid IDs", () => {
    expect(parseCompareIds("pm-jay,nope,sukanya-samriddhi")).toEqual([
      "pm-jay",
      "sukanya-samriddhi",
    ]);
  });

  it("identifies common documents across compared schemes", () => {
    const picked = resolveComparedSchemes(["pm-kisan", "apy", "mgnrega"]);
    expect(picked).toHaveLength(3);
    const shared = sharedDocuments(picked);
    expect(shared).toContain("Aadhaar card");
    expect(shared).toContain("Bank or post office account");
  });

  it("returns no shared documents when fewer than two schemes are selected", () => {
    expect(sharedDocuments([SCHEMES[0]])).toEqual([]);
  });
});
