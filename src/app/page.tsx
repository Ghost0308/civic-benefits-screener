import Link from "next/link";
import { BrandMark } from "@/components/brand";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  FileIcon,
  LockIcon,
  QuestionIcon,
  ShieldIcon,
} from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SCHEMES } from "@/lib/schemes";

const steps = [
  {
    number: "01",
    title: "Answer plainly",
    body: "Fourteen short questions about age, income, work, land and study. Choose \"Not sure\" wherever you need to. It is treated as a detail to verify, not a wrong answer.",
    meta: "No names, numbers or documents.",
  },
  {
    number: "02",
    title: "Read the file",
    body: "Each of the seven schemes is marked likely, worth checking, or probably not a match, with the exact reason behind the result.",
    meta: "Rules, not guesses.",
  },
  {
    number: "03",
    title: "Act on it",
    body: "Take the document checklist and official portal link for every scheme that fits. Print the assessment or open it on your phone at the office.",
    meta: "Built to be carried.",
  },
];

const promises = [
  {
    title: "No account, ever",
    body: "There is nothing to sign up for and nothing to remember. Open the check and begin.",
  },
  {
    title: "No identity numbers",
    body: "We never ask for Aadhaar, PAN, ration-card or bank-account numbers. We do not need them.",
  },
  {
    title: "No trace left behind",
    body: "Answers live in this browser tab only. Refreshing or closing the page clears them.",
  },
];

const faqs = [
  {
    question: "Is this an official eligibility decision?",
    answer:
      "No. Adhikar applies published central-scheme rules to the answers you give. It is a shortlist and a preparation tool, not an approval. The department or portal that runs a scheme makes the final decision.",
  },
  {
    question: "Why can a result say \"worth checking\" instead of yes or no?",
    answer:
      "Several schemes depend on lists, certificates or exceptions that a short questionnaire cannot see: SECC 2011 for PM-JAY, land records for PM-KISAN, or employer pension cover for APY. When a detail is unknown or an exception exists, the honest answer is \"check this with the official source\".",
  },
  {
    question: "Do you store or send my answers?",
    answer:
      "No. The assessment runs entirely in your browser. There are no accounts, cookies, analytics scripts or server calls carrying your answers. The trade-off is that refreshing the page starts you over.",
  },
  {
    question: "Are state schemes included?",
    answer:
      "Not in this release. The seven schemes here are central government schemes. Many states add their own benefits, and state rules can be more generous. Ask at your gram panchayat, municipal office or Common Service Centre.",
  },
  {
    question: "How current are the rules?",
    answer:
      "The rules and official links were last reviewed in November 2026. Scheme terms, income ceilings and benefit amounts change. Always confirm on the official portal linked in your assessment before you rely on a result.",
  },
];

function SampleStamp({
  tone,
  label,
}: {
  tone: "likely" | "check";
  label: string;
}) {
  return (
    <span
      className={`stamp ${tone === "likely" ? "stamp-likely" : "stamp-check"} px-1.5 py-0.5 text-[9px]`}
    >
      {label}
    </span>
  );
}

