import { describe, expect, it } from "vitest";
import {
  SCHEMES,
  evaluateScheme,
  getScheme,
  screenAll,
} from "./schemes";
import type {
  EligibilityStatus,
  Scheme,
  ScreenInput,
} from "./types";

const baseInput: ScreenInput = {
  age: 30,
  gender: "female",
  area: "rural",
  annualIncome: 180_000,
  category: "sc",
  occupation: "farmer",
  hasRationCard: true,
  isIncomeTaxPayer: false,
  ownsCultivableLand: true,
  hasLpgConnection: false,
  hasBankAccount: true,
  hasGirlChildUnder10: false,
  studyingAfter10: false,
  studyLevel: null,
};

function input(overrides: Partial<ScreenInput> = {}): ScreenInput {
  return { ...baseInput, ...overrides };
}

function evaluate(
  id: string,
  overrides: Partial<ScreenInput> = {},
) {
  const scheme = getScheme(id);
  if (!scheme) throw new Error(`Missing scheme ${id}`);
  return evaluateScheme(scheme, input(overrides));
}

function expectStatus(
  id: string,
  overrides: Partial<ScreenInput>,
  status: EligibilityStatus,
  reasonContains?: string,
) {
  const result = evaluate(id, overrides);
  expect(result.status).toBe(status);
  expect(result.reasons.length).toBeGreaterThan(0);
  expect(new Set(result.reasons).size).toBe(result.reasons.length);
  if (reasonContains) {
    expect(result.reasons.join(" ")).toContain(reasonContains);
  }
  return result;
}

