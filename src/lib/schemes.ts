import type {
  CheckResult,
  EligibilityStatus,
  Scheme,
  SchemeEvaluation,
  ScreenInput,
  ScreenSummary,
} from "./types";

const LAST_REVIEWED = "November 2026";

function pass(message: string): CheckResult {
  return { outcome: "pass", message };
}

function fail(message: string): CheckResult {
  return { outcome: "fail", message };
}

function unsure(message: string): CheckResult {
  return { outcome: "unknown", message };
}

function yesNo(
  value: boolean | null,
  messages: { yes: string; no: string; unsure: string },
  preferred: "yes" | "no" = "yes",
): CheckResult {
  if (value === null) return unsure(messages.unsure);
  const message = value ? messages.yes : messages.no;
  const matchesPreference = value === (preferred === "yes");
  return matchesPreference ? pass(message) : fail(message);
}

const PM_KISAN: Scheme = {
  id: "pm-kisan",
  name: "PM-KISAN",
  category: "Farmer income support",
  benefit: "₹6,000 per year in three instalments",
  summary:
    "Direct income support for landholding farmer families, paid into the bank account of an eligible family member.",
  officialUrl: "https://pmkisan.gov.in/",
  documents: [
    "Aadhaar card",
    "Land ownership records",
    "Bank account details",
  ],
  notes: [
    "Institutional landholders, income-tax payers and most government employees are excluded.",
    "The land record must match the applicant's details.",
  ],
  lastReviewed: LAST_REVIEWED,
  checks: [
    {
      id: "land",
      run: (input) =>
        yesNo(input.ownsCultivableLand, {
          yes: "Your household owns cultivable land.",
          no: "PM-KISAN is only for landholding farmer families.",
          unsure:
            "We need to know whether your household owns cultivable land.",
        }),
    },
    {
      id: "tax-payer",
      run: (input) =>
        yesNo(
          input.isIncomeTaxPayer,
          {
            yes: "Households with income-tax payers are excluded from PM-KISAN.",
            no: "No one in the household pays income tax.",
            unsure: "Income-tax payer status is needed to check PM-KISAN.",
          },
          "no",
        ),
    },
    {
      id: "occupation",
      run: (input) => {
        if (input.occupation === "government") {
          return fail(
            "Government employees, other than Group D/MTS staff, are excluded from PM-KISAN.",
          );
        }
        if (input.occupation === "retired") {
          return unsure(
            "Pensioners receiving ₹10,000 or more per month are excluded; this needs verification.",
          );
        }
        if (input.occupation === "self-employed") {
          return unsure(
            "Professionals such as doctors, engineers, lawyers and chartered accountants are excluded; verify your category.",
          );
        }
        return pass(
          "Your occupation does not fall under PM-KISAN's standard exclusions.",
        );
      },
    },
  ],
};

const PM_JAY: Scheme = {
  id: "pm-jay",
  name: "Ayushman Bharat PM-JAY",
  category: "Health cover",
  benefit: "Up to ₹5 lakh per family per year for hospital care",
  summary:
    "Health insurance for eligible low-income households, covering secondary and tertiary hospital treatment at empanelled hospitals.",
  officialUrl: "https://pmjay.gov.in/",
  documents: [
    "Aadhaar card",
    "Ration card or family entitlement document",
    "Mobile number",
  ],
  notes: [
    "Eligibility is based on SECC 2011 and state beneficiary lists, not a simple income cut-off.",
    "Many states have expanded coverage; check your state's rules too.",
  ],
  manualVerification:
    "PM-JAY eligibility is based on SECC 2011 and state beneficiary lists. Search your name on the official portal or visit a Common Service Centre (CSC).",
  lastReviewed: LAST_REVIEWED,
  checks: [],
};

