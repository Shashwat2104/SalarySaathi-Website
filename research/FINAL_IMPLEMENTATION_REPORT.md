# Final implementation report

16 December 2026

## Summary

The website is built and tested on this PC. It is **not live**. It has 16 pages, a contact form, and the pages that Razorpay and Google Play reviewers look for.

Three things stop the launch:

1. The address `salary.whishpertales.store` does not exist in DNS yet.
2. The contact form has no email key, so it cannot deliver messages.
3. The legal name of the business is missing.

Paid plans cannot go on sale yet. The payment server accepts Razorpay test keys only, and Google Play has its own billing rules. See "Payment readiness".

## What was researched

| Subject | Result |
|---|---|
| salarybox.in | [COMPETITIVE_ANALYSIS.md](COMPETITIVE_ANALYSIS.md). Public pages were read as text. The site was not opened in a browser, so notes about its layout and motion are partly inferred |
| The Android app | [ANDROID_PRODUCT_AUDIT.md](ANDROID_PRODUCT_AUDIT.md). The code was read. The app was not run or changed |
| Razorpay rules | [RAZORPAY_RESEARCH.md](RAZORPAY_RESEARCH.md) |
| Indian law and Google Play rules | [LEGAL_RESEARCH.md](LEGAL_RESEARCH.md). This is not legal advice |
| Search | [SEO_RESEARCH.md](SEO_RESEARCH.md) |

No text, image or logo from salarybox.in is used.

## What the Android app does

- It has three roles: owner, manager and staff. Everyone signs in with Google.
- It covers the full month: attendance, advances, expenses, payroll and a PDF payslip.
- Plans are Free (5 active staff), Starter (₹199, 10) and Business (₹499, 75). A paid plan lasts one month and does not renew by itself.
- A manager can see the records and salaries of all staff. The website says this clearly.
- The app records salary payments. It does not send salary money to staff.

## Features on the website

Each claim has evidence in [FEATURE_TRACEABILITY.md](FEATURE_TRACEABILITY.md).

- Attendance: selfie and location check-in, approval, marking by day or date range, overtime
- Payroll: daily and monthly pay, draft, approval, payment record, corrections
- Advances and expense claims, with recovery or repayment in the salary
- PDF payslip with business details, shared by hand on WhatsApp
- Owner, manager and staff access, with an invite code
- Also listed: on-screen reports, audit log, branches, use with weak internet, themes and text size

## Features left out

| Left out | Reason |
|---|---|
| Salary payment through Razorpay | The money goes to the operator's account, not to the staff member |
| Automatic WhatsApp messages | The owner must tap Send |
| Face matching, work-site limits, biometric devices | Not in the app |
| ESI, TDS, professional tax, returns | Not in the app. Only an employee EPF share exists |
| Selfies deleted after 7 days | The code exists, but nobody has confirmed that the job runs |
| Push notifications and daily reminders | The code exists, but nobody has confirmed that they are live |
| Report export, iPhone app, web app, Hindi, AI assistant | Not in the app |
| Customer quotes, logos, install counts and ratings | No evidence exists |

## What was built

- 16 pages: home, features, five feature pages, pricing, help, about, contact, privacy, terms, refunds, delivery and data deletion. There is also a 404 page.
- A contact form that sends email from the server. It says "sent" only after the email service accepts the message.
- A plan finder on the pricing page.
- An original design based on the app icon and colours: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
- App screens cropped from the owner's Google Play images. They show demo data: [ASSET_INVENTORY.md](ASSET_INVENTORY.md).
- Page titles, descriptions, sitemap, robots file and link preview image.
- Security headers, and automated tests.

The technology is Next.js 16.5.2, React 19.3.1 and Tailwind CSS 4.3.3. Reasons for the main choices are in [DECISIONS.md](DECISIONS.md).

**Not built:** web checkout and a website webhook. The owner chose an information website. The Android payment server already has checkout and a webhook.

## Tests and results

