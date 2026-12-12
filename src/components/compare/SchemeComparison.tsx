"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ExternalLinkIcon,
  FileIcon,
  PrinterIcon,
} from "@/components/icons";
import {
  MAX_COMPARE_SCHEMES,
  parseCompareIds,
  resolveComparedSchemes,
  sharedDocuments,
} from "@/lib/compare";
import { SCHEMES } from "@/lib/schemes";

const PRESETS = [
  { label: "Farmer & rural", ids: ["pm-kisan", "mgnrega", "pm-jay"] },
  { label: "Women & family", ids: ["ujjwala", "sukanya-samriddhi", "pm-jay"] },
  { label: "Youth & savings", ids: ["post-matric-scholarship", "apy"] },
];

export function SchemeComparison() {
  const searchParams = useSearchParams();
  const initialIds = useMemo(
    () => parseCompareIds(searchParams.get("ids")),
    [searchParams],
  );
  const [selectedIds, setSelectedIds] = useState<string[]>(initialIds);

  const selectedSchemes = useMemo(
    () => resolveComparedSchemes(selectedIds),
    [selectedIds],
  );

  const commonDocs = useMemo(
    () => sharedDocuments(selectedSchemes),
    [selectedSchemes],
  );

  function toggleScheme(id: string) {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= MAX_COMPARE_SCHEMES) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  }

  return (
    <div className="space-y-8">
      <section className="sheet no-print p-5 sm:p-6" aria-labelledby="picker-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="picker-heading"
              className="font-display text-xl font-semibold text-ink"
            >
              Choose schemes to compare
            </h2>
            <p className="mt-1 text-[12.5px] text-ink-soft">
              Select up to {MAX_COMPARE_SCHEMES} schemes side-by-side.{" "}
              {selectedIds.length} of {MAX_COMPARE_SCHEMES} selected.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSelectedIds(preset.ids)}
                className="btn btn-secondary min-h-9 px-3 py-1.5 text-[12px]"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <fieldset className="mt-4">
          <legend className="sr-only">Central schemes</legend>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {SCHEMES.map((scheme) => {
              const checked = selectedIds.includes(scheme.id);
              return (
                <label
                  key={scheme.id}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-[4px] border p-3 text-left transition-colors ${
                    checked
                      ? "border-forest bg-mint"
                      : "border-line bg-sheet hover:border-line-strong"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleScheme(scheme.id)}
                    className="mt-1 size-4 accent-forest"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-forest">
                      {scheme.category}
                    </span>
                    <span className="block text-[13px] font-semibold leading-snug text-ink">
                      {scheme.name}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </section>

      {selectedSchemes.length === 0 ? (
        <div className="sheet p-6 text-center text-[13.5px] text-ink-soft">
          Select at least one scheme above to view its details.
        </div>
      ) : (
        <>
          {commonDocs.length > 0 ? (
            <section
              className="border-l-2 border-forest bg-mint/55 px-4 py-3.5"
              aria-label="Shared documents"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-forest">
                Documents shared across your selection
              </p>
              <p className="mt-1 text-[13px] text-ink">
                Keeping{" "}
                <strong className="font-semibold">
                  {commonDocs.join(", ")}
                </strong>{" "}
                ready covers multiple selected schemes at once.
              </p>
            </section>
          ) : null}

          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <p className="text-[12.5px] text-ink-soft">
              Comparing {selectedSchemes.length} scheme
              {selectedSchemes.length === 1 ? "" : "s"} side by side.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn btn-secondary min-h-9 px-3 py-1.5 text-[12px]"
            >
              <PrinterIcon className="size-3.5" />
              Print comparison
            </button>
          </div>

          <div className="sheet overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-folder/45">
                  <th
                    scope="col"
                    className="w-40 p-4 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-soft"
                  >
                    Dimension
                  </th>
                  {selectedSchemes.map((scheme) => (
                    <th
                      key={scheme.id}
                      scope="col"
                      className="border-l border-line p-4 align-top"
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-forest">
                        {scheme.category}
                      </span>
                      <span className="mt-1 block font-display text-lg font-semibold leading-tight text-ink">
                        {scheme.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[13px] leading-6">
                <tr>
                  <th
                    scope="row"
                    className="bg-paper/45 p-4 align-top font-semibold text-ink"
                  >
                    Headline benefit
                  </th>
                  {selectedSchemes.map((scheme) => (
                    <td
                      key={scheme.id}
                      className="border-l border-line p-4 align-top font-semibold text-ink"
                    >
                      {scheme.benefit}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="bg-paper/45 p-4 align-top font-semibold text-ink"
                  >
                    Summary
                  </th>
                  {selectedSchemes.map((scheme) => (
                    <td
                      key={scheme.id}
                      className="border-l border-line p-4 align-top text-ink-soft"
                    >
                      {scheme.summary}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="bg-paper/45 p-4 align-top font-semibold text-ink"
                  >
                    Key checks
                  </th>
                  {selectedSchemes.map((scheme) => (
                    <td
                      key={scheme.id}
                      className="border-l border-line p-4 align-top text-ink-soft"
                    >
                      {scheme.checks.length > 0 ? (
                        <ul className="space-y-1">
                          {scheme.checks.map((c) => (
                            <li key={c.id} className="capitalize">
                              - {c.id.replaceAll("-", " ")}
                              {c.severity === "soft" ? " (review)" : ""}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span>Manual list verification (SECC / state list)</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="bg-paper/45 p-4 align-top font-semibold text-ink"
                  >
                    Documents required
                  </th>
                  {selectedSchemes.map((scheme) => (
                    <td
                      key={scheme.id}
                      className="border-l border-line p-4 align-top text-ink-soft"
                    >
                      <ul className="space-y-1">
                        {scheme.documents.map((doc) => (
                          <li key={doc}>- {doc}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="bg-paper/45 p-4 align-top font-semibold text-ink"
                  >
                    Notes & limits
                  </th>
                  {selectedSchemes.map((scheme) => (
                    <td
                      key={scheme.id}
                      className="border-l border-line p-4 align-top text-ink-soft"
                    >
                      {scheme.notes && scheme.notes.length > 0 ? (
                        <ul className="space-y-1">
                          {scheme.notes.map((note) => (
                            <li key={note}>- {note}</li>
                          ))}
                        </ul>
                      ) : (
                        <span>-</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr className="no-print">
                  <th
                    scope="row"
                    className="bg-paper/45 p-4 align-top font-semibold text-ink"
                  >
                    Links
                  </th>
                  {selectedSchemes.map((scheme) => (
                    <td
                      key={scheme.id}
                      className="border-l border-line p-4 align-top"
                    >
                      <div className="flex flex-col gap-2">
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
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
