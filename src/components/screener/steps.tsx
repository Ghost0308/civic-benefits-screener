import type { FormAnswers, FormErrors } from "@/lib/answers";
import {
  AREA_OPTIONS,
  CATEGORY_OPTIONS,
  GENDER_OPTIONS,
  OCCUPATION_OPTIONS,
  STUDY_LEVEL_OPTIONS,
  TRI_OPTIONS,
} from "@/lib/options";
import {
  CheckboxField,
  ChoiceGroup,
  NumberField,
  SelectField,
} from "./fields";

export type AnswerChange = <K extends keyof FormAnswers>(
  key: K,
  value: FormAnswers[K],
) => void;

type StepProps = {
  answers: FormAnswers;
  errors: FormErrors;
  onChange: AnswerChange;
};

export function StepAbout({ answers, errors, onChange }: StepProps) {
  return (
    <div className="space-y-7">
      <div className="grid gap-6 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)]">
        <NumberField
          name="age"
          label="Your age"
          hint="Used only to check age-based schemes."
          error={errors.age}
          value={answers.age}
          onChange={(value) => onChange("age", value)}
          placeholder="e.g. 34"
          maxLength={3}
          autoComplete="off"
        />
        <SelectField
          name="category"
          label="Social category"
          hint="Some scholarships are reserved for SC, ST or OBC students."
          why="We use this only for category-specific scholarships. We do not ask for a caste certificate."
          error={errors.category}
          value={answers.category}
          onChange={(value) =>
            onChange("category", value as FormAnswers["category"])
          }
          options={CATEGORY_OPTIONS}
        />
      </div>

      <ChoiceGroup
        name="gender"
        legend="Gender"
        hint="Ujjwala connections are issued in the name of an adult woman."
        error={errors.gender}
        value={answers.gender}
        onChange={(value) => onChange("gender", value)}
        options={GENDER_OPTIONS}
        columns={2}
      />

      <ChoiceGroup
        name="area"
        legend="Where does your household live?"
        hint="Rural and urban households qualify for different schemes."
        error={errors.area}
        value={answers.area}
        onChange={(value) => onChange("area", value)}
        options={AREA_OPTIONS}
        columns={2}
      />
    </div>
  );
}

export function StepHousehold({ answers, errors, onChange }: StepProps) {
  return (
    <div className="space-y-7">
      <div>
        <NumberField
          name="annualIncome"
          label="Annual household income"
          prefix="₹"
          hint="Total income before tax, from everyone in the household."
          why={
            "Income is used for the post-matric scholarship limit. If you are not sure, choose \"I don't know\" and we will mark income-based results for verification."
          }
          error={errors.annualIncome}
          value={answers.annualIncome}
          onChange={(value) => onChange("annualIncome", value)}
          placeholder="e.g. 1,80,000"
          maxLength={15}
          disabled={answers.incomeUnknown}
        />
        <div className="mt-3">
          <CheckboxField
            name="incomeUnknown"
            label="I don't know the exact amount"
            hint="We will treat income as unknown and mark scholarship results for verification."
            checked={answers.incomeUnknown}
            onChange={(checked) => onChange("incomeUnknown", checked)}
          />
        </div>
      </div>

      <ChoiceGroup
        name="hasRationCard"
        legend="Does the household have a BPL, priority, or Antyodaya ration card?"
        hint="A ration card is a common route for food, fuel, and health schemes."
        why="We use this as a signal for low-income schemes. We never ask for the card number."
        error={errors.hasRationCard}
        value={answers.hasRationCard}
        onChange={(value) => onChange("hasRationCard", value)}
        options={TRI_OPTIONS}
        columns={3}
      />

      <ChoiceGroup
        name="isIncomeTaxPayer"
        legend="Does anyone in the household pay income tax?"
        hint="Income-tax payers are excluded from some schemes."
        why="PM-KISAN and Atal Pension Yojana exclude income-tax payers. We do not ask for income-tax records."
        error={errors.isIncomeTaxPayer}
        value={answers.isIncomeTaxPayer}
        onChange={(value) => onChange("isIncomeTaxPayer", value)}
        options={TRI_OPTIONS}
        columns={3}
      />

      <ChoiceGroup
        name="hasGirlChildUnder10"
        legend="Is there a girl child under 10 in the household?"
        hint="Include a daughter, granddaughter, or a child you are guardian for."
        why="Sukanya Samriddhi Yojana is a savings scheme for a girl child under 10."
        error={errors.hasGirlChildUnder10}
        value={answers.hasGirlChildUnder10}
        onChange={(value) => onChange("hasGirlChildUnder10", value)}
        options={TRI_OPTIONS}
        columns={3}
      />
    </div>
  );
}

export function StepWork({ answers, errors, onChange }: StepProps) {
  return (
    <div className="space-y-7">
      <SelectField
        name="occupation"
        label="Main occupation in the household"
        hint="Choose the occupation that best describes the main earner."
        why="Some schemes exclude government employees or are designed for unorganised workers."
        error={errors.occupation}
        value={answers.occupation}
        onChange={(value) =>
          onChange("occupation", value as FormAnswers["occupation"])
        }
        options={OCCUPATION_OPTIONS}
      />

      <ChoiceGroup
        name="ownsCultivableLand"
        legend="Does the household own cultivable agricultural land?"
        hint="Land used for farming, not just a house plot."
        why="PM-KISAN is for landholding farmer families. Institutional landholders are excluded."
        error={errors.ownsCultivableLand}
        value={answers.ownsCultivableLand}
        onChange={(value) => onChange("ownsCultivableLand", value)}
        options={TRI_OPTIONS}
        columns={3}
      />

      <ChoiceGroup
        name="hasLpgConnection"
        legend="Does the household already have an LPG connection?"
        hint="A cooking-gas connection in the household's name."
        why="Ujjwala is only for households that do not already have an LPG connection."
        error={errors.hasLpgConnection}
        value={answers.hasLpgConnection}
        onChange={(value) => onChange("hasLpgConnection", value)}
        options={TRI_OPTIONS}
        columns={3}
      />

      <ChoiceGroup
        name="hasBankAccount"
        legend="Is there a savings bank or post office account?"
        hint="Most benefits are paid directly into an account."
        why="Atal Pension Yojana contributions and benefits need a bank or post office account."
        error={errors.hasBankAccount}
        value={answers.hasBankAccount}
        onChange={(value) => onChange("hasBankAccount", value)}
        options={TRI_OPTIONS}
        columns={3}
      />

      <ChoiceGroup
        name="studyingAfter10"
        legend="Is anyone in the household studying after Class 10?"
        hint="Class 11, diploma, degree, or a higher course."
        why="Post-matric scholarships support students who continue after Class 10."
        error={errors.studyingAfter10}
        value={answers.studyingAfter10}
        onChange={(value) => onChange("studyingAfter10", value)}
        options={TRI_OPTIONS}
        columns={3}
      />

      {answers.studyingAfter10 === "yes" ? (
        <div className="animate-step border-l-2 border-line pl-5">
          <SelectField
            name="studyLevel"
            label="What course are they studying?"
            hint="This helps confirm the post-matric requirement."
            error={errors.studyLevel}
            value={answers.studyLevel}
            onChange={(value) =>
              onChange("studyLevel", value as FormAnswers["studyLevel"])
            }
            options={STUDY_LEVEL_OPTIONS}
          />
        </div>
      ) : null}
    </div>
  );
}
