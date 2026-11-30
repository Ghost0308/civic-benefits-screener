import { describe, expect, it } from "vitest";
import {
  INITIAL_ANSWERS,
  hasErrors,
  toScreenInput,
  validateAge,
  validateAll,
  validateIncome,
  validateStep,
  type FormAnswers,
} from "./answers";

export function completeAnswers(
  overrides: Partial<FormAnswers> = {},
): FormAnswers {
  return {
    ...INITIAL_ANSWERS,
    age: "34",
    gender: "female",
    area: "rural",
    annualIncome: "1,80,000",
    category: "sc",
    occupation: "farmer",
    hasRationCard: "yes",
    isIncomeTaxPayer: "no",
    ownsCultivableLand: "yes",
    hasLpgConnection: "no",
    hasBankAccount: "yes",
    hasGirlChildUnder10: "no",
    studyingAfter10: "no",
    studyLevel: "",
    ...overrides,
  };
}

describe("validateAge", () => {
  it("accepts ages across the full supported range", () => {
    expect(validateAge("1")).toBeUndefined();
    expect(validateAge("18")).toBeUndefined();
    expect(validateAge("40")).toBeUndefined();
    expect(validateAge("120")).toBeUndefined();
  });

  it("accepts padded and leading-zero digits", () => {
    expect(validateAge(" 34 ")).toBeUndefined();
    expect(validateAge("007")).toBeUndefined();
  });

  it.each(["", "   ", "0", "121", "999", "-1", "12.5", "twelve", "34 years"])(
    "rejects %j",
    (value) => {
      expect(validateAge(value)).toBeTruthy();
    },
  );

  it("uses a whole-number message for malformed input", () => {
    expect(validateAge("12.5")).toContain("whole number");
    expect(validateAge("")).toContain("Enter your age");
  });
});

describe("validateIncome", () => {
  it("skips validation when income is marked unknown", () => {
    expect(
      validateIncome(completeAnswers({ incomeUnknown: true, annualIncome: "" })),
    ).toBeUndefined();
    expect(
      validateIncome(
        completeAnswers({ incomeUnknown: true, annualIncome: "not a number" }),
      ),
    ).toBeUndefined();
  });

  it("accepts formatted, spaced and boundary amounts", () => {
    for (const annualIncome of [
      "0",
      "180000",
      "1,80,000",
      " 2 50 000 ",
      "1000000000",
    ]) {
      expect(validateIncome(completeAnswers({ annualIncome }))).toBeUndefined();
    }
  });

  it("requires an amount when income is not marked unknown", () => {
    expect(validateIncome(completeAnswers({ annualIncome: "" }))).toContain(
      "annual household income",
    );
    expect(validateIncome(completeAnswers({ annualIncome: "  " }))).toBeTruthy();
  });

  it("rejects malformed amounts", () => {
    for (const annualIncome of [
      "-1",
      "12.5",
      "₹1000",
      "one lakh",
      "12345678901",
    ]) {
      expect(
        validateIncome(completeAnswers({ annualIncome })),
      ).toBeTruthy();
    }
  });

  it("rejects amounts above the sanity ceiling", () => {
    expect(
      validateIncome(completeAnswers({ annualIncome: "1,000,000,001" })),
    ).toContain("too high");
  });
});

