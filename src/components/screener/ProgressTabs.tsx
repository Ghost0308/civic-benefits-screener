import { CheckIcon } from "@/components/icons";
import { STEP_TITLES, type StepIndex } from "@/lib/answers";

type ProgressTabsProps = {
  current: StepIndex;
  furthest: StepIndex;
  onSelect: (step: StepIndex) => void;
};

export function ProgressTabs({
  current,
  furthest,
  onSelect,
}: ProgressTabsProps) {
  return (
    <>
      <nav aria-label="Check progress" className="hidden sm:block">
        <ol className="flex items-end gap-1">
          {STEP_TITLES.map((title, index) => {
            const step = index as StepIndex;
            const isCurrent = step === current;
            const isComplete = step < furthest;
            const isAvailable = step <= furthest;

            const tone = isCurrent
              ? "border-line bg-sheet text-ink"
              : isAvailable
                ? "border-transparent bg-folder/45 text-ink-soft hover:bg-folder/80 hover:text-ink"
                : "border-transparent text-ink-soft/45";

            return (
              <li key={title} className="flex-1">
                <button
                  type="button"
                  onClick={() => onSelect(step)}
                  disabled={!isAvailable}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex min-h-11 w-full items-center gap-2.5 rounded-t-[4px] border border-b-0 px-3.5 py-3 text-left text-[13px] font-medium transition-colors ${tone}`}
                >
                  <span
                    className={`grid size-5 shrink-0 place-items-center rounded-full border font-mono text-[10.5px] ${
                      isCurrent
                        ? "border-forest bg-forest text-white"
                        : isComplete
                          ? "border-forest/25 bg-mint text-forest"
                          : "border-line text-ink-soft"
                    }`}
                    aria-hidden="true"
                  >
                    {isComplete && !isCurrent ? (
                      <CheckIcon className="size-3" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span className="truncate">{title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="sm:hidden">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[12px] font-medium text-ink-soft">
            Section {current + 1} of {STEP_TITLES.length}
          </p>
          <p className="font-display text-sm font-semibold text-ink">
            {STEP_TITLES[current]}
          </p>
        </div>
        <div
          className="mt-2 grid grid-cols-3 gap-1"
          role="progressbar"
          aria-label="Check progress"
          aria-valuemin={1}
          aria-valuemax={STEP_TITLES.length}
          aria-valuenow={current + 1}
        >
          {STEP_TITLES.map((title, index) => (
            <span
              key={title}
              className={`h-1 rounded-full ${
                index <= current ? "bg-forest" : "bg-line"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