const UJJWALA: Scheme = {
  id: "ujjwala",
  name: "PM Ujjwala 2.0",
  category: "Clean cooking fuel",
  benefit: "Free LPG connection, with first refill and stove as per scheme terms",
  summary:
    "A cooking-gas connection for adult women from low-income households that do not already have an LPG connection.",
  officialUrl: "https://www.pmuy.gov.in/",
  documents: [
    "Aadhaar card of the woman applicant",
    "BPL/ration card or self-declaration (where allowed)",
    "Bank account details",
    "Address proof",
  ],
  notes: [
    "The connection is issued in the name of an adult woman.",
    "Migrant households may be able to apply without a ration card using a self-declaration.",
  ],
  lastReviewed: LAST_REVIEWED,
  checks: [
    {
      id: "gender",
      run: (input) => {
        if (input.gender === "female") {
          return pass(
            "The connection is issued in the name of an adult woman.",
          );
        }
        if (input.gender === "male") {
          return fail(
            "Ujjwala connections are issued in the name of an adult woman.",
          );
        }
        return unsure(
          "The scheme is issued in the name of an adult woman; check whether this applies to your household.",
        );
      },
    },
    {
      id: "age",
      run: (input) =>
        input.age >= 18
          ? pass("The applicant is an adult.")
          : fail("The applicant must be an adult woman (18 or older)."),
    },
    {
      id: "existing-lpg",
      run: (input) =>
        yesNo(
          input.hasLpgConnection,
          {
            yes: "The scheme is for households without an existing LPG connection.",
            no: "Your household does not have an existing LPG connection.",
            unsure:
              "We need to know whether your household already has an LPG connection.",
          },
          "no",
        ),
    },
    {
      id: "ration-card",
      severity: "soft",
      run: (input) => {
        if (input.hasRationCard === true) {
          return pass(
            "A BPL/priority ration card is a common eligibility route.",
          );
        }
        if (input.hasRationCard === false) {
          return unsure(
            "A BPL/priority ration card is commonly required, though some migrant households can apply without one.",
          );
        }
        return unsure(
          "A BPL/priority ration card is commonly required; we could not confirm it.",
        );
      },
    },
  ],
};

const APY: Scheme = {
  id: "apy",
  name: "Atal Pension Yojana",
  category: "Pension",
  benefit: "Guaranteed pension of ₹1,000 to ₹5,000 per month after age 60",
  summary:
    "A government-backed pension scheme for workers in the unorganised sector, with contributions made through a bank or post office account.",
  officialUrl: "https://www.npscra.nsdl.co.in/scheme-details.php",
  documents: [
    "Aadhaar card",
    "Savings bank or post office account",
    "Mobile number",
  ],
  notes: [
    "You choose a pension amount between ₹1,000 and ₹5,000 per month.",
    "Income-tax payers and people covered by EPF/NPS/ESIC are not eligible.",
  ],
  lastReviewed: LAST_REVIEWED,
  checks: [
    {
      id: "age",
      run: (input) => {
        if (input.age >= 18 && input.age <= 40) {
          return pass("The applicant is between 18 and 40 years old.");
        }
        return fail(
          "APY enrolment is open only to people aged 18 to 40.",
        );
      },
    },
    {
      id: "bank-account",
      run: (input) =>
        yesNo(input.hasBankAccount, {
          yes: "There is a bank or post office account for contributions.",
          no: "APY contributions need a savings bank or post office account.",
          unsure:
            "We need to know whether the household has a bank or post office account.",
        }),
    },
    {
      id: "tax-payer",
      run: (input) =>
        yesNo(
          input.isIncomeTaxPayer,
          {
            yes: "Income-tax payers cannot join APY.",
            no: "No one in the household pays income tax.",
            unsure: "Income-tax payer status is needed to check APY.",
          },
          "no",
        ),
    },
    {
      id: "statutory-cover",
      severity: "soft",
      run: (input) => {
        if (input.occupation === "government" || input.occupation === "private") {
          return unsure(
            "Salaried employees covered by EPF/NPS/ESIC are not eligible for APY; verify whether your employer covers you.",
          );
        }
        if (input.occupation === "retired") {
          return unsure(
            "APY is designed for current workers; verify whether you can still enrol.",
          );
        }
        return pass(
          "Your occupation is not automatically covered by a statutory pension scheme.",
        );
      },
    },
  ],
};