describe("validateStep", () => {
  it("returns no errors for complete answers", () => {
    expect(validateStep(0, completeAnswers())).toEqual({});
    expect(validateStep(1, completeAnswers())).toEqual({});
    expect(validateStep(2, completeAnswers())).toEqual({});
    expect(validateAll(completeAnswers())).toEqual({});
  });

  it("reports every missing field in the about step", () => {
    const errors = validateStep(0, INITIAL_ANSWERS);
    expect(Object.keys(errors).sort()).toEqual([
      "age",
      "area",
      "category",
      "gender",
    ]);
  });

  it("reports missing household answers", () => {
    const errors = validateStep(
      1,
      completeAnswers({
        annualIncome: "",
        hasRationCard: "",
        isIncomeTaxPayer: "",
        hasGirlChildUnder10: "",
      }),
    );
    expect(Object.keys(errors).sort()).toEqual([
      "annualIncome",
      "hasGirlChildUnder10",
      "hasRationCard",
      "isIncomeTaxPayer",
    ]);
  });

  it("allows the income field to be blank when income is unknown", () => {
    const errors = validateStep(
      1,
      completeAnswers({ incomeUnknown: true, annualIncome: "" }),
    );
    expect(errors.annualIncome).toBeUndefined();
  });

  it("reports every missing work and study answer", () => {
    const errors = validateStep(
      2,
      completeAnswers({
        occupation: "",
        ownsCultivableLand: "",
        hasLpgConnection: "",
        hasBankAccount: "",
        studyingAfter10: "",
      }),
    );
    expect(Object.keys(errors).sort()).toEqual([
      "hasBankAccount",
      "hasLpgConnection",
      "occupation",
      "ownsCultivableLand",
      "studyingAfter10",
    ]);
  });

  it("requires a course level only when studying after Class 10", () => {
    expect(
      validateStep(
        2,
        completeAnswers({ studyingAfter10: "yes", studyLevel: "" }),
      ).studyLevel,
    ).toBeTruthy();
    expect(
      validateStep(
        2,
        completeAnswers({ studyingAfter10: "yes", studyLevel: "diploma" }),
      ).studyLevel,
    ).toBeUndefined();
    expect(
      validateStep(
        2,
        completeAnswers({ studyingAfter10: "unsure", studyLevel: "" }),
      ).studyLevel,
    ).toBeUndefined();
    expect(
      validateStep(
        2,
        completeAnswers({ studyingAfter10: "no", studyLevel: "" }),
      ).studyLevel,
    ).toBeUndefined();
  });

  it("merges all three steps for validateAll", () => {
    const errors = validateAll(INITIAL_ANSWERS);
    expect(Object.keys(errors).length).toBe(13);
  });
});

describe("hasErrors", () => {
  it("distinguishes empty and populated error maps", () => {
    expect(hasErrors({})).toBe(false);
    expect(hasErrors({ age: "Required" })).toBe(true);
  });
});

describe("toScreenInput", () => {
  it("normalises a complete form", () => {
    const input = toScreenInput(
      completeAnswers({
        age: " 034 ",
        annualIncome: "1,80,000",
        studyingAfter10: "yes",
        studyLevel: "undergraduate",
      }),
    );

    expect(input).toEqual({
      age: 34,
      gender: "female",
      area: "rural",
      annualIncome: 180000,
      category: "sc",
      occupation: "farmer",
      hasRationCard: true,
      isIncomeTaxPayer: false,
      ownsCultivableLand: true,
      hasLpgConnection: false,
      hasBankAccount: true,
      hasGirlChildUnder10: false,
      studyingAfter10: true,
      studyLevel: "undergraduate",
    });
  });

  it("maps unknown income to null without parsing the field", () => {
    const input = toScreenInput(
      completeAnswers({
        incomeUnknown: true,
        annualIncome: "not a number",
      }),
    );
    expect(input.annualIncome).toBeNull();
  });

  it("maps every tri-state answer, including not sure, to booleans or null", () => {
    const input = toScreenInput(
      completeAnswers({
        hasRationCard: "unsure",
        isIncomeTaxPayer: "yes",
        ownsCultivableLand: "no",
        hasLpgConnection: "unsure",
        hasBankAccount: "no",
        hasGirlChildUnder10: "yes",
        studyingAfter10: "unsure",
      }),
    );

    expect(input.hasRationCard).toBeNull();
    expect(input.isIncomeTaxPayer).toBe(true);
    expect(input.ownsCultivableLand).toBe(false);
    expect(input.hasLpgConnection).toBeNull();
    expect(input.hasBankAccount).toBe(false);
    expect(input.hasGirlChildUnder10).toBe(true);
    expect(input.studyingAfter10).toBeNull();
    expect(input.studyLevel).toBeNull();
  });

  it("drops the course level when the household is not studying", () => {
    expect(
      toScreenInput(
        completeAnswers({ studyingAfter10: "no", studyLevel: "diploma" }),
      ).studyLevel,
    ).toBeNull();
    expect(
      toScreenInput(
        completeAnswers({ studyingAfter10: "unsure", studyLevel: "diploma" }),
      ).studyLevel,
    ).toBeNull();
  });

  it("throws rather than silently screening incomplete answers", () => {
    expect(() => toScreenInput(INITIAL_ANSWERS)).toThrow(
      "Cannot convert incomplete answers",
    );
    expect(() =>
      toScreenInput(completeAnswers({ age: "", annualIncome: "" })),
    ).toThrow();
  });
});
