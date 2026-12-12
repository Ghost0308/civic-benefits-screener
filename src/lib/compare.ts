import { SCHEMES, getScheme } from "./schemes";
import type { Scheme } from "./types";

export const DEFAULT_COMPARE_IDS = ["pm-kisan", "pm-jay", "ujjwala"] as const;
export const MAX_COMPARE_SCHEMES = 4;

/**
 * Parse a comma-separated list of scheme IDs into valid, unique scheme IDs.
 * Falls back to a default set when no valid IDs are provided.
 */
export function parseCompareIds(
  raw: string | null | undefined,
  max = MAX_COMPARE_SCHEMES,
): string[] {
  if (!raw) {
    return [...DEFAULT_COMPARE_IDS];
  }

  const valid = new Set<string>();
  for (const part of raw.split(",")) {
    const id = part.trim().toLowerCase();
    if (!id) continue;
    if (getScheme(id)) {
      valid.add(id);
      if (valid.size >= max) break;
    }
  }

  return valid.size > 0 ? Array.from(valid) : [...DEFAULT_COMPARE_IDS];
}

export function resolveComparedSchemes(ids: string[]): Scheme[] {
  return ids
    .map((id) => getScheme(id))
    .filter((scheme): scheme is Scheme => Boolean(scheme));
}

/**
 * Find document names that appear across two or more of the selected schemes,
 * using case-insensitive substring grouping for common credentials like Aadhaar.
 */
export function sharedDocuments(schemes: Scheme[]): string[] {
  if (schemes.length < 2) return [];

  const buckets = new Map<string, { label: string; count: number }>();

  for (const scheme of schemes) {
    const seenInScheme = new Set<string>();
    for (const doc of scheme.documents) {
      const lower = doc.toLowerCase();
      let key = lower;
      let label = doc;
      if (lower.includes("aadhaar")) {
        key = "aadhaar";
        label = "Aadhaar card";
      } else if (lower.includes("bank") || lower.includes("post office")) {
        key = "bank";
        label = "Bank or post office account";
      } else if (lower.includes("ration")) {
        key = "ration";
        label = "Ration card";
      }
      if (!seenInScheme.has(key)) {
        seenInScheme.add(key);
        const existing = buckets.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          buckets.set(key, { label, count: 1 });
        }
      }
    }
  }

  return Array.from(buckets.values())
    .filter((entry) => entry.count >= 2)
    .map((entry) => entry.label);
}

export function allSchemesCount(): number {
  return SCHEMES.length;
}
