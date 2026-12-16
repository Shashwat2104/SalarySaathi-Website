# Spec: SalarySaathi marketing website

Date: 16 December 2026. Status: built and tested on localhost, not deployed. S9 and S10 are open. Results: `docs/QA_REPORT.md`.

**Approval note.** The owner asked for the work to be completed without stopping at the approval gates. The spec, plan and tasks were therefore not approved one by one. The owner can still change anything here.

## Goal

A business owner can understand what the app does, what it costs and what it does not do, and can then ask for the app. The site also holds the policy and contact pages that Razorpay and Google Play reviewers look for.

## Users

| User | Needs |
|---|---|
| Owner of a small business | See what the app does, its limits and its price. Ask for the app. |
| Manager or staff member | Learn how to sign in, join a company and check in |
| Current user | Get help, or ask for data deletion |
| Payment or store reviewer | Find policies, prices and contact details |

## Stories

1. As an owner, I can tell from the first screen on my phone what the app does and who it is for.
2. As an owner, I can see which plan fits my number of active staff.
3. As an owner, I can see the limits of a feature before I ask for the app.
4. As an owner, I can send one short form and know if it was sent.
5. As a staff member, I can learn how to join with an invite code.
6. As a user, I can find out how to ask for my data to be deleted without signing in.

## In scope

- The 16 pages in `research/WEBSITE_SITEMAP.md`.
- One contact form that sends an email to the owner.
- Page metadata, XML sitemap, robots file, icons and a link preview image.
- Automated checks for pages, links, accessibility and the form.

## Out of scope

- Web sign-in, web checkout, webhooks and a customer dashboard.
- Any change to the Android app or its payment server.
- Blog, free tools, comparison pages, other languages, analytics, chat and newsletter.
- Domain, DNS and hosting accounts. The owner controls them.

## Requirements

| ID | Requirement |
|---|---|
| R1 | Every product claim has evidence in `FEATURE_TRACEABILITY.md` section 1 and breaks no rule in section 2. |
| R2 | Plan names, prices and limits come from `src/lib/plans.ts`. |
| R3 | While `paidPlansOnSale` is false, `/pricing` says that paid plans are not on sale yet, and no page offers a way to pay. |
| R4 | The main button comes from `primaryCta`. No page shows a Play Store badge or link before `playStoreUrl` is set. |
| R5 | Each feature page shows its limits ("Good to know"). |
| R6 | No page invents a legal name. Policies use `operatorName`. |
| R7 | The form checks its input on the server, shows errors beside the fields, and keeps what the visitor typed. |
| R8 | The form says "sent" only after the email service accepts the message. If not, it shows the phone number and email address. |
| R9 | `/delete-data` can be read without signing in. It names the app, the steps, and what data is deleted or kept. |
| R10 | Each page has one `h1`, a unique title, a description and a canonical URL. |
| R11 | The site meets WCAG 2.2 AA and works with a keyboard. |
| R12 | Content, navigation links and FAQs work without JavaScript. The contact form needs it, and says so when it is off. |

## Edge cases

| Case | Expected result |
|---|---|
| `playStoreUrl` is null | Main buttons say "Request the app" and go to the contact form |
| `legalName` is null | Policies use "SalarySaathi". The site does not claim a registered company. |
| 5, 6, 10, 11, 75 and 76 active staff | Free, Starter, Starter, Business, Business, contact us |
| Email service fails or is not configured | Clear error with phone and email. Typed text stays. |
| Empty, too long or malformed form input | Error beside the field. Nothing is sent. |
| Bot fills the form | Not delivered. No puzzle for real people. |
| More than 5 messages in 10 minutes from one connection | Error that asks the visitor to wait. Nothing is sent. |
| Form is sent twice | The button is disabled while sending |
| `/contact?topic=` has an unknown value | Normal contact form, no error |
| Unknown URL or feature slug | Not-found page with status 404 |
| 360px screen, or text zoomed to 200% | No sideways page scroll. No text is cut off. |
| Reduced motion is on | No animation |

## Success criteria

Measured on the production build, unless the row says otherwise.

| ID | Measure | Target |
|---|---|---|
| S1 | Pages in the sitemap that return 200 | 16 of 16 |
| S2 | Broken internal links | 0 |
| S3 | Serious or critical axe violations, all pages, phone and desktop | 0 |
| S4 | Pages with sideways scroll at 360px | 0 |
| S5 | Type, lint and build errors | 0 |
| S6 | Claims that break `FEATURE_TRACEABILITY.md` section 2 | 0, by manual review |
| S7 | Duplicate page titles or missing descriptions | 0 |
| S8 | A visitor reaches the request form from any page | 1 click on desktop, 2 on a phone |
| S9 | Lighthouse mobile scores on `/` and `/pricing` | 90 or more in each category |
| S10 | One real form message reaches the owner's inbox | Yes, after the email keys are set |

S9 and S10 need a machine with free memory and the production host. They may stay open at handover. If so, say it.

## Open questions for the owner

1. What is the legal or trade name?
2. When will the Google Play listing be public?
3. When will live payments be ready?
4. Who answers data deletion requests, and how? The app has no in-app deletion and the audit log cannot be deleted from the app.
5. Is the selfie cleanup job live?
