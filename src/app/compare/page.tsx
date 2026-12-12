import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SchemeComparison } from "@/components/compare/SchemeComparison";
import { ArrowRightIcon, FileIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Compare schemes",
  description:
    "Compare Indian central benefit schemes side-by-side: benefits, required documents, checks, and official portals.",
  alternates: {
    canonical: "/compare",
  },
};

export default function ComparePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="link-underline text-[12.5px] font-medium text-ink-soft hover:text-forest"
            >
              Back to home
            </Link>
            <Link
              href="/screener"
              className="link-underline inline-flex items-center gap-1.5 text-[12.5px] font-medium text-forest"
            >
              Run eligibility check
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>

          <header className="mb-8">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              <FileIcon className="size-3.5" />
              Side-by-side reference
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-4xl">
              Compare central schemes
            </h1>
            <p className="mt-2.5 max-w-2xl text-[14.5px] leading-6 text-ink-soft">
              Review benefits, eligibility checks, and required documents across
              multiple schemes at once. No personal answers are stored or sent
              in links.
            </p>
          </header>

          <Suspense
            fallback={
              <div className="sheet p-6 text-[13px] text-ink-soft">
                Loading scheme comparison...
              </div>
            }
          >
            <SchemeComparison />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
