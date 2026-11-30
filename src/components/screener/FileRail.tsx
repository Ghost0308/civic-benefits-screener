import type { FormAnswers, StepIndex } from "@/lib/answers";
import { formatInr } from "@/lib/format";
import {
  AREA_OPTIONS,
  CATEGORY_OPTIONS,
  GENDER_OPTIONS,
  OCCUPATION_OPTIONS,
  optionLabel,
} from "@/lib/options";
import { ArrowRightIcon, FileIcon, LockIcon } from "@/components/icons";

type FileRailProps = {
  step: StepIndex;
  answers: FormAnswers;
  onBack: () => void;
};

function incomeValue(answers: FormAnswers): string | null {
  if (answers.incomeUnknown) return "Not sure";
  const digits = answers.annualIncome.replace(/[,\s]/g, "");
  if (!digits) return null;
  const value = Number(digits);
  if (!Number.isFinite(value) || value > 1_000_000_000) {
    return answers.annualIncome;
  }
  return formatInr(value);
}

export function FileRail({ step, answers, onBack }: FileRailProps) {
  const entries = [
    { label: "Age", value: answers.age.trim() || null },
    {
      label: "Gender",
      value: optionLabel(GENDER_OPTIONS, answers.gender),
    },
    {
      label: "Category",
      value: optionLabel(CATEGORY_OPTIONS, answers.category),
    },
    {
      label: "Location",
      value: optionLabel(AREA_OPTIONS, answers.area),
    },
    { label: "Income", value: incomeValue(answers) },
    {
      label: "Main work",
      value: optionLabel(OCCUPATION_OPTIONS, answers.occupation),
    },
  ].filter((entry): entry is { label: string; value: string } =>
    Boolean(entry.value),
  );

  const isLast = step === 2;

  return (
    <aside
      data-testid="file-rail"
      aria-label="Case file summary"
      className="sheet h-fit lg:sticky lg:top-24"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line bg-folder/45 px-4 py-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
          <FileIcon className="size-3.5" />
          Case file
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
          Private
        </span>
      </div>

      <div className="p-4">
        <div className="hidden lg:block">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-lg font-semibold leading-tight">
              On file
            </h2>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-forest">
              Live
            </span>
          </div>

          {entries.length > 0 ? (
            <dl
              aria-label="Answers on file"
              className="mt-3 divide-y divide-line/80 border-y border-line/80"
            >
              {entries.map((entry) => (
                <div
                  key={entry.label}
                  className="flex items-baseline justify-between gap-3 py-2"
                >
                  <dt className="text-[11.5px] text-ink-soft">{entry.label}</dt>
                  <dd className="max-w-[10rem] text-right text-[12px] font-medium leading-5 text-ink">
                    {entry.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 border-y border-line/80 py-4 text-[12px] leading-5 text-ink-soft">
              Your answers will appear here as you go. Nothing is saved.
            </p>
          )}

          <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-soft">
            Section {step + 1} of 3
          </p>
        </div>

        <div className="mt-0 border-t border-line pt-4 lg:mt-5">
          <button
            type="submit"
            className="btn btn-primary w-full px-4 py-2.5 text-[13px]"
          >
            {isLast ? "See my assessment" : "Continue"}
            <ArrowRightIcon className="size-4" />
          </button>
          <button
            type="button"
            onClick={onBack}
            disabled={step === 0}
            className="btn btn-quiet mt-2 w-full px-3 py-2 text-[12.5px]"
          >
            Back
          </button>
        </div>

        <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-4 text-ink-soft">
          <LockIcon className="mt-0.5 size-3 shrink-0 text-forest" />
          <span>
            Answers stay in this tab. Nothing is sent or stored after you close
            it.
          </span>
        </p>
      </div>
    </aside>
  );
}
