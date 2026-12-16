# QA report

Tested on 16 December 2026 on a Windows 11 PC, with the production build on `localhost` and Google Chrome. The live address was not tested, because the site is not deployed.

## Result

The build and all automated tests pass. Two checks stay open until the site is live: Lighthouse on the real address, and one real message from the contact form.

## Build and tests

| Check | Result |
|---|---|
| TypeScript | 0 errors |
| ESLint | 0 errors |
| `next build` | Pass |
| Unit tests | 9 of 9 pass |
| Browser tests (Playwright) | 103 of 103 pass |
| `npm audit` | 0 known vulnerabilities |

## What the browser tests cover

- **Pages:** all 16 pages return 200, with one `h1`, no console errors and no broken images. Titles, descriptions and canonical links are different on each page.
- **Links:** every internal link and page anchor works, and each contact link has a valid topic. Unknown addresses return 404.
- **Screen sizes:** no sideways scroll at 360, 390, 430, 768, 1024 and 1440 px wide, or at 844 x 390 (phone on its side).
- **Accessibility:** axe finds no WCAG 2.2 A or AA problem on any page at 390 and 1440 px. The skip link, mobile menu and questions work with a keyboard.
- **Plan finder:** correct plan at each staff limit. It refuses 0, negative and part numbers.
- **Contact form:** input errors, success, email service failure, missing email settings, lost connection, robot filter, and the limit of 5 messages in 10 minutes. A mock mail server took the place of Resend.
- **Other:** sitemap, robots file, security headers and a list of claims that the site must not make.

## Checks by hand

- Every page was viewed on a phone width and a desktop width.
- At 320 px wide, all 12 page layouts fit. This is the same width as 400% zoom on a 1280 px screen.
- With JavaScript off, the content stays readable (6 pages checked). The contact form does not work without JavaScript. It says so, and the page shows the email and phone.
- The browser files contain no API key and no secret name.

## Lighthouse

Version 12.8.2, on `localhost`. The run was before the last small changes: the "needs JavaScript" message in the contact form, and a few text changes.

| Page | Phone performance | Largest content on phone | Desktop performance | Accessibility, best practices, SEO |
|---|---|---|---|---|
| `/` | 89 | 3.7 s | 100 | 100, 100, 100 |
| `/features/payroll` | 96 | 2.7 s | 100 | 100, 100, 100 |
| `/pricing` | 94 | 2.8 s | 100 | 100, 100, 100 |
| `/contact` | 96 | 2.6 s | 100 | 100, 100, 100 |

Nothing moves while the page loads (layout shift 0). Blocking time on a phone is 90 to 140 ms.

**Missed target:** the home page scores 89 on a phone, and the target was 90. On all four pages, the largest content appears later than Google's "good" limit of 2.5 s. Lighthouse simulates a slow phone, so measure again on the live address.

## Independent review

Five reviewers checked claims, security, usability, policies, and documents with tests. Five other reviewers checked their findings. They confirmed 60 of 61 findings.

- 47 were faults in the website, its tests or its documents. All are fixed.
- 13 need a fact or a decision from the owner. They are in [FINAL_IMPLEMENTATION_REPORT.md](../research/FINAL_IMPLEMENTATION_REPORT.md), under "What the owner must do".

Two more reviewers then checked the final reports. They found 15 faults, such as a stale document and a wrong count. All are fixed.

## Not tested

- The live address, HTTPS and DNS
- A real email through Resend
- Safari, Firefox and a real phone
- A screen reader
- The Android app and its payment server. Their code was read, but their tests were not run
- The policies, by a lawyer
