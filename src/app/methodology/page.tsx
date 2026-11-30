import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ExternalLinkIcon, FileIcon, LockIcon } from "@/components/icons";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SCHEMES } from "@/lib/schemes";

export const metadata: Metadata = {
  title: "Methodology and sources",
  description:
    "How Adhikar turns central-scheme rules into likely, review and not-a-match results, including the limits of a short eligibility check.",
  alternates: {
    canonical: "/methodology",
  },
};

const contents = [
  { href: "#purpose", label: "Purpose and limits" },
  { href: "#statuses", label: "How statuses work" },
  { href: "#questions", label: "Questions we ask" },
  { href: "#rules", label: "Scheme rules and sources" },
  { href: "#income", label: "Income and household" },
  { href: "#gaps", label: "Known gaps" },
  { href: "#review", label: "Review log" },
];

const statuses = [
  {
    label: "Likely",
    tone: "stamp-likely",
    rule: "Every hard check passes, no answer is unknown, and the scheme has no mandatory manual verification step.",
    meaning:
      "Your answers meet the core published criteria. This is still not an approval; documents and departmental checks decide the outcome.",
  },
  {
    label: "Review",
    tone: "stamp-check",
    rule: "No hard check fails, but at least one hard answer is unknown, a soft check is unresolved, or the scheme requires official verification by design.",
    meaning:
      "There is a plausible route to the benefit, but a specific detail needs confirming at the portal, panchayat, bank or Common Service Centre.",
  },
  {
    label: "Not a match",
    tone: "stamp-unlikely",
    rule: "At least one hard check fails.",
    meaning:
      "A core published criterion does not fit your answers. Exceptions can exist, so the official source remains worth a glance.",
  },
];

const questionGroups = [
  {
    title: "About the applicant",
    fields: "Age, gender, rural or urban residence, social category",
    used: "Age limits for APY, Ujjwala and MGNREGA; the rural requirement for MGNREGA; the woman-applicant rule for Ujjwala; category eligibility for the post-matric scholarship.",
  },
  {
    title: "Household finances",
    fields: "Annual income, ration card, income-tax payer status",
    used: "The ₹2.5 lakh scholarship ceiling; low-income signals for PM-JAY and Ujjwala; exclusions for PM-KISAN and APY.",
  },
  {
    title: "Work and assets",
    fields: "Occupation, cultivable land, LPG connection, bank account",
    used: "Farmer and occupation exclusions for PM-KISAN; statutory pension cover for APY; the no-existing-connection rule for Ujjwala; the bank-account requirement for APY.",
  },
  {
    title: "Study and children",
    fields: "Girl child under 10, study after Class 10, course level",
    used: "The Sukanya Samriddhi age condition; the post-matric study requirement and course level for the scholarship.",
  },
];