describe("scheme catalogue", () => {
  it("contains the seven unique schemes in a stable order", () => {
    expect(SCHEMES).toHaveLength(7);
    expect(new Set(SCHEMES.map((scheme) => scheme.id)).size).toBe(7);
    expect(SCHEMES.map((scheme) => scheme.name)).toEqual([
      "PM-KISAN",
      "Ayushman Bharat PM-JAY",
      "PM Ujjwala 2.0",
      "Atal Pension Yojana",
      "Sukanya Samriddhi Yojana",
      "MGNREGA",
      "Post-Matric Scholarship (SC/ST/OBC)",
    ]);
  });

  it("gives every scheme complete public information", () => {
    for (const scheme of SCHEMES) {
      expect(scheme.officialUrl).toMatch(/^https:\/\//);
      expect(scheme.documents.length).toBeGreaterThan(0);
      expect(scheme.benefit.length).toBeGreaterThan(0);
      expect(scheme.summary.length).toBeGreaterThan(0);
      expect(scheme.category.length).toBeGreaterThan(0);
      expect(scheme.lastReviewed).toBe("November 2026");
      for (const document of scheme.documents) {
        expect(document.length).toBeGreaterThan(0);
      }
    }
  });

  it("looks schemes up by id and returns undefined for unknown ids", () => {
    expect(getScheme("pm-kisan")?.name).toBe("PM-KISAN");
    expect(getScheme("missing-scheme")).toBeUndefined();
  });
});

describe("PM-KISAN", () => {
  it.each([
    ["a farmer household with land and no tax payer", {}, "likely"],
    ["no cultivable land", { ownsCultivableLand: false }, "unlikely"],
    ["unknown land ownership", { ownsCultivableLand: null }, "check"],
    ["an income-tax payer", { isIncomeTaxPayer: true }, "unlikely"],
    ["unknown tax status", { isIncomeTaxPayer: null }, "check"],
    ["a government employee", { occupation: "government" }, "unlikely"],
    ["a retired household", { occupation: "retired" }, "check"],
    ["a self-employed professional", { occupation: "self-employed" }, "check"],
    ["a private employee", { occupation: "private" }, "likely"],
    ["a daily-wage worker", { occupation: "daily-wage" }, "likely"],
  ] as const)("returns %s", (_label, overrides, expected) => {
    expectStatus("pm-kisan", overrides, expected);
  });

  it("explains a hard failure", () => {
    const result = expectStatus(
      "pm-kisan",
      { ownsCultivableLand: false },
      "unlikely",
      "landholding",
    );
    expect(result.nextStep).toContain("official page");
  });

  it("treats a pensioner as a verification case", () => {
    expectStatus(
      "pm-kisan",
      { occupation: "retired" },
      "check",
      "₹10,000",
    );
  });
});

describe("Ayushman Bharat PM-JAY", () => {
  it("always asks for official list verification", () => {
    for (const overrides of [
      {},
      { annualIncome: null, hasRationCard: false },
      { annualIncome: 5_000_000, hasRationCard: null },
    ]) {
      const result = expectStatus("pm-jay", overrides, "check");
      expect(result.reasons).toContain(
        getScheme("pm-jay")?.manualVerification,
      );
      expect(result.nextStep).toContain("Common Service Centre");
    }
  });
});

describe("PM Ujjwala 2.0", () => {
  it.each([
    ["an adult woman without LPG and with a ration card", {}, "likely"],
    ["a male applicant", { gender: "male" }, "unlikely"],
    ["an applicant with another gender", { gender: "other" }, "check"],
    ["an applicant who did not disclose gender", { gender: "undisclosed" }, "check"],
    ["an applicant aged 17", { age: 17 }, "unlikely"],
    ["an applicant aged exactly 18", { age: 18 }, "likely"],
    ["a household with an existing connection", { hasLpgConnection: true }, "unlikely"],
    ["unknown LPG status", { hasLpgConnection: null }, "check"],
    ["a household without a ration card", { hasRationCard: false }, "check"],
    ["unknown ration-card status", { hasRationCard: null }, "check"],
  ] as const)("returns %s", (_label, overrides, expected) => {
    expectStatus("ujjwala", overrides, expected);
  });

  it("mentions the adult-woman rule when the applicant is male", () => {
    expectStatus(
      "ujjwala",
      { gender: "male" },
      "unlikely",
      "adult woman",
    );
  });

  it("flags a ration-card gap as a soft verification point", () => {
    expectStatus(
      "ujjwala",
      { hasRationCard: false },
      "check",
      "migrant households",
    );
  });
});

describe("Atal Pension Yojana", () => {
  it.each([
    ["an eligible 30-year-old farmer", {}, "likely"],
    ["an applicant aged exactly 18", { age: 18 }, "likely"],
    ["an applicant aged exactly 40", { age: 40 }, "likely"],
    ["an applicant aged 17", { age: 17 }, "unlikely"],
    ["an applicant aged 41", { age: 41 }, "unlikely"],
    ["a household without a bank account", { hasBankAccount: false }, "unlikely"],
    ["unknown bank-account status", { hasBankAccount: null }, "check"],
    ["an income-tax payer", { isIncomeTaxPayer: true }, "unlikely"],
    ["unknown tax status", { isIncomeTaxPayer: null }, "check"],
    ["a government employee", { occupation: "government" }, "check"],
    ["a private employee", { occupation: "private" }, "check"],
    ["a retired applicant", { occupation: "retired" }, "check"],
    ["a homemaker", { occupation: "homemaker" }, "likely"],
  ] as const)("returns %s", (_label, overrides, expected) => {
    expectStatus("apy", overrides, expected);
  });

  it("explains the 18-to-40 window", () => {
    expectStatus("apy", { age: 41 }, "unlikely", "18 to 40");
  });

  it("flags statutory pension cover as a soft verification point", () => {
    expectStatus(
      "apy",
      { occupation: "private" },
      "check",
      "EPF/NPS/ESIC",
    );
  });
});

describe("Sukanya Samriddhi Yojana", () => {
  it.each([
    ["a girl child under 10", { hasGirlChildUnder10: true }, "likely"],
    ["no girl child under 10", { hasGirlChildUnder10: false }, "unlikely"],
    ["unknown girl-child status", { hasGirlChildUnder10: null }, "check"],
  ] as const)("returns %s", (_label, overrides, expected) => {
    expectStatus("sukanya-samriddhi", overrides, expected);
  });

  it("explains the age condition", () => {
    expectStatus(
      "sukanya-samriddhi",
      { hasGirlChildUnder10: false },
      "unlikely",
      "under 10",
    );
  });
});

describe("MGNREGA", () => {
  it.each([
    ["a rural adult household", {}, "likely"],
    ["a rural applicant aged exactly 18", { age: 18 }, "likely"],
    ["an urban household", { area: "urban" }, "unlikely"],
    ["a rural applicant aged 17", { age: 17 }, "unlikely"],
    ["a rural applicant aged 120", { age: 120 }, "likely"],
  ] as const)("returns %s", (_label, overrides, expected) => {
    expectStatus("mgnrega", overrides, expected);
  });

  it("explains the rural requirement", () => {
    expectStatus("mgnrega", { area: "urban" }, "unlikely", "rural");
  });
});

describe("Post-Matric Scholarship", () => {
  it.each([
    ["an SC student within the income ceiling", { studyingAfter10: true, studyLevel: "undergraduate" }, "likely"],
    ["an ST student", { category: "st", studyingAfter10: true, studyLevel: "diploma" }, "likely"],
    ["an OBC student", { category: "obc", studyingAfter10: true, studyLevel: "class-11-12" }, "likely"],
    ["income at the exact ceiling", { annualIncome: 250_000, studyingAfter10: true, studyLevel: "undergraduate" }, "likely"],
    ["income just above the ceiling", { annualIncome: 250_001, studyingAfter10: true, studyLevel: "undergraduate" }, "unlikely"],
    ["unknown income", { annualIncome: null, studyingAfter10: true, studyLevel: "undergraduate" }, "check"],
    ["a general-category student", { category: "general", studyingAfter10: true, studyLevel: "undergraduate" }, "unlikely"],
    ["an EWS student", { category: "ews", studyingAfter10: true, studyLevel: "undergraduate" }, "unlikely"],
    ["an undisclosed category", { category: "undisclosed", studyingAfter10: true, studyLevel: "undergraduate" }, "check"],
    ["a household not studying", { studyingAfter10: false }, "unlikely"],
    ["unknown study status", { studyingAfter10: null, studyLevel: null }, "check"],
    ["study status without a course level", { studyingAfter10: true, studyLevel: null }, "check"],
  ] as const)("returns %s", (_label, overrides, expected) => {
    expectStatus("post-matric-scholarship", overrides, expected);
  });

  it("explains the ₹2.5 lakh ceiling", () => {
    expectStatus(
      "post-matric-scholarship",
      { annualIncome: 300_000, studyingAfter10: true, studyLevel: "diploma" },
      "unlikely",
      "₹2.5 lakh",
    );
  });

  it("does not require a course level when the household is not studying", () => {
    const result = evaluate("post-matric-scholarship", {
      studyingAfter10: false,
      studyLevel: null,
    });
    expect(result.status).toBe("unlikely");
    expect(result.reasons.join(" ")).not.toContain("Course level is not applicable");
  });
});

describe("evaluation engine", () => {
  const customScheme: Scheme = {
    id: "test-scheme",
    name: "Test scheme",
    category: "Test",
    benefit: "A test benefit",
    summary: "A scheme used to exercise engine branches.",
    officialUrl: "https://example.com/",
    documents: ["Test document"],
    lastReviewed: "November 2026",
    checks: [],
  };

  function schemeWithChecks(
    checks: Scheme["checks"],
    manualVerification?: string,
  ): Scheme {
    return { ...customScheme, checks, manualVerification };
  }

  it("marks a scheme with no checks and no verification as likely", () => {
    const result = evaluateScheme(customScheme, input());
    expect(result.status).toBe("likely");
    expect(result.reasons).toEqual([
      "We did not find a disqualifying condition, but official verification is still required.",
    ]);
  });

  it("marks a scheme as unlikely when a hard check fails", () => {
    const scheme = schemeWithChecks([
      { id: "fail", run: () => ({ outcome: "fail", message: "Failed hard." }) },
    ]);
    const result = evaluateScheme(scheme, input());
    expect(result.status).toBe("unlikely");
    expect(result.reasons).toEqual(["Failed hard."]);
  });

  it("marks a scheme for review when a hard check is unknown", () => {
    const scheme = schemeWithChecks([
      { id: "unknown", run: () => ({ outcome: "unknown", message: "Unknown hard." }) },
    ]);
    expect(evaluateScheme(scheme, input()).status).toBe("check");
  });

  it("lets a soft failure request review instead of ruling a scheme out", () => {
    const scheme = schemeWithChecks([
      {
        id: "soft",
        severity: "soft",
        run: () => ({ outcome: "fail", message: "Soft failure." }),
      },
    ]);
    const result = evaluateScheme(scheme, input());
    expect(result.status).toBe("check");
    expect(result.reasons).toContain("Soft failure.");
  });

  it("includes soft checks that pass in the reasons for an otherwise likely scheme", () => {
    const scheme = schemeWithChecks([
      {
        id: "soft-pass",
        severity: "soft",
        run: () => ({ outcome: "pass", message: "Soft pass." }),
      },
      {
        id: "hard-pass",
        run: () => ({ outcome: "pass", message: "Hard pass." }),
      },
    ]);
    const result = evaluateScheme(scheme, input());
    expect(result.status).toBe("likely");
    expect(result.reasons).toEqual(["Soft pass.", "Hard pass."]);
  });

  it("adds the manual-verification message for a non-failing scheme", () => {
    const scheme = schemeWithChecks([], "Verify this at the office.");
    const result = evaluateScheme(scheme, input());
    expect(result.status).toBe("check");
    expect(result.reasons).toContain("Verify this at the office.");
  });

  it("does not add manual-verification text when a hard failure exists", () => {
    const scheme = schemeWithChecks(
      [{ id: "fail", run: () => ({ outcome: "fail", message: "Hard fail." }) }],
      "Verify this at the office.",
    );
    const result = evaluateScheme(scheme, input());
    expect(result.status).toBe("unlikely");
    expect(result.reasons).toEqual(["Hard fail."]);
  });

  it("de-duplicates identical reason messages", () => {
    const scheme = schemeWithChecks([
      { id: "one", run: () => ({ outcome: "unknown", message: "Same message." }) },
      { id: "two", run: () => ({ outcome: "unknown", message: "Same message." }) },
    ]);
    expect(evaluateScheme(scheme, input()).reasons).toEqual(["Same message."]);
  });

  it("keeps soft failures in the reasons for an unlikely result", () => {
    const scheme = schemeWithChecks([
      { id: "hard", run: () => ({ outcome: "fail", message: "Hard fail." }) },
      {
        id: "soft",
        severity: "soft",
        run: () => ({ outcome: "fail", message: "Soft fail." }),
      },
    ]);
    const result = evaluateScheme(scheme, input());
    expect(result.status).toBe("unlikely");
    expect(result.reasons).toEqual(["Hard fail.", "Soft fail."]);
  });
});

describe("screenAll", () => {
  it("returns all seven schemes with consistent counts and ordering", () => {
    const summary = screenAll(input());
    expect(summary.results).toHaveLength(7);
    expect(summary.counts.likely + summary.counts.check + summary.counts.unlikely).toBe(7);

    const rank: Record<EligibilityStatus, number> = {
      likely: 0,
      check: 1,
      unlikely: 2,
    };
    for (let index = 1; index < summary.results.length; index += 1) {
      const previous = summary.results[index - 1];
      const current = summary.results[index];
      expect(rank[previous.status]).toBeLessThanOrEqual(rank[current.status]);
      if (previous.status === current.status) {
        expect(
          previous.scheme.name.localeCompare(current.scheme.name),
        ).toBeLessThanOrEqual(0);
      }
    }

    for (const result of summary.results) {
      expect(result.reasons.length).toBeGreaterThan(0);
      expect(SCHEMES).toContain(result.scheme);
    }
  });

  it("produces the expected mixed assessment for the baseline household", () => {
    const summary = screenAll(input());
    expect(summary.counts).toEqual({ likely: 4, check: 1, unlikely: 2 });
    expect(summary.results.filter((result) => result.status === "likely").map((result) => result.scheme.id).sort()).toEqual([
      "apy",
      "mgnrega",
      "pm-kisan",
      "ujjwala",
    ]);
    expect(summary.results.find((result) => result.scheme.id === "pm-jay")?.status).toBe("check");
  });

  it("always marks PM-JAY as a verification case across varied inputs", () => {
    const varied: ScreenInput[] = [
      input(),
      input({ age: 80, area: "urban", gender: "male", annualIncome: null }),
      input({ category: "general", occupation: "government", hasRationCard: false }),
      input({ annualIncome: 10_000_000, hasLpgConnection: true, hasBankAccount: false }),
    ];
    for (const sample of varied) {
      const summary = screenAll(sample);
      expect(summary.results.find((result) => result.scheme.id === "pm-jay")?.status).toBe("check");
    }
  });

  it("never throws and always returns a coherent report for fuzzed inputs", () => {
    let seed = 42;
    const random = () => {
      seed = (seed * 16_807) % 2_147_483_647;
      return seed / 2_147_483_647;
    };
    const pick = <T,>(values: readonly T[]): T =>
      values[Math.floor(random() * values.length)];

    const genders = ["female", "male", "other", "undisclosed"] as const;
    const areas = ["rural", "urban"] as const;
    const categories = ["sc", "st", "obc", "general", "ews", "undisclosed"] as const;
    const occupations = [
      "farmer",
      "government",
      "private",
      "self-employed",
      "daily-wage",
      "student",
      "homemaker",
      "retired",
      "unemployed",
      "other",
    ] as const;
    const triStates = [true, false, null] as const;
    const incomes = [null, 0, 1, 250_000, 250_001, 2_500_000] as const;

    for (let index = 0; index < 250; index += 1) {
      const sample: ScreenInput = {
        age: 1 + Math.floor(random() * 120),
        gender: pick(genders),
        area: pick(areas),
        annualIncome: pick(incomes),
        category: pick(categories),
        occupation: pick(occupations),
        hasRationCard: pick(triStates),
        isIncomeTaxPayer: pick(triStates),
        ownsCultivableLand: pick(triStates),
        hasLpgConnection: pick(triStates),
        hasBankAccount: pick(triStates),
        hasGirlChildUnder10: pick(triStates),
        studyingAfter10: pick(triStates),
        studyLevel: pick([null, "class-11-12", "diploma", "undergraduate"] as const),
      };

      const summary = screenAll(sample);
      expect(summary.results).toHaveLength(7);
      expect(summary.counts.likely + summary.counts.check + summary.counts.unlikely).toBe(7);
      for (const result of summary.results) {
        expect(["likely", "check", "unlikely"]).toContain(result.status);
        expect(result.reasons.length).toBeGreaterThan(0);
      }
    }
  });
});
