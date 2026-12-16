# Tasks: SalarySaathi marketing website

The lead ticks a task only after checking it. A file that exists is not enough. The owner asked for the work to be completed without stopping at the approval gates.

IDs in brackets point to `spec.md`.

## 1. Research and documents

- [x] T01 Android audit, feature traceability and competitor research are in `research/`
- [x] T02 Strategy, information architecture, sitemap, design system, asset inventory and decisions are in `research/`
- [x] T03 Spec, plan and tasks agree with the built site

## 2. Shared base

- [x] T04 Facts, plans and features in `src/lib/` match the Android app (R1, R2)
- [x] T05 Tokens and shared components
- [x] T06 Header, mobile menu, footer and skip link (R11)
- [x] T07 App screens, icons and link preview image
- [x] T08 Not-found and error pages
- [x] T09 Sitemap and robots file (S1)

## 3. Pages

- [x] T10 Home (story 1)
- [x] T11 Features overview
- [x] T12 Five feature pages with their limits (R5)
- [x] T13 Pricing, with "not on sale yet" for paid plans (R3)
- [x] T14 Help (story 5)
- [x] T15 About (R6)
- [x] T16 Contact page with the access topic (R4)
- [x] T17 Contact server action: checks, bot filter, honest result (R7, R8)
- [x] T18 Privacy policy
- [x] T19 Terms and conditions
- [x] T20 Refunds and cancellation
- [x] T21 Delivery of service
- [x] T22 Delete your data (R9)

## 4. Checks

- [x] T23 The source on E matches the repo on C
- [x] T24 TypeScript, lint and build pass (S5)
- [x] T25 All 16 pages return 200, and an unknown URL returns 404 (S1)
- [x] T26 No broken internal links (S2)
- [x] T27 axe finds no serious or critical problem on phone and desktop (S3)
- [x] T28 No sideways scroll at 360px (S4)
- [x] T29 One `h1`, unique title, description and canonical on each page (S7, R10)
- [x] T30 Plan limits are right at 5, 6, 10, 11, 75 and 76 staff
- [x] T31 Form: bad input, no key, service error and success (R7, R8)
- [x] T32 Keyboard, 200% zoom and JavaScript off (R11, R12)
- [x] T33 Claim review of every page against `FEATURE_TRACEABILITY.md` section 2 (S6)
- [x] T34 Visual review of every page on phone and desktop
- [x] T35 Independent code review, with findings fixed
- [x] T36 Unused assets removed, "used on" column in the asset inventory is current

## 5. Handover

- [x] T37 README explains how to run and check, names the environment variables and links the deployment guide
- [x] T38 Owner has the list of missing facts and launch steps
- [ ] T39 Lighthouse on the production host (S9)
- [ ] T40 One real form message reaches the inbox (S10)
