import { describe, expect, it } from "vitest";
import { INITIAL_ANSWERS } from "./answers";
import { SCHEMES } from "./schemes";
import { validateAge, validateIncome } from "./answers";

const EXPECTED_ANSWER_KEYS = [
  "age",
  "annualIncome",
  "area",
  "category",
  "gender",
  "hasBankAccount",
  "hasGirlChildUnder10",
  "hasLpgConnection",
  "hasRationCard",
  "incomeUnknown",
  "isIncomeTaxPayer",
  "occupation",
  "ownsCultivableLand",
  "studyingAfter10",
  "studyLevel",
];

function answers(overrides: Record<string, string | boolean> = {}) {
  return {
    ...INITIAL_ANSWERS,
    ...overrides,
  } as typeof INITIAL_ANSWERS;
}

describe("privacy and security invariants", () => {
  it("keeps the answer surface free of identity-bearing field names", () => {
    expect(Object.keys(INITIAL_ANSWERS).sort()).toEqual([
      ...EXPECTED_ANSWER_KEYS,
    ].sort());
    for (const key of Object.keys(INITIAL_ANSWERS)) {
      expect(key).not.toMatch(/aadhaar|pan|passport|cardNumber|accountNumber/i);
    }
  });

  it("validates every numeric input as a plain number before screening", () => {
    expect(validateAge(`<img src=x onerror="alert(1)">`)).toBeTruthy();
    expect(validateAge("34<script>alert(1)</script>")).toBeTruthy();
    expect(
      validateIncome(answers({ annualIncome: `<script>alert(1)</script>` })),
    ).toBeTruthy();
    expect(
      validateIncome(answers({ annualIncome: `"><svg onload=alert(1)>` })),
    ).toBeTruthy();
  });

  it("points every official source at an https address", () => {
    expect(SCHEMES.length).toBeGreaterThan(0);
    for (const scheme of SCHEMES) {
      expect(scheme.officialUrl).toMatch(/^https:\/\/[^/]+\//);
      expect(scheme.documents.length).toBeGreaterThan(0);
      expect(
        scheme.documents.every((document) => typeof document === "string"),
      ).toBe(true);
    }
  });
});
