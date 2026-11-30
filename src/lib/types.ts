export const GENDERS = ["female", "male", "other", "undisclosed"] as const;
export type Gender = (typeof GENDERS)[number];

export const AREAS = ["rural", "urban"] as const;
export type Area = (typeof AREAS)[number];

export const CATEGORIES = [
  "sc",
  "st",
  "obc",
  "general",
  "ews",
  "undisclosed",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const OCCUPATIONS = [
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
export type Occupation = (typeof OCCUPATIONS)[number];

export type TriState = "yes" | "no" | "unsure";

export const STUDY_LEVELS = [
  "class-11-12",
  "diploma",
  "undergraduate",
  "postgraduate",
  "professional",
  "other",
] as const;
export type StudyLevel = (typeof STUDY_LEVELS)[number];

/** Normalised answers consumed by the rule engine. `null` means "not sure". */
export interface ScreenInput {
  age: number;
  gender: Gender;
  area: Area;
  annualIncome: number | null;
  category: Category;
  occupation: Occupation;
  hasRationCard: boolean | null;
  isIncomeTaxPayer: boolean | null;
  ownsCultivableLand: boolean | null;
  hasLpgConnection: boolean | null;
  hasBankAccount: boolean | null;
  hasGirlChildUnder10: boolean | null;
  studyingAfter10: boolean | null;
  studyLevel: StudyLevel | null;
}

export type EligibilityStatus = "likely" | "check" | "unlikely";

export type CheckOutcome = "pass" | "fail" | "unknown";

export interface CheckResult {
  outcome: CheckOutcome;
  message: string;
}

export type CheckSeverity = "hard" | "soft";

export interface SchemeCheck {
  id: string;
  /**
   * A hard check can rule a scheme out. A soft check only pushes the result
   * into "worth checking" - useful where the published rules have exceptions.
   */
  severity?: CheckSeverity;
  run: (input: ScreenInput) => CheckResult;
}

export interface Scheme {
  id: string;
  name: string;
  category: string;
  benefit: string;
  summary: string;
  officialUrl: string;
  documents: string[];
  notes?: string[];
  checks: SchemeCheck[];
  /** When set, the scheme always needs official confirmation, even if all checks pass. */
  manualVerification?: string;
  lastReviewed: string;
}

export interface SchemeEvaluation {
  scheme: Scheme;
  status: EligibilityStatus;
  reasons: string[];
  nextStep: string;
}

export interface ScreenSummary {
  results: SchemeEvaluation[];
  counts: Record<EligibilityStatus, number>;
}