const SUKANYA: Scheme = {
  id: "sukanya-samriddhi",
  name: "Sukanya Samriddhi Yojana",
  category: "Girl child savings",
  benefit: "Long-term tax-free savings account with a fixed interest rate",
  summary:
    "A small savings scheme for a girl child under 10, opened by a parent or guardian, with deposits made over 15 years.",
  officialUrl:
    "https://www.india.gov.in/spotlight/sukanya-samriddhi-yojana",
  documents: [
    "Girl child's birth certificate",
    "Parent or guardian ID and address proof",
    "Photograph of the child",
  ],
  notes: [
    "A family can usually open a maximum of two accounts (one per girl child).",
    "The account must be opened before the girl turns 10.",
  ],
  lastReviewed: LAST_REVIEWED,
  checks: [
    {
      id: "girl-child",
      run: (input) =>
        yesNo(input.hasGirlChildUnder10, {
          yes: "There is a girl child under 10 in the household.",
          no: "The scheme is for a girl child under 10.",
          unsure:
            "We need to know whether there is a girl child under 10 in the household.",
        }),
    },
  ],
};

const MGNREGA: Scheme = {
  id: "mgnrega",
  name: "MGNREGA",
  category: "Rural employment",
  benefit:
    "Up to 100 days of guaranteed wage employment per rural household per year",
  summary:
    "A demand-driven rural employment guarantee: adult household members can ask the gram panchayat for unskilled manual work.",
  officialUrl: "https://nrega.nic.in/",
  documents: [
    "Job card (or application for one)",
    "Aadhaar card",
    "Bank or post office account",
    "Photograph",
  ],
  notes: [
    "A job card is issued by the gram panchayat for the household.",
    "Work is provided on demand, subject to the scheme's timelines.",
  ],
  lastReviewed: LAST_REVIEWED,
  checks: [
    {
      id: "area",
      run: (input) =>
        input.area === "rural"
          ? pass("The household is in a rural area.")
          : fail("MGNREGA job cards are issued to rural households."),
    },
    {
      id: "age",
      run: (input) =>
        input.age >= 18
          ? pass("The applicant is an adult.")
          : fail("An adult household member must apply for work."),
    },
  ],
};

const SCHOLARSHIP: Scheme = {
  id: "post-matric-scholarship",
  name: "Post-Matric Scholarship (SC/ST/OBC)",
  category: "Education",
  benefit: "Tuition and maintenance support for post-matric students",
  summary:
    "Central scholarship support for SC, ST and OBC students studying after Class 10, subject to an income ceiling and other conditions.",
  officialUrl: "https://scholarships.gov.in/",
  documents: [
    "Income certificate",
    "Caste certificate",
    "Previous marksheet",
    "Institution and bank account details",
  ],
  notes: [
    "Apply through the National Scholarship Portal (NSP).",
    "The typical central income ceiling is ₹2.5 lakh per year; state schemes may differ.",
  ],
  lastReviewed: LAST_REVIEWED,
  checks: [
    {
      id: "category",
      run: (input) => {
        if (
          input.category === "sc" ||
          input.category === "st" ||
          input.category === "obc"
        ) {
          return pass(
            "This scholarship is for SC, ST and OBC students, and your category matches.",
          );
        }
        if (input.category === "undisclosed") {
          return unsure(
            "Your social category is needed to check this scholarship.",
          );
        }
        return fail(
          "This central post-matric scholarship is for SC, ST and OBC students; other scholarship routes exist for your category.",
        );
      },
    },
    {
      id: "studying",
      run: (input) => {
        if (input.studyingAfter10 === true) {
          return pass(
            "Someone in the household is studying after Class 10.",
          );
        }
        if (input.studyingAfter10 === false) {
          return fail(
            "This scholarship is for students who have completed Class 10 and are continuing their studies.",
          );
        }
        return unsure(
          "We need to know whether anyone in the household is studying after Class 10.",
        );
      },
    },
    {
      id: "study-level",
      run: (input) => {
        if (input.studyingAfter10 !== true) {
          return pass("Course level is not applicable.");
        }
        if (!input.studyLevel) {
          return unsure(
            "Select the course level to confirm the post-matric requirement.",
          );
        }
        return pass("The course is at the post-matric level.");
      },
    },
    {
      id: "income",
      run: (input) => {
        if (input.annualIncome === null) {
          return unsure(
            "Your annual household income is needed for the scholarship income limit.",
          );
        }
        if (input.annualIncome <= 250_000) {
          return pass(
            "Your household income is within the ₹2.5 lakh central ceiling used for this scholarship.",
          );
        }
        return fail(
          "The typical central income ceiling for this scholarship is ₹2.5 lakh per year.",
        );
      },
    },
  ],
};

