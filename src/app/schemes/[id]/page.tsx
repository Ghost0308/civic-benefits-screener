import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ExternalLinkIcon, FileIcon } from "@/components/icons";
import { SCHEMES, getScheme } from "@/lib/schemes";

export function generateStaticParams() {
  return SCHEMES.map((scheme) => ({ id: scheme.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const scheme = getScheme(id);

  return {
    title: scheme ? scheme.name : "Scheme not found",
    description: scheme
      ? `${scheme.name}: ${scheme.benefit} ${scheme.summary}`.slice(0, 160)
      : "Scheme dossier not found.",
  };
}

export default async function SchemeDossierPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const scheme = getScheme(id);

  if (!scheme) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex flex-1 items-center">
        <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
          <Link
            href="/"
            className="link-underline text-[12.5px] font-medium text-ink-soft hover:text-forest"
          >
            Back to the check
          </Link>

          <header className="mt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
              <FileIcon className="mr-1 size-3.5" />
              Scheme dossier
            </p>
            <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-forest">
              {scheme.category}
            </p>
            <h1 className="mt-2 max-w-[16ch] font-display text-3xl font-semibold leading-[0.98] tracking-[-0.02em] text-ink sm:text-4xl">
              {scheme.name}
            </h1>
            <p className="mt-3 max-w-2xl text-[15.5px] leading-[1.72] text-ink-soft">
              {scheme.benefit}
            </p>
          </header>

          <article className="sheet mt-8">
            <div className="border-b border-line bg-folder/45 px-5 py-2.5 sm:px-8">
              <span className="font-mono text-[10.5px] text-ink-soft">
                Public information
              </span>
            </div>
            <div className="px-5 py-8 sm:px-8 sm:py-10">
              <p className="text-[13.5px] font-semibold leading-6 text-ink">
                {scheme.summary}
              </p>

              <h2 className="mt-7 font-display text-xl font-semibold leading-tight text-ink">
                Documents to keep ready
              </h2>
              <ul className="mt-3 space-y-2">
                {scheme.documents.map((document) => (
                  <li
                    key={document}
                    className="flex items-start gap-2 text-[13px] leading-5 text-ink-soft"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[5px] size-2 shrink-0 border border-line-strong bg-sheet"
                    />
                    {document}
                  </li>
                ))}
              </ul>

              {scheme.notes && scheme.notes.length > 0 ? (
                <>
                  <h2 className="mt-7 font-display text-xl font-semibold leading-tight text-ink">
                    Good to know
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {scheme.notes.map((note) => (
                      <li
                        key={note}
                        className="text-[13px] leading-5 text-ink-soft"
                      >
                        {note}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              {scheme.manualVerification ? (
                <>
                  <h2 className="mt-7 font-display text-xl font-semibold leading-tight text-ink">
                    Official verification
                  </h2>
                  <p className="mt-3 text-[13px] leading-5 text-ink-soft">
                    {scheme.manualVerification}
                  </p>
                </>
              ) : null}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={scheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Open the official source
                  <ExternalLinkIcon className="size-4" />
                </a>
                <Link
                  href={`/compare?ids=${scheme.id},pm-jay`}
                  className="btn btn-quiet"
                >
                  Compare with other schemes
                </Link>
              </div>
            </div>
          </article>

          <p className="mt-6 text-[12px] leading-5 text-ink-soft">
            This dossier describes public information. It is not an eligibility
            decision. Run the check to compare your household against the published
            rules.
          </p>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
