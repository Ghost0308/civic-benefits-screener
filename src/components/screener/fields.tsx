import type { ReactNode, RefObject } from "react";
import { AlertIcon, ChevronDownIcon } from "@/components/icons";
import type { FormErrors, FormField } from "@/lib/answers";

type FieldBase = {
  name: string;
  label: string;
  hint?: ReactNode;
  why?: string;
  error?: string;
  required?: boolean;
};

function RequiredMark({ required }: { required?: boolean }) {
  if (!required) return null;
  return (
    <>
      <span className="ml-1 text-stamp" aria-hidden="true">
        *
      </span>
      <span className="sr-only"> (required)</span>
    </>
  );
}

function WhyNote({ text }: { text: string }) {
  return (
    <details className="relative">
      <summary className="cursor-pointer text-[12px] font-medium text-forest underline decoration-line-strong decoration-1 underline-offset-2 hover:decoration-forest">
        Why we ask
      </summary>
      <p className="mt-1.5 max-w-sm text-[12px] leading-5 text-ink-soft">
        {text}
      </p>
    </details>
  );
}

function describedBy(name: string, hasHint: boolean, hasError: boolean) {
  const ids: string[] = [];
  if (hasHint) ids.push(`field-${name}-hint`);
  if (hasError) ids.push(`field-${name}-error`);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

type NumberFieldProps = FieldBase & {
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  placeholder?: string;
  maxLength?: number;
  disabled?: boolean;
  autoComplete?: string;
};

export function NumberField({
  name,
  label,
  hint,
  why,
  error,
  required = true,
  value,
  onChange,
  prefix,
  placeholder,
  maxLength,
  disabled,
  autoComplete = "off",
}: NumberFieldProps) {
  const hintId = hint ? `field-${name}-hint` : undefined;
  const errorId = error ? `field-${name}-error` : undefined;

  return (
    <div id={`field-${name}`} className="scroll-mt-28">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <label
          htmlFor={`input-${name}`}
          className="text-sm font-semibold text-ink"
        >
          {label}
          <RequiredMark required={required} />
        </label>
        {why ? <WhyNote text={why} /> : null}
      </div>
      {hint ? (
        <p
          id={hintId}
          className="mt-1 text-[13px] leading-5 text-ink-soft"
        >
          {hint}
        </p>
      ) : null}
      <div className="relative mt-2">
        {prefix ? (
          <span className="pointer-events-none absolute inset-y-0 left-0 grid w-11 place-items-center border-r border-line font-mono text-sm text-ink-soft">
            {prefix}
          </span>
        ) : null}
        <input
          id={`input-${name}`}
          name={name}
          type="text"
          inputMode="numeric"
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(name, Boolean(hint), Boolean(error))}
          className={`field-input ${prefix ? "pl-14" : ""}`}
        />
      </div>
      {error ? (
        <p
          id={errorId}
          className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-stamp"
        >
          <AlertIcon className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

type SelectOption = {
  value: string;
  label: string;
};

type SelectFieldProps = FieldBase & {
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
};

export function SelectField({
  name,
  label,
  hint,
  why,
  error,
  required = true,
  value,
  onChange,
  options,
  placeholder = "Select an option",
}: SelectFieldProps) {
  const hintId = hint ? `field-${name}-hint` : undefined;
  const errorId = error ? `field-${name}-error` : undefined;

  return (
    <div id={`field-${name}`} className="scroll-mt-28">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <label
          htmlFor={`input-${name}`}
          className="text-sm font-semibold text-ink"
        >
          {label}
          <RequiredMark required={required} />
        </label>
        {why ? <WhyNote text={why} /> : null}
      </div>
      {hint ? (
        <p id={hintId} className="mt-1 text-[13px] leading-5 text-ink-soft">
          {hint}
        </p>
      ) : null}
      <div className="relative mt-2">
        <select
          id={`input-${name}`}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(name, Boolean(hint), Boolean(error))}
          className="field-select"
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
      </div>
      {error ? (
        <p
          id={errorId}
          className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-stamp"
        >
          <AlertIcon className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export type ChoiceOption<T extends string> = {
  value: T;
  label: string;
  description?: string;
};

type ChoiceGroupProps<T extends string> = {
  name: string;
  legend: string;
  hint?: ReactNode;
  why?: string;
  error?: string;
  required?: boolean;
  value: T | "";
  options: readonly ChoiceOption<T>[];
  onChange: (value: T) => void;
  columns?: 1 | 2 | 3;
};

export function ChoiceGroup<T extends string>({
  name,
  legend,
  hint,
  why,
  error,
  required = true,
  value,
  options,
  onChange,
  columns = 2,
}: ChoiceGroupProps<T>) {
  const hintId = hint ? `field-${name}-hint` : undefined;
  const errorId = error ? `field-${name}-error` : undefined;
  const columnClass =
    columns === 1
      ? "grid-cols-1"
      : columns === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2";

  return (
    <fieldset
      id={`field-${name}`}
      tabIndex={-1}
      className="scroll-mt-28"
      aria-describedby={describedBy(name, Boolean(hint), Boolean(error))}
    >
      <legend className="text-sm font-semibold text-ink">
        {legend}
        <RequiredMark required={required} />
      </legend>
      {hint || why ? (
        <div className="mt-1 flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          {hint ? (
            <p id={hintId} className="text-[13px] leading-5 text-ink-soft">
              {hint}
            </p>
          ) : null}
          {why ? <WhyNote text={why} /> : null}
        </div>
      ) : null}
      <div className={`mt-2 grid gap-2 ${columnClass}`}>
        {options.map((option) => {
          const inputId = `${name}-${option.value}`;
          return (
            <label key={option.value} className="choice" htmlFor={inputId}>
              <input
                id={inputId}
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                required={required}
                aria-describedby={describedBy(
                  name,
                  Boolean(hint),
                  Boolean(error),
                )}
                className="sr-only"
              />
              <span className="choice-indicator" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block text-sm font-medium leading-5 text-ink">
                  {option.label}
                </span>
                {option.description ? (
                  <span className="mt-0.5 block text-[12.5px] leading-5 text-ink-soft">
                    {option.description}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p
          id={errorId}
          className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-stamp"
        >
          <AlertIcon className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

type CheckboxFieldProps = {
  name: string;
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function CheckboxField({
  name,
  label,
  hint,
  checked,
  onChange,
}: CheckboxFieldProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink-soft">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 size-4 shrink-0 accent-[var(--color-forest)]"
      />
      <span>
        {label}
        {hint ? (
          <span className="mt-0.5 block text-[12.5px] leading-5 text-ink-soft">
            {hint}
          </span>
        ) : null}
      </span>
    </label>
  );
}

type ErrorSummaryProps = {
  errors: FormErrors;
  headingRef: RefObject<HTMLHeadingElement | null>;
};

const FIELD_ORDER: FormField[] = [
  "age",
  "category",
  "gender",
  "area",
  "annualIncome",
  "hasRationCard",
  "isIncomeTaxPayer",
  "hasGirlChildUnder10",
  "occupation",
  "ownsCultivableLand",
  "hasLpgConnection",
  "hasBankAccount",
  "studyingAfter10",
  "studyLevel",
];

export function ErrorSummary({ errors, headingRef }: ErrorSummaryProps) {
  const entries = FIELD_ORDER.filter((field) => errors[field]).map((field) => ({
    field,
    message: errors[field] as string,
  }));

  if (entries.length === 0) return null;

  return (
    <div
      className="mb-7 border-l-4 border-stamp bg-stamp-soft/70 px-4 py-4 sm:px-5"
      role="alert"
      aria-labelledby="error-summary-title"
    >
      <h2
        id="error-summary-title"
        ref={headingRef}
        tabIndex={-1}
        className="font-sans text-sm font-semibold leading-5 text-stamp focus:outline-none"
      >
        {entries.length === 1
          ? "One answer needs attention"
          : `${entries.length} answers need attention`}
      </h2>
      <ul className="mt-2 space-y-1.5">
        {entries.map((entry) => (
          <li key={entry.field}>
            <a
              href={`#field-${entry.field}`}
              className="text-[13px] font-medium text-stamp underline decoration-stamp/40 underline-offset-2 hover:decoration-stamp"
            >
              {entry.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