function HeroFile() {
  const sample = [
    { name: "PM-KISAN", status: "Likely", tone: "likely" as const },
    { name: "Ayushman Bharat", status: "Check", tone: "check" as const },
    { name: "Sukanya Samriddhi", status: "Likely", tone: "likely" as const },
    { name: "MGNREGA", status: "Check", tone: "check" as const },
  ];

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[26rem]">
      <div className="absolute -left-4 top-7 h-[92%] w-full rotate-[-4.5deg] rounded-[6px] border border-line-strong/70 bg-folder shadow-[6px_10px_0_-2px_rgba(18,33,28,0.06)]" />
      <div className="absolute -right-3 top-3 h-[95%] w-full rotate-[2.5deg] rounded-[6px] border border-line-strong/60 bg-[#e5ede3]" />

      <figure className="relative rotate-[-1deg] border border-line-strong bg-sheet shadow-[0_26px_60px_-32px_rgba(18,33,28,0.5)]">
        <div className="flex items-center justify-between gap-2 border-b border-line bg-folder/60 px-4 py-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
            <FileIcon className="size-3" />
            Entitlement file
          </span>
          <span className="font-mono text-[9px] text-ink-soft">SAMPLE 07-A</span>
        </div>

        <div className="px-4 pb-4 pt-5 sm:px-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink-soft">
                Household assessment
              </p>
              <p className="mt-1 font-display text-[1.55rem] font-semibold leading-none tracking-[-0.02em]">
                Benefits shortlist
              </p>
            </div>
            <span className="grid size-9 shrink-0 rotate-[6deg] place-items-center rounded-full border border-stamp/60 font-mono text-[8px] font-medium uppercase leading-[1.15] text-stamp">
              3 min
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-px border border-line bg-line">
            <div className="bg-sheet px-2 py-2">
              <p className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-ink-soft">
                Likely
              </p>
              <p className="mt-0.5 font-display text-xl leading-none text-forest">02</p>
            </div>
            <div className="bg-sheet px-2 py-2">
              <p className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-ink-soft">
                Review
              </p>
              <p className="mt-0.5 font-display text-xl leading-none text-ochre">02</p>
            </div>
            <div className="bg-sheet px-2 py-2">
              <p className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-ink-soft">
                No match
              </p>
              <p className="mt-0.5 font-display text-xl leading-none text-stamp">03</p>
            </div>
          </div>

          <ul className="mt-4 divide-y divide-line border-y border-line">
            {sample.map((row) => (
              <li key={row.name} className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-[11.5px] font-medium text-ink">{row.name}</span>
                <SampleStamp tone={row.tone} label={row.status} />
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-end justify-between gap-3">
            <p className="max-w-[11rem] font-mono text-[8px] leading-[1.55] text-ink-soft">
              Rules reviewed November 2026.
              <br />
              Official verification required.
            </p>
            <BrandMark className="size-8 rounded-full shadow-none" />
          </div>
        </div>
      </figure>

      <div className="absolute -bottom-5 -left-3 rotate-[-3deg] border border-line-strong bg-ochre-soft px-3 py-2 shadow-[3px_3px_0_0_rgba(18,33,28,0.08)]">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ochre">
          Carry to the CSC
        </p>
      </div>
      <div className="absolute -right-4 top-24 hidden rotate-[7deg] border border-forest/40 bg-mint px-2.5 py-1.5 sm:block">
        <p className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-forest">
          No login
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const total = SCHEMES.length;

  return (
    <>
      <SiteHeader />

      <main id="main" className="flex-1">
        <section className="relative overflow-hidden border-b border-line">
          <div className="pointer-events-none absolute -right-24 -top-20 hidden size-[30rem] rounded-full border border-line/80 lg:block" />
          <div className="pointer-events-none absolute -right-10 -top-4 hidden size-[22rem] rounded-full border border-line/60 lg:block" />

          <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
            <div className="animate-rise">
              <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                <span className="h-px w-8 bg-line-strong" />
                Public benefits · Central schemes · 2026
              </p>

              <h1 className="mt-5 max-w-[13ch] font-display text-[2.8rem] font-semibold leading-[0.99] tracking-[-0.025em] text-ink sm:text-[3.6rem] lg:text-[4.15rem]">
                Seven schemes.
                <br />
                <span className="text-forest">One honest check.</span>
              </h1>

              <p className="mt-6 max-w-[34rem] text-[15.5px] leading-[1.72] text-ink-soft sm:text-base">
                Adhikar reads the published rules of seven central benefit
                schemes against a few details about your household, then hands
                you a plain-language shortlist: what to claim, what to verify,
                and what to carry.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/screener"
                  className="btn btn-primary min-h-12 px-5 py-3 text-[14px]"
                >
                  Start the benefits check
                  <ArrowRightIcon className="size-4" />
                </Link>
                <Link
                  href="#schemes"
                  className="btn btn-secondary min-h-12 px-4 py-3 text-[13.5px]"
                >
                  See the seven schemes
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <LockIcon className="size-3.5 text-forest" />
                  No login
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldIcon className="size-3.5 text-forest" />
                  No identity numbers
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="size-3.5 text-forest" />
                  Answers stay in this tab
                </span>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-line pt-4">
                <span className="font-mono text-[10px] text-ink-soft">
                  MEANT FOR
                </span>
                <p className="text-[12px] leading-5 text-ink-soft">
                  Households, farm workers, students, caregivers and anyone
                  helping someone apply.
                </p>
              </div>
            </div>

            <div className="animate-rise [animation-delay:120ms] lg:pl-4">
              <Tilt max={8} lift={14}>
                <HeroFile />
              </Tilt>
            </div>
          </div>

          <div className="border-t border-line bg-folder/35">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft sm:px-6 lg:px-8">
              <span className="text-forest">Covers</span>
              {SCHEMES.map((scheme, index) => (
                <span key={scheme.id} className="inline-flex items-center gap-6">
                  {scheme.name}
                  {index < SCHEMES.length - 1 ? (
                    <span className="text-line-strong" aria-hidden="true">
                      /
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
                How the check works
              </p>
              <h2 className="mt-3 max-w-[20ch] font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[2.55rem]">
                A short file, not a form marathon.
              </h2>
            </div>
            <p className="max-w-sm text-[13px] leading-6 text-ink-soft">
              Three sections, fourteen questions, no document uploads. The
              assessment is generated the moment you finish.
            </p>
          </div>

          <Reveal delay={60} className="mt-10">
            <ol className="grid gap-px border border-line bg-line md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.number} className="group relative bg-sheet p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[11px] font-medium text-forest">
                      {step.number}
                    </span>
                    <span className="h-px flex-1 translate-y-2 bg-line" aria-hidden="true" />
                    <span className="size-2 rotate-45 border border-line-strong bg-paper" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.01em]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.7] text-ink-soft">
                    {step.body}
                  </p>
                  <p className="mt-5 border-t border-line pt-3 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-soft">
                    {step.meta}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section id="schemes" className="scroll-mt-24 border-y border-line bg-sheet">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
                  The scheme index
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[2.55rem]">
                  Seven doors into the same system.
                </h2>
                <p className="mt-4 max-w-md text-[13.5px] leading-6 text-ink-soft">
                  Each scheme has its own department, portal and paperwork. The
                  check tells you which doors are worth knocking on first.
                </p>
                <div className="mt-6 border-l-2 border-forest pl-4">
                  <p className="text-[12.5px] leading-5 text-ink-soft">
                    Amounts and ceilings below are the published central figures
                    for this release. State additions may apply.
                  </p>
                </div>
                <Link
                  href="/methodology"
                  className="link-underline mt-6 inline-flex items-center gap-2 text-[12.5px] font-medium text-forest"
                >
                  Read the methodology and sources
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>

              <Reveal delay={80}>
                <div className="border border-line">
                  <div className="grid grid-cols-[2.6rem_1fr] border-b border-line bg-folder/45 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-soft sm:grid-cols-[2.6rem_1.2fr_1fr]">
                    <span>No.</span>
                    <span>Scheme</span>
                    <span className="hidden sm:block">Benefit</span>
                  </div>
                  <ul className="divide-y divide-line">
                  {SCHEMES.map((scheme, index) => (
                    <li
                      key={scheme.id}
                      className="group grid grid-cols-[2.6rem_1fr] items-start gap-x-2 gap-y-1 px-3 py-4 transition-colors hover:bg-mint/35 sm:grid-cols-[2.6rem_1.2fr_1fr]"
                    >
                      <span className="pt-0.5 font-mono text-[10px] text-ink-soft">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-[13.5px] font-semibold leading-5 text-ink">
                          {scheme.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.06em] text-forest">
                          {scheme.category}
                        </p>
                        <p className="mt-1.5 text-[11.5px] leading-5 text-ink-soft sm:hidden">
                          {scheme.benefit}
                        </p>
                      </div>
                      <p className="hidden text-[11.5px] leading-5 text-ink-soft sm:block">
                        {scheme.benefit}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-folder/45 px-3 py-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-ink-soft">
                    {total} central schemes · reviewed November 2026
                  </p>
                  <Link
                    href="/screener"
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-forest hover:underline"
                  >
                    Check my household
                    <ArrowRightIcon className="size-3" />
                  </Link>
                </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-forest-deep p-7 text-paper sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55">
                Privacy by construction
              </p>
              <h2 className="mt-3 max-w-[16ch] font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[2.35rem]">
                Your file never leaves the browser.
              </h2>
              <p className="mt-4 max-w-md text-[13.5px] leading-6 text-paper/72">
                This is not a policy buried in a settings page. The app has no
                database, no login and no analytics. There is nowhere for your
                answers to go.
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-paper/15 pt-5">
                <span className="stamp rotate-[-2deg] border-paper/70 bg-transparent px-2.5 py-1 text-[9px] text-paper">
                  Retention: 0 seconds
                </span>
                <p className="font-mono text-[9px] leading-4 text-paper/70">
                  Refresh the page.
                  <br />
                  The file is gone.
                </p>
              </div>
            </div>

            <ul className="divide-y divide-line bg-sheet">
              {promises.map((promise, index) => (
                <li key={promise.title} className="flex gap-5 p-6 sm:p-8">
                  <span className="font-mono text-[10px] text-ink-soft">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 font-sans text-[13.5px] font-semibold text-ink">
                      <CheckIcon className="size-3.5 text-forest" />
                      {promise.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.7] text-ink-soft">
                      {promise.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-line bg-sheet">
          <div className="mx-auto grid max-w-6xl gap-9 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
                Straight answers
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-[2.55rem]">
                Questions worth asking before you trust a shortlist.
              </h2>
              <div className="mt-6 flex items-start gap-3 border-l-2 border-ochre pl-4">
                <QuestionIcon className="mt-0.5 size-4 shrink-0 text-ochre" />
                <p className="text-[12.5px] leading-5 text-ink-soft">
                  If a result matters to your household, confirm it at the source
                  before spending money or travelling.
                </p>
              </div>
            </div>

            <div className="divide-y divide-line border-y border-line">
              {faqs.map((faq, index) => (
                <details key={faq.question} className="group" open={index === 0}>
                  <summary className="flex cursor-pointer items-start justify-between gap-5 py-4.5">
                    <span className="flex gap-3 text-[13.5px] font-semibold leading-6 text-ink">
                      <span className="font-mono text-[10px] font-normal leading-6 text-ink-soft">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {faq.question}
                    </span>
                    <ChevronDownIcon className="mt-1 size-4 shrink-0 text-ink-soft transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 pl-7 pr-8 text-[12.5px] leading-[1.75] text-ink-soft">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="relative overflow-hidden border border-line-strong bg-sheet px-6 py-10 sm:px-10 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-16 font-display text-[16rem] font-semibold leading-none text-folder/60"
            >
              ₹
            </div>
            <div className="relative max-w-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
                The next step is the useful one
              </p>
              <h2 className="mt-3 max-w-[18ch] font-display text-4xl font-semibold leading-[0.98] tracking-[-0.025em] sm:text-[3.35rem]">
                Know what you can claim.
              </h2>
              <p className="mt-4 max-w-lg text-[14px] leading-6 text-ink-soft">
                Three minutes now, a clearer conversation at the office later.
                No sign-up, no sales pitch, no data trail.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/screener"
                  className="btn btn-primary min-h-12 px-5 py-3 text-[14px]"
                >
                  Open my benefits file
                  <ArrowRightIcon className="size-4" />
                </Link>
                <span className="font-mono text-[10px] text-ink-soft">
                  14 questions · 7 schemes · 0 accounts
                </span>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-5 right-6 hidden rotate-[-4deg] border-2 border-stamp/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-stamp sm:block"
            >
              Free · Independent · Private
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
