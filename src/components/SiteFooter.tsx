import Link from "next/link";
import { BrandMark, Wordmark } from "./brand";

const exploreLinks = [
  { href: "/screener", label: "Check benefits" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#schemes", label: "Schemes covered" },
  { href: "/methodology", label: "Methodology and sources" },
];

export function SiteFooter() {
  return (
    <footer className="no-print mt-auto bg-forest-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1.1fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <BrandMark tone="light" />
            <Wordmark tone="light" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-paper/72">
            A private, independent benefits check for Indian households. Built
            with public information from official scheme portals.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-paper/72">
            No accounts. No cookies. No analytics. Your answers stay in this
            browser tab.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="font-sans text-xs font-semibold text-paper/70">
            Explore
          </h2>
          <ul className="mt-4 space-y-3">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-paper/80 underline-offset-4 transition-colors hover:text-paper hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-xs font-semibold text-paper/70">
            Important
          </h2>
          <p className="mt-4 text-sm leading-6 text-paper/72">
            Adhikar is not affiliated with the Government of India or any scheme
            portal. It provides information, not an official eligibility
            decision. Rules and amounts can change.
          </p>
          <p className="mt-4 font-mono text-[11px] leading-5 text-paper/55">
            Sources last reviewed: November 2026
          </p>
        </div>
      </div>

      <div className="border-t border-paper/12">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Adhikar. Made for public use.</p>
          <p>Central government schemes only in this release.</p>
        </div>
      </div>
    </footer>
  );
}
