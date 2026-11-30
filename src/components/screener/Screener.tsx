"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FileIcon, LockIcon, ShieldIcon } from "@/components/icons";
import {
  INITIAL_ANSWERS,
  STEP_TITLES,
  hasErrors,
  toScreenInput,
  validateStep,
  type FormAnswers,
  type FormErrors,
  type StepIndex,
} from "@/lib/answers";
import { screenAll } from "@/lib/schemes";
import type { ScreenSummary } from "@/lib/types";
import { ErrorSummary } from "./fields";
import { FileRail } from "./FileRail";
import { ProgressTabs } from "./ProgressTabs";
import { StepAbout, StepHousehold, StepWork } from "./steps";
import { Results } from "./Results";

const STEP_COPY = [
  {
    title: "About you",
    lead: "A few details to check age, gender and location rules. Nothing that identifies you.",
  },
  {
    title: "Household",
    lead: "Income and household details. Choose \"Not sure\" wherever you need to.",
  },
  {
    title: "Work and study",
    lead: "What the household does, and what it already has. This is the last section.",
  },
] as const;

export function Screener() {
  const [step, setStep] = useState<StepIndex>(0);
  const [furthest, setFurthest] = useState<StepIndex>(0);
  const [answers, setAnswers] = useState<FormAnswers>(INITIAL_ANSWERS);
  const [errors, setErrors] = useState<FormErrors>({});
  const [results, setResults] = useState<ScreenSummary | null>(null);

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const errorHeadingRef = useRef<HTMLHeadingElement>(null);
  const mountedRef = useRef(false);
  const shouldFocusErrors = useRef(false);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (!results) {
      stepHeadingRef.current?.focus();
    }
  }, [step, results]);

  useEffect(() => {
    if (!shouldFocusErrors.current) return;
    shouldFocusErrors.current = false;
    errorHeadingRef.current?.focus();
  }, [errors]);

  function update<K extends keyof FormAnswers>(
    key: K,
    value: FormAnswers[K],
  ) {
    setAnswers((current) => {
      const next = { ...current, [key]: value } as FormAnswers;
      if (key === "studyingAfter10" && value !== "yes") {
        next.studyLevel = "";
      }
      return next;
    });

    setErrors((current) => {
      if (!current[key] && !(key === "studyingAfter10" && current.studyLevel)) {
        return current;
      }
      const next = { ...current };
      delete next[key];
      if (key === "incomeUnknown" && value === true) {
        delete next.annualIncome;
      }
      if (key === "studyingAfter10" && value !== "yes") {
        delete next.studyLevel;
      }
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateStep(step, answers);
    if (hasErrors(nextErrors)) {
      setErrors(nextErrors);
      shouldFocusErrors.current = true;
      return;
    }

    setErrors({});

    if (step < 2) {
      const nextStep = (step + 1) as StepIndex;
      setStep(nextStep);
      setFurthest((current) => (current > nextStep ? current : nextStep));
      return;
    }

    setResults(screenAll(toScreenInput(answers)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleBack() {
    if (step === 0) return;
    setErrors({});
    setStep((step - 1) as StepIndex);
  }

  function handleStepSelect(nextStep: StepIndex) {
    if (nextStep > furthest) return;
    setErrors({});
    setStep(nextStep);
  }

  function handleReset() {
    setAnswers(INITIAL_ANSWERS);
    setErrors({});
    setStep(0);
    setFurthest(0);
    setResults(null);
  }

  if (results) {
    return <Results summary={results} onReset={handleReset} />;
  }

  const copy = STEP_COPY[step];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/"
            className="link-underline text-[12.5px] font-medium text-ink-soft hover:text-forest"
          >
            Back to home
          </Link>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-4xl">
            Eligibility check
          </h1>
          <p className="mt-2 max-w-xl text-[15px] leading-6 text-ink-soft">
            Seven central schemes. About three minutes. No login and no personal
            details.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-line bg-sheet px-2.5 py-1.5 text-[11.5px] font-medium text-ink-soft">
          <ShieldIcon className="size-3.5 text-forest" />
          Private by design
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby="step-heading"
        className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]"
      >
        <div className="min-w-0">
          <ProgressTabs
            current={step}
            furthest={furthest}
            onSelect={handleStepSelect}
          />

          <section className="sheet">
          <div className="flex items-center justify-between gap-3 border-b border-line bg-folder/45 px-5 py-2.5 sm:px-8">
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] text-ink-soft">
              <FileIcon className="size-3.5" />
              Eligibility file
            </span>
            <span className="font-mono text-[10.5px] text-ink-soft">
              Section {step + 1} of {STEP_TITLES.length}
            </span>
          </div>

          <div className="px-5 pb-8 pt-6 sm:px-8 sm:pt-8">
            <ErrorSummary errors={errors} headingRef={errorHeadingRef} />

            <div key={step} className="animate-step">
              <h2
                id="step-heading"
                ref={stepHeadingRef}
                tabIndex={-1}
                className="font-display text-2xl font-semibold leading-tight tracking-[-0.01em] focus:outline-none sm:text-[1.7rem]"
              >
                {copy.title}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[13.5px] leading-6 text-ink-soft">
                {copy.lead}
              </p>

              <div className="mt-7">
                {step === 0 ? (
                  <StepAbout
                    answers={answers}
                    errors={errors}
                    onChange={update}
                  />
                ) : null}
                {step === 1 ? (
                  <StepHousehold
                    answers={answers}
                    errors={errors}
                    onChange={update}
                  />
                ) : null}
                {step === 2 ? (
                  <StepWork
                    answers={answers}
                    errors={errors}
                    onChange={update}
                  />
                ) : null}
              </div>
            </div>

            <p className="mt-7 text-[11.5px] leading-5 text-ink-soft">
              Fields marked <span className="text-stamp">*</span> are required.
              &quot;Not sure&quot; is a valid answer wherever it is offered.
            </p>
            </div>
          </section>
        </div>

        <FileRail step={step} answers={answers} onBack={handleBack} />
      </form>

      <p className="mt-4 flex items-start gap-2 text-[11.5px] leading-5 text-ink-soft">
        <LockIcon className="mt-0.5 size-3.5 shrink-0 text-forest" />
        Your answers are processed in this browser tab. Closing or refreshing
        the page clears them. Read the{" "}
        <Link href="/methodology" className="link-underline font-medium">
          methodology
        </Link>
        .
      </p>
    </div>
  );
}
