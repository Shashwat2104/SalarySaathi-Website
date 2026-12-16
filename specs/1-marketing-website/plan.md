# Plan: SalarySaathi marketing website

Spec: `spec.md`. Reasons for the choices: `research/DECISIONS.md`. The owner asked for the work to be completed without stopping at the approval gates.

## Stack

- Next.js 16.5.2 (App Router, `cacheComponents` on), React 19.3.1, TypeScript, Tailwind CSS 4.3.3.
- Playwright and axe for checks. No other packages.
- This Next.js version can differ from older guides. Read the docs in `node_modules/next/dist/docs/` before using an API.

## Structure

| Path | Job |
|---|---|
| `src/lib/site.ts` | Business facts, main button, navigation |
| `src/lib/plans.ts` | Plans and the staff-limit rule |
| `src/lib/features.ts` | Feature claims and limits |
| `src/components/ui.tsx` | Shared layout and controls |
| `src/app/globals.css` | Design tokens |
| `src/app/**/page.tsx` | One file per page. `features/[slug]` serves all five feature pages. |
| `public/app/` | App screens |

Server Components are the default. Client code is only for the mobile menu, the contact form and small tools such as the plan finder.

## Contact flow

1. The visitor sends the form to a server action. A small browser function catches a lost connection, so the typed text stays. The form therefore needs JavaScript.
2. The server checks and trims the input and rejects bot messages (hidden field) and more than 5 messages in 10 minutes from one connection.
3. The server calls the Resend API. It needs `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`. `RESEND_API_URL` is optional and lets a test use a fake service.
4. The page shows "sent" only if the service accepts the message. Otherwise it shows an error with the phone number and email address.

Do not write message content or personal data to the logs.

## Work order

1. Shared base: facts, tokens, components, header, footer and images.
2. Pages, in parallel lanes. Each lane owns its own files.
3. Join the work: links, metadata, sitemap and copy review.
4. Checks on drive E.
5. Review by someone who did not write the code, then fixes.
6. Handover to the owner.

## Checks

| Check | Covers |
|---|---|
| TypeScript, ESLint, `next build` | S5 |
| Browser test: every sitemap URL, links, titles, `h1` | S1, S2, S7, S8, R10 |
| axe on every page at phone and desktop size | S3, R11 |
| Page width test at 360px | S4 |
| `planForStaff` at 5, 6, 10, 11, 75 and 76 | R2, edge cases |
| Form test: bad input, no key, service error, success with a fake service | R7, R8 |
| Manual claim review | S6, R1, R3 to R6, R9 |
| Keyboard, 200% zoom, JavaScript off | R11, R12 |

The source is on C. Copy it to `E:/SalarySaathi-Website-build/site` before each run. The PC has little free memory, so run one job at a time.

## Risks

| Risk | Action |
|---|---|
| A page claims something the app does not do | Manual claim review, and shared text from `features.ts` |
| Form messages are lost because no key is set | Show an error with phone and email. Put the key in the launch list. |
| Policies do not match the law or the real process | The owner, and a lawyer if possible, must read them. They are drafts. |
| Razorpay rejects the site because there is no legal name | The owner gives the name. Set `legalName`. |
| Google Play rejects the app because there is no in-app deletion | Tell the owner. The fix is in the Android app. |
| The build copy is out of date | Compare `src/` before the final build |

## Launch steps for the owner

1. Give the legal name. Read and accept the policies.
2. Choose the host and set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL`. Resend must accept the sender address.
3. Point the domain in `site.url` to the host.
4. Send a real test message through the form.
5. When the Play listing is public, set `playStoreUrl`.
6. When live payments pass a real test, set `paidPlansOnSale` to true. Then read the pricing, terms and refund pages again.