export default function MethodologyPage() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="flex-1">
        <div className="border-b border-line bg-folder/35">
          <div className="mx-auto max-w-5xl px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                <FileIcon className="size-3.5" />
                Method note · 2026.11
              </p>
              <p className="font-mono text-[10px] text-ink-soft">
                Adhikar / public record
              </p>
            </div>
            <h1 className="mt-5 max-w-[22ch] font-display text-4xl font-semibold leading-[0.98] tracking-[-0.025em] sm:text-[3.4rem]">
              How Adhikar decides what to show you.
            </h1>
            <p className="mt-5 max-w-2xl text-[14.5px] leading-[1.75] text-ink-soft">
              This page is the working method behind the check: the questions,
              the rule logic, the status definitions, the official sources, and
              the places where a short questionnaire cannot give a final answer.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-[11.5px] text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <LockIcon className="size-3.5 text-forest" />
                Client-side only
              </span>
              <span>Seven central schemes</span>
              <span>Rules reviewed November 2026</span>
            </div>
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-14 lg:px-8 lg:py-16">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <nav aria-label="On this page">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-soft">
                On this page
              </p>
              <ol className="mt-3 space-y-2 border-l border-line">
                {contents.map((item, index) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="flex gap-2 border-l-2 border-transparent py-0.5 pl-3 text-[11.5px] leading-5 text-ink-soft transition-colors hover:border-forest hover:text-forest"
                    >
                      <span className="font-mono text-[9.5px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <Link
              href="/screener"
              className="btn btn-primary mt-6 min-h-10 w-full px-3 py-2 text-[12px]"
            >
              Run the check
              <ArrowRightIcon className="size-3.5" />
            </Link>
          </aside>

          <article className="min-w-0 space-y-12">
            <section id="purpose" className="scroll-mt-28">
              <SectionHeading number="01" title="Purpose and limits" />
              <div className="mt-4 space-y-4 text-[13.5px] leading-[1.8] text-ink-soft">
                <p>
                  Adhikar is an information tool. It applies a simplified version
                  of published central-scheme rules to the answers a household
                  provides. It does not connect to government databases, verify
                  documents, or make an official eligibility decision.
                </p>
                <p>
                  The check is deliberately conservative. When a rule depends on
                  a beneficiary list, a certificate, a land record or an
                  employer&apos;s pension cover, the result is marked{" "}
                  <strong className="font-semibold text-ink">Review</strong> rather
                  than guessed. A shortlist is useful only if it is honest about
                  what it cannot see.
                </p>
                <div className="border-l-2 border-stamp bg-stamp-soft/45 px-4 py-3">
                  <p className="text-[12.5px] leading-5 text-ink">
                    Never pay an agent to &ldquo;confirm&rdquo; a result from this
                    site. Use the official portal or a government Common Service
                    Centre.
                  </p>
                </div>
              </div>
            </section>

            <section id="statuses" className="scroll-mt-28">
              <SectionHeading number="02" title="How statuses work" />
              <p className="mt-4 text-[13.5px] leading-[1.8] text-ink-soft">
                Each scheme has a small set of checks. A check can{" "}
                <strong className="font-semibold text-ink">pass</strong>,{" "}
                <strong className="font-semibold text-ink">fail</strong> or be{" "}
                <strong className="font-semibold text-ink">unknown</strong>. Some
                checks are <em>hard</em>: a failure rules the scheme out. Others
                are <em>soft</em>: a failure or unknown only flags the result for
                review.
              </p>
              <div className="mt-5 divide-y divide-line border-y border-line">
                {statuses.map((status) => (
                  <div
                    key={status.label}
                    className="grid gap-3 py-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5"
                  >
                    <div>
                      <span className={`stamp ${status.tone}`}>{status.label}</span>
                    </div>
                    <div>
                      <p className="text-[12.5px] leading-[1.7] text-ink">
                        {status.rule}
                      </p>
                      <p className="mt-1.5 text-[12px] leading-[1.7] text-ink-soft">
                        {status.meaning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="questions" className="scroll-mt-28">
              <SectionHeading number="03" title="Questions we ask" />
              <p className="mt-4 text-[13.5px] leading-[1.8] text-ink-soft">
                Every question maps to at least one scheme rule. We do not ask
                for names, phone numbers, Aadhaar, PAN, ration-card numbers,
                bank details or addresses.
              </p>
              <dl className="mt-5 border border-line">
                {questionGroups.map((group) => (
                  <div
                    key={group.title}
                    className="grid gap-2 border-b border-line p-4 last:border-b-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-5"
                  >
                    <dt className="font-display text-[15px] font-semibold leading-5 text-ink">
                      {group.title}
                    </dt>
                    <dd>
                      <p className="font-mono text-[10px] uppercase tracking-[0.04em] text-forest">
                        {group.fields}
                      </p>
                      <p className="mt-1.5 text-[12px] leading-[1.7] text-ink-soft">
                        {group.used}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="rules" className="scroll-mt-28">
              <SectionHeading number="04" title="Scheme rules and sources" />
              <p className="mt-4 text-[13.5px] leading-[1.8] text-ink-soft">
                The rules below are the simplified conditions used by the check,
                not a complete reproduction of each scheme. Follow the official
                link for the governing detail.
              </p>

              <div className="mt-5 space-y-4">
                {SCHEMES.map((scheme, index) => (
                  <article
                    key={scheme.id}
                    className="border border-line bg-sheet p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-soft">
                          Record {String(index + 1).padStart(2, "0")} ·{" "}
                          {scheme.category}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-semibold leading-tight">
                          {scheme.name}
                        </h3>
                      </div>
                      <a
                        href={scheme.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary min-h-8 px-2.5 py-1 text-[11px]"
                      >
                        Official source
                        <ExternalLinkIcon className="size-3" />
                      </a>
                    </div>
                    <p className="mt-2.5 text-[12.5px] leading-[1.7] text-ink-soft">
                      {scheme.summary}
                    </p>
                    <div className="mt-3 border-t border-line pt-3">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-forest">
                        Checked in this release
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {scheme.checks.map((check) => (
                          <li
                            key={check.id}
                            className="flex items-start gap-2 text-[12px] leading-[1.65] text-ink-soft"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[7px] size-1 shrink-0 rounded-full bg-line-strong"
                            />
                            {check.id.replaceAll("-", " ")}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {scheme.manualVerification ? (
                      <p className="mt-3 border-l-2 border-ochre pl-3 text-[11.5px] leading-5 text-ink-soft">
                        {scheme.manualVerification}
                      </p>
                    ) : null}
                    <p className="mt-3 font-mono text-[9.5px] text-ink-soft">
                      Last reviewed: {scheme.lastReviewed}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section id="income" className="scroll-mt-28">
              <SectionHeading number="05" title="Income and household" />
              <div className="mt-4 space-y-4 text-[13.5px] leading-[1.8] text-ink-soft">
                <p>
                  &ldquo;Household&rdquo; means the people who normally live
                  together and share food and income. Annual household income is
                  the total before tax from everyone in that household.
                </p>
                <p>
                  The scholarship check uses the commonly cited central ceiling
                  of ₹2.5 lakh per year. It is a screening threshold, not the
                  final rule for every state or course. If income is unknown, the
                  result is marked for review rather than treated as zero.
                </p>
                <p>
                  Ration-card status is used as a low-income signal, not as proof
                  of eligibility. PM-JAY in particular is based on SECC 2011 and
                  state beneficiary lists, which this tool cannot query.
                </p>
              </div>
            </section>

            <section id="gaps" className="scroll-mt-28">
              <SectionHeading number="06" title="Known gaps" />
              <ul className="mt-4 space-y-3">
                {[
                  "State and union-territory schemes are not included. Many are more generous than the central versions.",
                  "Beneficiary lists (SECC 2011, state health lists, land records) cannot be checked here.",
                  "Household composition, disability status, pregnancy, and school-level scholarships are outside this release.",
                  "The check assumes one assessment per household. Individual students or earners may need a separate check.",
                  "Rules and amounts change. The review date on each scheme is the date this tool was last updated, not a guarantee of current policy.",
                ].map((gap) => (
                  <li
                    key={gap}
                    className="flex items-start gap-3 border-b border-line pb-3 text-[12.5px] leading-[1.7] text-ink-soft last:border-b-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] size-1.5 shrink-0 rotate-45 border border-ink-soft/50"
                    />
                    {gap}
                  </li>
                ))}
              </ul>
            </section>

            <section id="review" className="scroll-mt-28">
              <SectionHeading number="07" title="Review log" />
              <div className="mt-4 overflow-hidden border border-line">
                <div className="grid grid-cols-[6rem_1fr] border-b border-line bg-folder/45 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-soft">
                  <span>Date</span>
                  <span>Change</span>
                </div>
                <div className="grid grid-cols-[6rem_1fr] px-4 py-3 text-[12px] leading-5">
                  <span className="font-mono text-[10px] text-ink-soft">
                    2026-11
                  </span>
                  <span className="text-ink-soft">
                    First public release. Seven central schemes, three
                    statuses, client-side assessment.
                  </span>
                </div>
              </div>

              <div className="mt-7 border-t border-line pt-5">
                <p className="text-[12px] leading-[1.75] text-ink-soft">
                  Spotted a rule that looks wrong or out of date? Check the
                  official portal first. Corrections to this tool are welcome
                  through the project repository once it is public.
                </p>
                <Link
                  href="/screener"
                  className="btn btn-primary mt-4 min-h-10 px-4 py-2 text-[12.5px]"
                >
                  Start the benefits check
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3 border-b border-line pb-2">
      <span className="font-mono text-[10px] font-medium text-forest">
        {number}
      </span>
      <h2 className="font-display text-2xl font-semibold leading-tight tracking-[-0.01em]">
        {title}
      </h2>
    </div>
  );
}
