# Adhikar Backlog

## Product backlog

1. Scheme dossier pages at `/schemes/[id]`.
   - Why: applicants need criteria, benefit amounts, documents, and official URLs without reading
     source copy.
2. Print dossier redesign.
   - Why: the assessment printout should include a cover sheet, checklist, and official source table.
3. Multilingual and regional-language shell.
   - Why: trust and comprehension depend on language, not only layout.
4. State and union-territory schemes.
   - Why: many central schemes are complemented by state schemes.
5. Household member scale.
   - Why: income, schooling, and care context may apply to more than one person.

## Engineering backlog

1. Move CSP from `'unsafe-inline'` to nonce-based delivery without losing static rendering.
2. Add end-to-end tests for the full keyboard-only journey.
3. Add visual regression snapshots for landing and screener.
4. Add Lighthouse CI assertions for accessibility and SEO.

## Security backlog

1. Dependency upgrade budget after the first production release.
2. Periodic `npm audit` and CI security scans.
3. Manual privacy review of any new analytics or persistence code.

## QA backlog

1. Document the manual persona matrix used for final QA.
2. Capture production build smoke tests (`npm run build` + `npm start`).
3. Run the live browser QA again after every public-facing change.
