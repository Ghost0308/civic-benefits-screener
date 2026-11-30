# Adhikar - Check the benefits your household may qualify for

Adhikar is a private, independent benefits check for Indian households. It applies the published
rules of seven central government benefit schemes to a short, honest questionnaire and returns a
plain-language shortlist with what to claim, what to verify, and what to carry.

## The problem

Families that qualify for government benefits often cannot tell which schemes they should
attempt, or whether they should attempt any. Official portals are scattered, eligibility depends
on context that a phone survey cannot resolve (land records, ration eligibility lists, SECC data,
pension registry state), and every question an applicant has to answer sits behind a different
website with no shared flow.

A short answer cannot be enough for honest benefit decisions, so Adhikar separates three honest
answers: **likely**, **worth checking**, and **probably not a match**. That third category is the
product: the app refuses to fake a yes and instead tells people which edges need an official check.

## Who it is for

- Households that may be missing entitlements they already belong to.
- Family members who help someone else apply (caregivers, elders, children).
- Field coordinators who run Common Service Centre or gram panchayat sessions.

## Features

- Three-step assessment: about the household, household facts, work and study context.
- Fourteen questions maximum, with "Not sure" treated as a verification flag rather than a wrong
  answer.
- Results grouped by status with reasons, document checklists, official portal links, and a
  print-friendly assessment.
- Case-file rail that keeps a live summary of what has been answered.
- No accounts, no cookies, no analytics, no identity numbers, no persistence.

## Stack

- Next.js 16.4.6 (App Router, Turbopack, Cache Components, Partial Prefetching)
- React 19.3
- TypeScript
- Tailwind CSS 4
- Vitest 5, React Testing Library, V8 coverage

## Getting started

```bash
npm install
npm run dev
```

The development server runs on port `4310` (port `3000` is reserved for another local tool).

## Quality gates

```bash
npm run lint
npm run typecheck
npm test
npm run test:coverage
npm run audit
npm run build
npm run qa:responsive
```

Coverage targets: 85 percent statements and lines, 80 percent branches, 85 percent functions.

## Privacy and security

See [SECURITY.md](./SECURITY.md). The assessment never sends answers anywhere, never persists them,
and never asks for identity numbers.

## Deployment shape

Static-first: landing, methodology, and screener are static client components and are prerendered
as static pages.

## Roadmap

See [docs/BACKLOG.md](./docs/BACKLOG.md).
