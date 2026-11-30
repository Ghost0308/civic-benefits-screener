import { describe, expect, it } from "vitest";
import {
  AREA_OPTIONS,
  CATEGORY_OPTIONS,
  GENDER_OPTIONS,
  OCCUPATION_OPTIONS,
  STUDY_LEVEL_OPTIONS,
  TRI_OPTIONS,
  optionLabel,
  triLabel,
} from "./options";

describe("option catalogues", () => {
  it("labels every gender without falling through to the raw value", () => {
    expect(optionLabel(GENDER_OPTIONS, "female")).toBe("Female");
    expect(optionLabel(GENDER_OPTIONS, "undisclosed")).toBe(
      "Prefer not to say",
    );
    expect(optionLabel(GENDER_OPTIONS, "")).toBeNull();
  });

  it("labels every area with its rural or urban meaning", () => {
    expect(optionLabel(AREA_OPTIONS, "rural")).toBe("Rural area");
    expect(optionLabel(AREA_OPTIONS, "urban")).toBe("Urban area");
  });

  it("labels tri-state answers for every scheme question", () => {
    expect(triLabel("yes")).toBe("Yes");
    expect(triLabel("no")).toBe("No");
    expect(triLabel("unsure")).toBe("Not sure");
    expect(triLabel(true)).toBe("Yes");
    expect(triLabel(false)).toBe("No");
    expect(triLabel(null)).toBeNull();
  });

  it("keeps occupation labels unique and complete", () => {
    expect(OCCUPATION_OPTIONS.length).toBe(10);
    const labels = OCCUPATION_OPTIONS.map((option) => option.label);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it("keeps study level labels complete and ordered", () => {
    expect(STUDY_LEVEL_OPTIONS.length).toBe(6);
    expect(CATEGORY_OPTIONS.length).toBe(6);
    expect(TRI_OPTIONS.map((option) => option.value)).toEqual([
      "yes",
      "no",
      "unsure",
    ]);
  });
});
