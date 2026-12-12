"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import {
  CheckIcon,
  ChevronDownIcon,
  CloseIcon,
  ExternalLinkIcon,
  FileIcon,
  LockIcon,
  PrinterIcon,
  QuestionIcon,
  RotateIcon,
} from "@/components/icons";
import type {
  EligibilityStatus,
  SchemeEvaluation,
  ScreenSummary,
} from "@/lib/types";

type StatusVisual = {
  stampClass: string;
  stampLabel: string;
  heading: string;
  blurb: string;
  countLabel: string;
  topRule: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconClass: string;
};

const STATUS_META: Record<EligibilityStatus, StatusVisual> = {
  likely: {
    stampClass: "stamp-likely",
    stampLabel: "Likely",
    heading: "Likely matches",
    blurb:
      "Your answers meet the core published criteria for these schemes. Confirm the details before you apply.",
    countLabel: "Likely matches",
    topRule: "border-t-forest",
    icon: CheckIcon,
    iconClass: "text-forest",
  },
  check: {
    stampClass: "stamp-check",
    stampLabel: "Review",
    heading: "Worth checking",
    blurb:
      "You may qualify, but at least one detail needs confirmation on the official portal or at a Common Service Centre.",
    countLabel: "Worth checking",
    topRule: "border-t-ochre",
    icon: QuestionIcon,
    iconClass: "text-ochre",
  },
  unlikely: {
    stampClass: "stamp-unlikely",
    stampLabel: "Not a match",
    heading: "Probably not a match",
    blurb:
      "At least one core criterion does not fit your answers. Open this section if your circumstances include an exception.",
    countLabel: "Not a match",
    topRule: "border-t-stamp",
    icon: CloseIcon,
    iconClass: "text-stamp",
  },
};

const STATUS_ORDER: EligibilityStatus[] = ["likely", "check", "unlikely"];

function StatusIcon({
  status,
  className,
}: {
  status: EligibilityStatus;
  className?: string;
}) {
  const Icon = STATUS_META[status].icon;
  return (
    <Icon
      className={`${STATUS_META[status].iconClass} ${className ?? ""}`}
      aria-hidden="true"
    />
  );
}

