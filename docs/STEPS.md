# Adhikar Operations Runbook

This is the runbook for the civic benefits screener at
`D:\RealWorldProjects\civic-benefits-screener`.

## Commands

```bash
npm install
npm run dev        # http://localhost:4310
npm run build      # production build, static routes
npm run start      # serve the production build on 4310
npm run lint
npm run typecheck
npm test
npm run test:coverage
npm run audit
npm run qa:responsive
```

The development server runs on port `4310`. Port `3000` is reserved for another local
tool (Open WebUI) and is never used here.

## Quality gates

Run all of the following before any local commit:

1. `npm run lint`
2. `npm run typecheck`
3. `npm test`
4. `npm run test:coverage`
5. `npm run audit`
6. `npm run build`

The build must produce static routes only:

- `/`
- `/methodology`
- `/screener`
- `/schemes/[id]` (static per-scheme dossiers)
- `/_not-found`

## Browser QA automation

`npm run qa:responsive` starts from the running dev server (override with
`QA_BASE_URL`) and drives a real Chromium instance through:

- Landing, screener, methodology, and 404 routes on mobile (390px) and desktop (1440px).
- Full screener flow on both viewports (axe scan before and after the flow).
- Axe WCAG2A/WCAG2AA/WCAG21AA checks, console error capture, external network host
  allow-list, horizontal overflow detection, and browser storage checks.

Artifacts land in `qa-artifacts/screenshots/`.

## Security and privacy checks

- `src/lib/security.test.ts` holds the privacy and security invariants.
- Headers: CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: no-referrer`, `Permissions-Policy`, HSTS in `next.config.ts`.
- No analytics, no third-party scripts, no cookies set by the app, no storage writes.

## Release checklist

- [ ] All quality gates green.
- [ ] Browser QA scan passed with no serious or critical axe findings.
- [ ] Live QA on the running server (landing, screener, results, print, reset, keyboard).
- [ ] Security headers verified on the served responses.
- [ ] Update `CHANGELOG.md`.
- [ ] Update `docs/BACKLOG.md`.
- [ ] Commit on a feature branch, merge to `main`, open the PR.

## Deployment

Static-first: landing, methodology, screener, and scheme dossiers are static client
components prerendered as static pages. No server runtime is required at rest.

## Local-only status

Adhikar is in local-only development. Nothing has been pushed to a remote
repository and no pull request has been opened. Pushing requires explicit user
approval after local QA evidence is reviewed.