| Check | Result |
|---|---|
| TypeScript, lint and production build | Pass |
| Unit tests | 9 of 9 pass |
| Browser tests | 103 of 103 pass |
| Lighthouse accessibility, best practices and SEO | 100 on the 4 pages tested |
| Lighthouse performance | Desktop 100. Phone 89 to 96 |
| Independent review | 60 findings confirmed: 47 fixed, 13 need the owner |

Details, and the list of what was not tested, are in [QA_REPORT.md](../docs/QA_REPORT.md).

## Known issues

- The home page scores 89 for speed on a phone. The target was 90.
- The contact form needs JavaScript. Without it, the page shows the email and phone.
- The message limit (5 in 10 minutes) is counted on each server separately. It is weak protection against a large spam attack.
- The payslips page shows the staff ledger, because there is no payslip image with demo data. The page says so.
- The policies are drafts. They use the product name, because the legal name is missing.

## Deployment status

Not deployed, and not committed to Git. [DEPLOYMENT.md](../docs/DEPLOYMENT.md) covers hosting, environment variables, DNS, HTTPS, email and rollback.

The original `README.md` had one line. It was replaced, and the old version is in Git.

## Payment readiness

**Not ready for real money.** Razorpay was not tested in this project. The Android repository has tests for test mode, but they were not run. The full checklist is in [RAZORPAY_ONBOARDING.md](../docs/RAZORPAY_ONBOARDING.md). The main blockers are:

1. **Google Play billing.** Google can reject an app that sells a digital plan through Razorpay only.
2. **Name and domain.** Razorpay compares the billing name with the registered name or the domain. `whishpertales.store` does not match SalarySaathi.
3. **Salary option.** With live keys, the Razorpay salary option would collect salary money into the operator's account. Hide it first.
4. **Payment server.** It has no live mode. A refund does not end a plan. A plan can start before the payment is captured.

## What the owner must do

### Before the website goes live

- [ ] Give the legal name exactly as on the PAN or bank account.
- [ ] Give the full postal address, with house, street or locality.
- [ ] Check the spelling of `whishpertales.store`, and decide if this domain is right for SalarySaathi.
- [ ] Choose a host. Vercel's free plan does not allow business use.
- [ ] Add the DNS record for `salary`.
- [ ] Make a Resend account, verify the domain and set the three email variables.
- [ ] Decide if a business email address will replace the public Gmail address.
- [ ] Read the policies, and ask a lawyer to review them. Give the lawyer the questions in [LEGAL_RESEARCH.md](LEGAL_RESEARCH.md), section 9.
- [ ] **Before 1 January 2027:** ask the lawyer if the E-Commerce Rules apply to this site. If they do, the new rules need a yearly self-audit and a certificate on the site.
- [ ] Check that the name SalarySaathi is free to use as a trademark.
- [ ] After launch, send a real message through the form and run Lighthouse again.

### To complete the policies

- [ ] Name a grievance officer, and confirm that you can answer a complaint in one month.
- [ ] Set time limits for refunds: to ask, to get an answer and to get the money.
- [ ] Decide who deletes data, how, how fast, and which records stay for how long. The repository has no tool that deletes a whole company.
- [ ] Confirm if the job that deletes selfies after 7 days is live. The website does not mention this job.
- [ ] Before May 2027, ask the lawyer how long to keep selfies. The new privacy rules can need one year, and the app's job deletes them after 7 days.
- [ ] Name the hosting companies and the place where the database is stored.
- [ ] Say if the prices include GST, and if the business is registered for GST.
- [ ] Confirm that no employer may add a worker under 18. The terms say this now.

### Before the Google Play release

- [ ] Add a privacy policy link and account deletion inside the app.
- [ ] Decide the billing route.
- [ ] Hide or remove the Razorpay salary option in the app.
- [ ] Give the Play Store link. One value in `src/lib/site.ts` then changes every "Request the app" button.

### Before real payments

- [ ] Ask Razorpay in writing if it accepts a monthly plan for an Android payroll app.
- [ ] Make a sample invoice and a test login for the reviewer.
- [ ] Close the payment server gaps, then buy each plan once with real money and refund one.

## Open questions

1. Which notification and payment server is live?
2. Are the push messages and daily reminders live?
3. When will the Google Play listing be public?