export const SCHEMES: Scheme[] = [
  PM_KISAN,
  PM_JAY,
  UJJWALA,
  APY,
  SUKANYA,
  MGNREGA,
  SCHOLARSHIP,
];

const NEXT_STEPS: Record<EligibilityStatus, string> = {
  likely:
    "Open the official portal to apply, and keep the documents listed below ready.",
  check:
    "Confirm on the official portal or at your nearest Common Service Centre (CSC) before applying.",
  unlikely:
    "Check the official page for exceptions, or ask at your local office whether another scheme fits.",
};

export function getScheme(id: string): Scheme | undefined {
  return SCHEMES.find((scheme) => scheme.id === id);
}

export function evaluateScheme(
  scheme: Scheme,
  input: ScreenInput,
): SchemeEvaluation {
  const checked = scheme.checks.map((check) => ({
    severity: check.severity ?? ("hard" as const),
    ...check.run(input),
  }));

  const hardFailures = checked.filter(
    (check) => check.severity === "hard" && check.outcome === "fail",
  );
  const softFailures = checked.filter(
    (check) => check.severity === "soft" && check.outcome === "fail",
  );
  const unknowns = checked.filter((check) => check.outcome === "unknown");
  const hardUnknowns = checked.filter(
    (check) => check.severity === "hard" && check.outcome === "unknown",
  );

  let status: EligibilityStatus;
  if (hardFailures.length > 0) {
    status = "unlikely";
  } else if (
    hardUnknowns.length > 0 ||
    unknowns.length > 0 ||
    softFailures.length > 0 ||
    Boolean(scheme.manualVerification)
  ) {
    status = "check";
  } else {
    status = "likely";
  }

  let reasons: string[];
  if (status === "unlikely") {
    reasons = [...hardFailures, ...softFailures].map((check) => check.message);
  } else if (status === "check") {
    reasons = checked
      .filter(
        (check) => check.outcome !== "pass" || check.severity === "soft",
      )
      .map((check) => check.message);
  } else {
    reasons = checked
      .filter((check) => check.outcome === "pass")
      .map((check) => check.message);
  }

  if (scheme.manualVerification && status !== "unlikely") {
    reasons.push(scheme.manualVerification);
  }

  if (reasons.length === 0) {
    reasons.push(
      "We did not find a disqualifying condition, but official verification is still required.",
    );
  }

  return {
    scheme,
    status,
    reasons: Array.from(new Set(reasons)),
    nextStep: NEXT_STEPS[status],
  };
}

export function screenAll(input: ScreenInput): ScreenSummary {
  const order: Record<EligibilityStatus, number> = {
    likely: 0,
    check: 1,
    unlikely: 2,
  };

  const results = SCHEMES.map((scheme) => evaluateScheme(scheme, input)).sort(
    (a, b) =>
      order[a.status] - order[b.status] ||
      a.scheme.name.localeCompare(b.scheme.name),
  );

  const counts: Record<EligibilityStatus, number> = {
    likely: 0,
    check: 0,
    unlikely: 0,
  };

  for (const result of results) {
    counts[result.status] += 1;
  }

  return { results, counts };
}