function SchemeRecord({
  evaluation,
  index,
  selectedForCompare,
  onToggleCompare,
}: {
  evaluation: SchemeEvaluation;
  index: number;
  selectedForCompare: boolean;
  onToggleCompare: (id: string) => void;
}) {
  const { scheme, status, reasons, nextStep } = evaluation;
  const meta = STATUS_META[status];

  return (
    <article
      data-testid={`scheme-${scheme.id}`}
      className="print-record flex h-full flex-col border border-line bg-sheet p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft">
            Record {String(index).padStart(2, "0")}
          </p>
          <p className="mt-1.5 text-[11.5px] font-semibold text-forest">
            {scheme.category}
          </p>
          <h3 className="mt-1 font-display text-[1.45rem] font-semibold leading-[1.15] tracking-[-0.01em]">
            {scheme.name}
          </h3>
        </div>
        <span
          className={`stamp ${meta.stampClass} animate-stamp`}
          style={{ animationDelay: `${Math.min(index, 6) * 55}ms` }}
        >
          {meta.stampLabel}
        </span>
      </div>

      <p className="mt-3 text-[13.5px] font-semibold leading-5 text-ink">
        {scheme.benefit}
      </p>
      <p className="mt-2 text-[12.5px] leading-5 text-ink-soft">
        {scheme.summary}
      </p>

      <div className="mt-4 border-t border-line pt-3.5">
        <h4 className="font-sans text-[11.5px] font-semibold text-ink">
          {status === "unlikely" ? "Why it does not match" : "Why this result"}
        </h4>
        <ul className="mt-2 space-y-1.5">
          {reasons.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-2 text-[12.5px] leading-5 text-ink-soft"
            >
              <StatusIcon
                status={status}
                className="mt-0.5 size-3.5 shrink-0"
              />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      <details className="group mt-4 border-t border-line pt-3.5">
        <summary className="flex cursor-pointer items-center justify-between gap-3 text-[12px] font-semibold text-ink">
          <span>Documents to keep ready</span>
          <ChevronDownIcon className="size-4 shrink-0 text-ink-soft transition-transform group-open:rotate-180" />
        </summary>
        <ul className="mt-2 space-y-1.5">
          {scheme.documents.map((document) => (
            <li
              key={document}
              className="flex items-start gap-2 text-[12.5px] leading-5 text-ink-soft"
            >
              <span
                aria-hidden="true"
                className="mt-[3px] size-3 shrink-0 border border-line-strong bg-sheet"
              />
              {document}
            </li>
          ))}
        </ul>
      </details>

      {scheme.notes && scheme.notes.length > 0 ? (
        <details className="group mt-3 border-t border-line pt-3.5">
          <summary className="flex cursor-pointer items-center justify-between gap-3 text-[12px] font-semibold text-ink">
            <span>Good to know</span>
            <ChevronDownIcon className="size-4 shrink-0 text-ink-soft transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mt-2 space-y-1.5">
            {scheme.notes.map((note) => (
              <li
                key={note}
                className="text-[12.5px] leading-5 text-ink-soft"
              >
                {note}
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      <div className="mt-auto pt-4">
        <div className="flex flex-wrap items-center gap-3 border-t border-line pt-3.5">
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary min-h-9 px-3 py-1.5 text-[12px]"
          >
            Official portal
            <ExternalLinkIcon className="size-3" />
          </a>
          <Link
            href={`/schemes/${scheme.id}`}
            className="btn btn-quiet min-h-9 px-3 py-1.5 text-[12px]"
          >
            Full dossier
            <FileIcon className="size-3" />
          </Link>
          <label className="no-print ml-auto inline-flex cursor-pointer items-center gap-1.5 text-[11.5px] font-medium text-ink-soft hover:text-forest">
            <input
              type="checkbox"
              checked={selectedForCompare}
              onChange={() => onToggleCompare(scheme.id)}
              className="size-3.5 accent-forest"
            />
            Compare
          </label>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11.5px] leading-4 text-ink-soft">
            {nextStep}
          </p>
          <span className="font-mono text-[10px] text-ink-soft">
            Reviewed {scheme.lastReviewed}
          </span>
        </div>
      </div>
    </article>
  );
}

function StatusSection({
  status,
  items,
  compareIds,
  onToggleCompare,
}: {
  status: EligibilityStatus;
  items: SchemeEvaluation[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
}) {
  if (items.length === 0) return null;
  const meta = STATUS_META[status];
  const headingId = `results-${status}`;

  const grid = (
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      {items.map((evaluation, index) => (
        <SchemeRecord
          key={evaluation.scheme.id}
          evaluation={evaluation}
          index={index + 1}
          selectedForCompare={compareIds.includes(evaluation.scheme.id)}
          onToggleCompare={onToggleCompare}
        />
      ))}
    </div>
  );

  if (status === "unlikely") {
    return (
      <details
        className="group border-t-2 border-line pt-4"
        data-testid="section-unlikely"
      >
        <summary className="flex cursor-pointer items-start justify-between gap-4 py-2">
          <div>
            <h2 className="flex flex-wrap items-center gap-2 font-display text-xl font-semibold sm:text-2xl">
              <CloseIcon className="size-4 text-stamp" aria-hidden="true" />
              {meta.heading}
              <span className="rounded-full border border-line bg-paper px-2 py-0.5 font-sans text-[11px] font-medium text-ink-soft">
                {items.length}
              </span>
            </h2>
            <p className="mt-1 max-w-2xl text-[12.5px] leading-5 text-ink-soft">
              {meta.blurb}
            </p>
          </div>
          <ChevronDownIcon className="mt-1 size-5 shrink-0 text-ink-soft transition-transform group-open:rotate-180" />
        </summary>
        {grid}
      </details>
    );
  }

  return (
    <section
      aria-labelledby={headingId}
      data-testid={`section-${status}`}
      className={`border-t-2 pt-4 ${meta.topRule}`}
    >
      <div>
        <h2
          id={headingId}
          className="flex flex-wrap items-center gap-2 font-display text-xl font-semibold sm:text-2xl"
        >
          <StatusIcon status={status} className="size-4" />
          {meta.heading}
          <span className="rounded-full border border-line bg-paper px-2 py-0.5 font-sans text-[11px] font-medium text-ink-soft">
            {items.length}
          </span>
        </h2>
        <p className="mt-1 max-w-2xl text-[12.5px] leading-5 text-ink-soft">
          {meta.blurb}
        </p>
      </div>
      {grid}
    </section>
  );
}

type ResultsProps = {
  summary: ScreenSummary;
  onReset: () => void;
};

export function Results({ summary, onReset }: ResultsProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 4) return [...prev.slice(1), id];
      return [...prev, id];
    });
  }

  const defaultCompareHref = `/compare?ids=${summary.results
    .slice(0, 3)
    .map((r) => r.scheme.id)
    .join(",")}`;
  const selectedCompareHref = `/compare?ids=${compareIds.join(",")}`;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  useEffect(() => {
    if (confirmReset) confirmRef.current?.focus();
  }, [confirmReset]);

  useEffect(() => {
    const openDetails = () => {
      resultsRef.current
        ?.querySelectorAll("details")
        .forEach((detail) => {
          detail.open = true;
        });
    };
    window.addEventListener("beforeprint", openDetails);
    return () => window.removeEventListener("beforeprint", openDetails);
  }, []);

  const { counts } = summary;
  const noLikelyMatches = counts.likely === 0;

  return (
    <div
      ref={resultsRef}
      className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14"
    >
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="link-underline text-[12.5px] font-medium text-ink-soft hover:text-forest"
        >
          Back to home
        </Link>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-ink-soft">
          <LockIcon className="size-3.5 text-forest" />
          Nothing saved
        </span>
      </div>

      <section className="sheet">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-folder/45 px-5 py-2.5 sm:px-8">
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] text-ink-soft">
            <FileIcon className="size-3.5" />
            Eligibility file
          </span>
          <span className="font-mono text-[10.5px] text-ink-soft">
            {summary.results.length} schemes checked
          </span>
        </div>

        <div className="p-5 sm:p-8">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-3xl font-semibold leading-tight tracking-[-0.015em] focus:outline-none sm:text-4xl"
          >
            Your eligibility assessment
          </h1>
          <p className="mt-2 max-w-2xl text-[14px] leading-6 text-ink-soft">
            Based on your answers, here is how the seven schemes compare. This is
            a starting point, not an official decision.
          </p>

          <dl className="mt-6 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
            {STATUS_ORDER.map((status) => {
              const meta = STATUS_META[status];
              return (
                <div
                  key={status}
                  className={`border-t-4 bg-sheet p-4 ${meta.topRule}`}
                >
                  <dt className="flex items-center gap-2 text-[11.5px] font-medium text-ink-soft">
                    <StatusIcon status={status} className="size-3.5" />
                    {meta.countLabel}
                  </dt>
                  <dd className="mt-1 font-display text-3xl leading-none tracking-[-0.02em]">
                    {counts[status]}
                  </dd>
                </div>
              );
            })}
          </dl>

          <p className="mt-5 border-l-2 border-forest pl-3 text-[12.5px] leading-5 text-ink-soft">
            {noLikelyMatches
              ? "No scheme is a likely match from these answers. Start with the ones worth checking, and confirm each detail on the official portal."
              : "Start with the likely matches. Anything marked for review needs one more check before you apply."}
          </p>

          <div className="no-print mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-secondary min-h-10 px-3.5 py-2 text-[12.5px]"
            >
              <PrinterIcon className="size-3.5" />
              Print or save as PDF
            </button>
            <Link
              href={compareIds.length >= 2 ? selectedCompareHref : defaultCompareHref}
              className="btn btn-secondary min-h-10 px-3.5 py-2 text-[12.5px]"
            >
              {compareIds.length >= 2
                ? `Compare selected (${compareIds.length})`
                : "Compare schemes"}
            </Link>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="btn btn-quiet min-h-10 px-3 py-2 text-[12.5px]"
              >
                <RotateIcon className="size-3.5" />
                Start over
              </button>
            ) : null}
          </div>

          <div className="mt-5 hidden print:block">
            <h2 className="font-display text-base font-semibold text-ink">
              Summary checklist
            </h2>
            <table className="mt-2 w-full border-collapse border border-line text-left text-[11px]">
              <thead>
                <tr className="border-b border-line bg-folder/45">
                  <th className="p-2 font-semibold">Scheme</th>
                  <th className="border-l border-line p-2 font-semibold">Status</th>
                  <th className="border-l border-line p-2 font-semibold">Official portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {summary.results.map((item) => (
                  <tr key={item.scheme.id}>
                    <td className="p-2 font-medium">{item.scheme.name}</td>
                    <td className="border-l border-line p-2">{STATUS_META[item.status].stampLabel}</td>
                    <td className="border-l border-line p-2 font-mono text-[10px]">{item.scheme.officialUrl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {confirmReset ? (
            <div
              className="no-print mt-3 border-l-2 border-stamp bg-stamp-soft/55 p-3.5"
              aria-live="polite"
            >
              <p className="text-[12px] leading-5 text-ink">
                This clears all answers and starts a new check.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  ref={confirmRef}
                  type="button"
                  onClick={onReset}
                  className="btn btn-danger min-h-9 px-3 py-1.5 text-[12px]"
                >
                  Yes, start over
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="btn btn-quiet min-h-9 px-3 py-1.5 text-[12px]"
                >
                  Keep my answers
                </button>
              </div>
            </div>
          ) : null}

          <p className="mt-5 border-t border-line pt-4 text-[11.5px] leading-5 text-ink-soft">
            Adhikar is an information tool. It is not affiliated with any
            government portal and does not make official eligibility decisions.
            Rules and amounts can change. Confirm before applying.
          </p>
        </div>
      </section>

      <div className="mt-9 space-y-9">
        {STATUS_ORDER.map((status) => (
          <StatusSection
            key={status}
            status={status}
            items={summary.results.filter(
              (evaluation) => evaluation.status === status,
            )}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
          />
        ))}
      </div>

      <div className="no-print mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p className="max-w-lg text-[11.5px] leading-5 text-ink-soft">
          Want to understand how these results were calculated? Read the{" "}
          <Link href="/methodology" className="link-underline font-medium">
            methodology and sources
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="btn btn-secondary min-h-10 px-3.5 py-2 text-[12.5px]"
        >
          <PrinterIcon className="size-3.5" />
          Print this assessment
        </button>
      </div>
    </div>
  );
}
