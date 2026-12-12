import Link from "next/link";
import { BrandMark, Wordmark } from "./brand";
import { ArrowRightIcon } from "./icons";

type SiteHeaderProps = {
  showAction?: boolean;
};

const navigation = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#schemes", label: "Schemes" },
  { href: "/compare", label: "Compare" },
  { href: "/methodology", label: "Methodology" },
];

export function SiteHeader({ showAction = true }: SiteHeaderProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-[4px] focus-visible:outline-forest"
        >
          <BrandMark />
          <Wordmark />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-underline text-[13.5px] font-medium text-ink-soft transition-colors hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {showAction ? (
          <Link
            href="/screener"
            className="btn btn-primary min-h-10 px-3.5 py-2 text-[13px] sm:px-4"
          >
            <span className="sm:hidden">Start</span>
            <span className="hidden sm:inline">Start the check</span>
            <ArrowRightIcon className="size-4" />
          </Link>
        ) : null}
      </div>
    </header>
  );
}
