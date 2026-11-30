import Link from "next/link";
import { ArrowRightIcon, FileIcon } from "@/components/icons";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="flex flex-1 items-center">
        <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="sheet">
            <div className="flex items-center justify-between gap-3 border-b border-line bg-folder/45 px-5 py-2.5 sm:px-7">
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] text-ink-soft">
                <FileIcon className="size-3.5" />
                Record request
              </span>
              <span className="font-mono text-[10.5px] text-stamp">
                No record
              </span>
            </div>
            <div className="px-5 py-10 sm:px-8 sm:py-12">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                Error 404 · File not found
              </p>
              <h1 className="mt-4 max-w-[16ch] font-display text-4xl font-semibold leading-[0.98] tracking-[-0.025em] sm:text-[3.2rem]">
                This page isn&apos;t in the file.
              </h1>
              <p className="mt-4 max-w-md text-[13.5px] leading-[1.75] text-ink-soft">
                The link may be old, or the page may have moved. The benefits
                check itself is still here - no appointment required.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/screener"
                  className="btn btn-primary min-h-11 px-4 py-2.5 text-[13px]"
                >
                  Start the benefits check
                  <ArrowRightIcon className="size-4" />
                </Link>
                <Link
                  href="/"
                  className="btn btn-secondary min-h-11 px-4 py-2.5 text-[13px]"
                >
                  Go to the home page
                </Link>
              </div>

              <p className="mt-8 border-t border-line pt-4 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-soft">
                Adhikar · benefits check · 2026
              </p>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
