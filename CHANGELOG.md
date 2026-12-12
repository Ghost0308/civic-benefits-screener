# Changelog

All notable changes to Adhikar are documented here.

## Unreleased

### Added

- Side-by-side scheme comparison page at `/compare` with presets, shared-document summary, print view, and result-card selection checkboxes (`Compare selected`).
- Print-only summary checklist table at the top of assessment results.
- Live "On file" case-file summary in a sticky side rail on the desktop eligibility check.
- Side rail now owns the section navigation actions (`Continue`, `Back`) and carries the privacy
  note, replacing the overlapping sticky action bar that covered the first household question.
- Case file summary lists age, gender, category, location, income, and main work as they are
  answered.
- Security policy document, security invariant tests, and an npm audit script.

### Fixed

- Error summary now lists questions in field order (age, category, gender, area, ...).
- Radio group legends are now direct children of the fieldset, giving groups an accessible name.
- Number inputs now link error descriptions to the input via `aria-describedby`.
- Production dev port is `4310` so local port `3000` stays free for Open WebUI.

### Security

- Added content security policy, frame protection, nosniff, referrer policy, permissions
  policy, and HSTS headers through `next.config.ts`.
- Documented the threat model and data minimisation posture.

### QA

- Extended the component suite for the case-file rail and error ordering.
- Added browser-based responsive and accessibility scan (axe, console, network, overflow,
  storage) via `npm run qa:responsive`.

## 0.1.0

- First complete public release candidate: landing page, methodology, three-step screener, results,
  print/reset, and full automated suite.
