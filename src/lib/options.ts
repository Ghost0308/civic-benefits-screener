import type {
  Area,
  Category,
  Gender,
  Occupation,
  StudyLevel,
  TriState,
} from "./types";

type Option<T extends string> = {
  value: T;
  label: string;
  description?: string;
};

export const TRI_OPTIONS: readonly Option<TriState>[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unsure", label: "Not sure" },
];

export const GENDER_OPTIONS: readonly Option<Gender>[] = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "other", label: "Other" },
  { value: "undisclosed", label: "Prefer not to say" },
];

export const AREA_OPTIONS: readonly Option<Area>[] = [
  {
    value: "rural",
    label: "Rural area",
    description: "Village, gram panchayat, or rural settlement",
  },
  {
    value: "urban",
    label: "Urban area",
    description: "Town, city, or municipal area",
  },
];

export const CATEGORY_OPTIONS: readonly Option<Category>[] = [
  { value: "sc", label: "Scheduled Caste (SC)" },
  { value: "st", label: "Scheduled Tribe (ST)" },
  { value: "obc", label: "Other Backward Class (OBC)" },
  { value: "general", label: "General" },
  { value: "ews", label: "Economically Weaker Section (EWS)" },
  { value: "undisclosed", label: "Prefer not to say" },
];

export const OCCUPATION_OPTIONS: readonly Option<Occupation>[] = [
  { value: "farmer", label: "Farmer or cultivator" },
  { value: "government", label: "Government employee" },
  { value: "private", label: "Private-sector employee" },
  { value: "self-employed", label: "Self-employed or business owner" },
  { value: "daily-wage", label: "Daily-wage worker" },
  { value: "student", label: "Student" },
  { value: "homemaker", label: "Homemaker" },
  { value: "retired", label: "Retired" },
  { value: "unemployed", label: "Looking for work" },
  { value: "other", label: "Something else" },
];

export const STUDY_LEVEL_OPTIONS: readonly Option<StudyLevel>[] = [
  { value: "class-11-12", label: "Class 11 or 12" },
  { value: "diploma", label: "Diploma or ITI" },
  { value: "undergraduate", label: "Undergraduate degree" },
  { value: "postgraduate", label: "Postgraduate degree" },
  {
    value: "professional",
    label: "Professional course (engineering, medicine, law, etc.)",
  },
  { value: "other", label: "Other course" },
];

export function optionLabel<T extends string>(
  options: readonly Option<T>[],
  value: T | "" | null | undefined,
): string | null {
  if (!value) return null;
  return options.find((option) => option.value === value)?.label ?? null;
}

export function triLabel(value: TriState | "" | boolean | null): string | null {
  if (value === true || value === "yes") return "Yes";
  if (value === false || value === "no") return "No";
  if (value === "unsure") return "Not sure";
  return null;
}
