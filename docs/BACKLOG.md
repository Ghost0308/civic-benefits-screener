# Adhikar Backlog

## Product backlog

1. Scheme dossier pages at `/schemes/[id]`.
   - Why: applicants need criteria, benefit amounts, documents, and official URLs without reading
     source copy.
   - **Shipped:** static dossiers generated from the scheme catalogue with official source links
     and manual verification notes.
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
5. Surface scheme dossier links from the results records (`Full dossier` action).

## Security backlog

1. Dependency upgrade budget after the first production release.
2. Periodic `npm audit` and CI security scans.
3. Manual privacy review of any new analytics or persistence code.

## QA backlog

1. Document the manual persona matrix used for final QA.
2. Capture production build smoke tests (`npm run build` + `npm start`).
3. Run the live browser QA again after every public-facing change.

## Shipped

- Landing page, methodology, three-step screener, results, print/reset, custom 404, app icon.
- Live "On file" case-file side rail with section navigation actions and privacy note.
- Error summary in visual field order with focus management.
- Accessibility fixes: fieldset legends, error associations, contrast tokens, home link names.
- Security headers, CSP, privacy and security tests, SECURITY.md, `.env.example`.
- Browser QA automation: `npm run qa:responsive`.
- Static scheme dossier pages at `/schemes/[id]` with full dossier actions in results.
- Side-by-side scheme comparison at `/compare` with result-card selection and shared-document checklist.
- Print summary checklist table on assessment results.
- Runbook at `docs/STEPS.md`.
