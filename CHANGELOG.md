# Changelog

All notable changes to Adhikar are documented here.

## Unreleased

### Changed

- Bigger text where people actually read. Body copy on the home page, the results and the scheme pages was 12.5 to 13.5px, which is small for the people Adhikar is for on a phone. It's now 15 to 17px.
- Every section on the home page shows straight away. They used to fade in as you scrolled, so anything that didn't scroll (print, a quick skim, a slow phone) could see blank space, and the hero file no longer tilts under the mouse.
- Took out the small capital labels above each heading, the 01, 02, 03 numbers on things that aren't steps (the privacy points, the FAQ, the scheme list and each result card), and the dot-separated taglines. The three steps of the check keep their numbers.
- Scheme names on the home page link to their pages.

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

- CI pins every action to a commit SHA, runs with read-only permissions, installs with
  `--ignore-scripts`, enforces the coverage thresholds, and tests on Node 22 and 24.
- Added gitleaks secret scanning, zizmor workflow checks, `npm audit` plus signature checks,
  Dependabot with a 7 day cooldown, and CodeQL and Scorecard jobs that start once the repo is public.
- Fixed a low-severity `minimatch` advisory through the lockfile.
- Added an MIT license and a direct private reporting link in `SECURITY.md`.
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
