# Product strategy for the website

Sources: `ANDROID_PRODUCT_AUDIT.md` (what the app does), `FEATURE_TRACEABILITY.md` (what we may claim), `COMPETITIVE_ANALYSIS.md` (one competitor, salarybox.in, public pages only). No customer interviews or analytics exist. Lines marked **Inference** are our judgement, not evidence.

## Positioning

SalarySaathi is an Android app for small businesses in India. The owner marks or approves attendance, tracks advances and expenses, runs monthly payroll, and shares PDF payslips.

One idea to remember: **approved days, advances and expenses all end in one salary figure that the owner can explain.**

## Target customers

| Customer | Fit | Evidence |
|---|---|---|
| Owner of a shop, workshop or small site with 1 to 10 staff | Main | Free covers 5 active staff, Starter covers 10. The app supports daily and monthly pay. |
| Owner with managers and up to 75 staff | Second | Business covers 75. Managers approve attendance, claims and draft salaries for other staff. |
| Staff member who was asked to join | Uses `/help` | Staff join with an invite code and a Google account. |

**Inference:** the owner is busy, uses a phone more than a computer, and may not read English as a first language. This is why the copy is short and the design starts at 360px.

Poor fit today. The site must let these people find out early:

- Businesses that need ESI, TDS, professional tax or return filing.
- Businesses that need geofencing, face matching or a biometric device.
- Teams on iPhone, or staff without a Google account.
- Owners who want the app to send salary money.
- Teams of more than 75 active staff. They can contact us. No larger plan is on sale.

## Problems and answers

The problems are **inference** from what the app was built to do. The answers are in the app.

| Problem | Answer in the app |
|---|---|
| Nobody agrees on who worked which day | Selfie and location check-in, then approval. Or the owner marks the day. |
| An advance is forgotten at salary time | Each advance has a balance and a recovery method. Payroll applies it. |
| Expense bills get lost | Claim with an optional receipt photo, then two-step approval. |
| Staff ask how the salary was worked out | A breakdown for each person and a PDF payslip. |
| A paid month has a mistake | The paid salary is locked. A correction with a reason goes into the next payroll. |

## Differentiators

"Observed" means the competitor research read it on salarybox.in on 16 December 2026. It covers one competitor and only some pages. Do not turn this table into public comparison claims.

| Topic | Observed on the competitor site | SalarySaathi | Confidence |
|---|---|---|---|
| Price shape | Base fee, per-user fee and add-ons. No estimator seen. | One flat monthly price per plan with a staff limit | Observed. That owners find this simpler is inference. |
| Ways to start | Phone-number form for a 7-day trial | Free plan for up to 5 active staff, no trial period | Observed |
| Scope | Many modules, hardware and AI add-ons | One job: attendance to payslip | Observed. That a small shop prefers this is inference. |
| Product pages | Feature blocks shown twice. No FAQ, proof or pricing. | Real screens, steps and stated limits on each page | Observed |
| Contact | Three overlapping forms | One form | Observed |

The competitor lists more than we have: statutory payroll, location tracking, shifts, devices and online payouts. We do not compete on feature count and the site must not suggest it.

## Conversions

1. **Primary today: request the app.** The button is "Request the app" and goes to `/contact?topic=access`. There is no Play Store link yet.
2. **Primary later: install from Google Play.** Set `playStoreUrl` in `src/lib/site.ts`. Every main button changes to "Get the Android app".
3. **Secondary:** read pricing, read a feature page, contact by form, phone or email.
4. **Support:** staff and owners find an answer in `/help`.

Paid plans are shown with prices, but they are not on sale. Payments run on Razorpay test keys only. `paidPlansOnSale` controls the wording.

## Trust signals

Use only these. Each is true and can be checked:

- Real app screens with demo data.
- Published prices and staff limits that match the app.
- Stated limits on every feature page.
- A phone number, an email address and a town.
- Plain policies, including how to ask for data deletion.
- After a plan ends, the app applies Free limits and keeps all data.

Do not use testimonials, customer counts, ratings, client logos, security badges, compliance claims, countdowns or reply-time promises. We have no evidence for them.

## How we will know it works

There is no analytics tool and none is planned in this release. The first measure is the number of access requests that reach the inbox. After the Play listing is live, use Play Console install data.

## Owner decisions that block growth

1. Legal or trade name, exactly as on the PAN or bank account.
2. Google Play listing URL.
3. Live Razorpay payments, tested end to end. Also check Google Play billing rules for plans sold inside the app.
4. An in-app way to delete an account. Google Play asks for it as well as the web page. The audit found none.
5. Confirmation that the push, reminder and selfie cleanup jobs are deployed.
