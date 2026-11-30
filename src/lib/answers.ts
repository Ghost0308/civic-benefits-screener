import type {
  Area,
  Category,
  Gender,
  Occupation,
  ScreenInput,
  StudyLevel,
  TriState,
} from "./types";

export interface FormAnswers {
  age: string;
  gender: Gender | "";
  area: Area | "";
  annualIncome: string;
  incomeUnknown: boolean;
  category: Category | "";
  occupation: Occupation | "";
  hasRationCard: TriState | "";
  isIncomeTaxPayer: TriState | "";
  ownsCultivableLand: TriState | "";
  hasLpgConnection: TriState | "";
  hasBankAccount: TriState | "";
  hasGirlChildUnder10: TriState | "";
  studyingAfter10: TriState | "";
  studyLevel: StudyLevel | "";
}

export const INITIAL_ANSWERS: FormAnswers = {
  age: "",
  gender: "",
  area: "",
  annualIncome: "",
  incomeUnknown: false,
  category: "",
  occupation: "",
  hasRationCard: "",
  isIncomeTaxPayer: "",
  ownsCultivableLand: "",
  hasLpgConnection: "",
  hasBankAccount: "",
  hasGirlChildUnder10: "",
  studyingAfter10: "",
  studyLevel: "",
};

export type FormField = keyof FormAnswers;
export type FormErrors = Partial<Record<FormField, string>>;
export type StepIndex = 0 | 1 | 2;

export const STEP_TITLES = ["About you", "Household", "Work & study"] as const;

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function validateAge(value: string): string | undefined {
  const raw = value.trim();
  if (!raw) return "Enter your age.";
  if (!/^\d{1,3}$/.test(raw)) {
    return "Enter age as a whole number between 1 and 120.";
  }
  const age = Number(raw);
  if (age < 1 || age > 120) {
    return "Enter age as a whole number between 1 and 120.";
  }
  return undefined;
}

export function validateIncome(answers: FormAnswers): string | undefined {
  if (answers.incomeUnknown) return undefined;
  const raw = answers.annualIncome.replace(/[,\s]/g, "");
  if (!raw) {
    return "Enter your annual household income, or tick \"I don't know\".";
  }
  if (!/^\d{1,10}$/.test(raw)) {
    return "Enter a whole number in rupees (0 or more).";
  }
  if (Number(raw) > 1_000_000_000) {
    return "That income looks too high. Check the amount or tick \"I don't know\".";
  }
  return undefined;
}

function validateStep0(answers: FormAnswers): FormErrors {
  const errors: FormErrors = {};
  const ageError = validateAge(answers.age);
  if (ageError) errors.age = ageError;
  if (!answers.gender) errors.gender = "Select an option.";
  if (!answers.area) errors.area = "Select rural or urban.";
  if (!answers.category) {
    errors.category = "Select your category, or choose \"Prefer not to say\".";
  }
  return errors;
}

function validateStep1(answers: FormAnswers): FormErrors {
  const errors: FormErrors = {};
  const incomeError = validateIncome(answers);
  if (incomeError) errors.annualIncome = incomeError;
  if (!answers.hasRationCard) {
    errors.hasRationCard = "Select yes, no, or not sure.";
  }
  if (!answers.isIncomeTaxPayer) {
    errors.isIncomeTaxPayer = "Select yes, no, or not sure.";
  }
  if (!answers.hasGirlChildUnder10) {
    errors.hasGirlChildUnder10 = "Select yes, no, or not sure.";
  }
  return errors;
}

function validateStep2(answers: FormAnswers): FormErrors {
  const errors: FormErrors = {};
  if (!answers.occupation) errors.occupation = "Select an option.";
  if (!answers.ownsCultivableLand) {
    errors.ownsCultivableLand = "Select yes, no, or not sure.";
  }
  if (!answers.hasLpgConnection) {
    errors.hasLpgConnection = "Select yes, no, or not sure.";
  }
  if (!answers.hasBankAccount) {
    errors.hasBankAccount = "Select yes, no, or not sure.";
  }
  if (!answers.studyingAfter10) {
    errors.studyingAfter10 = "Select yes, no, or not sure.";
  }
  if (answers.studyingAfter10 === "yes" && !answers.studyLevel) {
    errors.studyLevel = "Select the course level.";
  }
  return errors;
}

export function validateStep(
  step: StepIndex,
  answers: FormAnswers,
): FormErrors {
  if (step === 0) return validateStep0(answers);
  if (step === 1) return validateStep1(answers);
  return validateStep2(answers);
}

export function validateAll(answers: FormAnswers): FormErrors {
  return {
    ...validateStep0(answers),
    ...validateStep1(answers),
    ...validateStep2(answers),
  };
}

function triToBool(value: TriState | ""): boolean | null {
  if (value === "yes") return true;
  if (value === "no") return false;
  return null;
}

export function toScreenInput(answers: FormAnswers): ScreenInput {
  const errors = validateAll(answers);
  if (hasErrors(errors)) {
    throw new Error("Cannot convert incomplete answers to screening input.");
  }

  const income = answers.incomeUnknown
    ? null
    : Number.parseInt(answers.annualIncome.replace(/[,\s]/g, ""), 10);

  return {
    age: Number.parseInt(answers.age.trim(), 10),
    gender: answers.gender as Gender,
    area: answers.area as Area,
    annualIncome: income,
    category: answers.category as Category,
    occupation: answers.occupation as Occupation,
    hasRationCard: triToBool(answers.hasRationCard),
    isIncomeTaxPayer: triToBool(answers.isIncomeTaxPayer),
    ownsCultivableLand: triToBool(answers.ownsCultivableLand),
    hasLpgConnection: triToBool(answers.hasLpgConnection),
    hasBankAccount: triToBool(answers.hasBankAccount),
    hasGirlChildUnder10: triToBool(answers.hasGirlChildUnder10),
    studyingAfter10: triToBool(answers.studyingAfter10),
    studyLevel:
      answers.studyingAfter10 === "yes" && answers.studyLevel
        ? (answers.studyLevel as StudyLevel)
        : null,
  };
}
