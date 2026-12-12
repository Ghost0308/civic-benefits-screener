# Security Policy

## Supported version

Adhikar `civic-benefits-screener` is version `0.1.0` in this repository. Security
fixes are applied on the `main` branch and released as patch versions.

## What Adhikar handles

Adhikar is a client-side benefits assessment. The only values stored or referenced by the
screener are:

- age (single integer)
- gender (one of a small fixed set)
- household area (rural or urban)
- social category (one of a fixed set or prefer-not-to-say)
- annual household income (or an explicit unknown flag)
- a small set of household booleans used by scheme checks

It does not collect, validate, or transmit Aadhaar numbers, PAN numbers, ration-card numbers,
bank-account numbers, names, addresses, or any other identifying or health data.

## Threat model and mitigations

| Threat | Mitigation |
|---|---|
| Stored or transmitted answer data | No persistence, no cookies beyond the framework, no analytics, no network calls carrying answers, no local storage writes |
| Cross-site scripting | React escapes all interpolated text; numeric and fixed-choice validation before evaluation; CSP with `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'` |
| Clickjacking | `X-Frame-Options: DENY` and `frame-ancestors 'none'` |
| MIME / content sniffing | `X-Content-Type-Options: nosniff` |
| Third-party leakage | `Referrer-Policy: no-referrer`, `Permissions-Policy` disables sensors, camera, microphone, geolocation, payment, USB, and interest cohort |
| Supply chain | Lockfile committed, `npm audit --audit-level=high`, dependency review in CI, no secrets in repository |
| Data exfiltration | No third-party scripts, no tracking, no external font hosts, no analytics endpoints, no image or media sources |
| Open redirects / untrusted links | Official scheme URLs are fixed constants and open with `rel="noopener noreferrer"` |

The CSP currently allows `'unsafe-inline'` for scripts and styles because the Next.js runtime
injects bootstrap scripts into a static page. The app renders no user-generated HTML, and the
remaining vectors are covered by the injection tests in `src/lib/security.test.ts` and the
automated axe/privacy scans. Moving to nonce-based CSP is on the backlog for a follow-up release.

## Out of scope

- Compromise of the user's own device or browser profile.
- Vulnerabilities in third-party official portals used by applicants.
- Client-side behaviour under hostile browser extensions.

## Reporting a vulnerability

Please don't open a public issue for a security problem. Once the repository is public, report it
privately through GitHub instead:

https://github.com/Ghost0308/civic-benefits-screener/security/advisories/new

That's the same as opening the **Security** tab and clicking **Report a vulnerability**. Only you
and the maintainer can see the report. I'll reply within 7 days, and if the report checks out I'll
aim to ship a fix within 90 days, usually much sooner, and credit you if you'd like that.

## Verification commands

```bash
npm run audit
npm test
npm run lint
npm run typecheck
npm run build
npm run qa:responsive
```
