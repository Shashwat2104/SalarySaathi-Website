# Critique of the gateway, legal and SEO research

Written before the pages were built. Some points are now closed. For the current status, read [FINAL_IMPLEMENTATION_REPORT.md](FINAL_IMPLEMENTATION_REPORT.md).

## Top blockers

1. **The site domain does not resolve.** On 2026-12-16, `salary.whishpertales.store` returned "Non-existent domain" from the local resolver and from 8.8.8.8. The parent domain `whishpertales.store` does resolve. Razorpay cannot check a URL that does not load, and no lane tested this. Source: direct DNS check.
2. **The Android app may break Google Play payments policy.** It sells plans through Razorpay Checkout. No lane covered this. See Gap 1.
3. **The salary "Razorpay" option collects money.** It does not pay staff. See Gap 2.
4. **The legal name is missing.** `legalName` is `null` in `src/lib/site.ts`, so policies fall back to the brand name "SalarySaathi".

Labels below: **[checked]** means I opened the source in this review. **[repo]** means it comes from project files. **[from memory]** means I did not check a source.

## Corrections

| # | Lane claim | Correction |
|---|---|---|
| 1 | india-legal 4.2: rule 4(1) says an e-commerce entity "shall be a company" | **Probably outdated.** The cited PDF is the original July 2020 text, and it does say this [checked: https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf]. An amendment of 17 May 2021 replaced rule 4(1). The new text makes a company-type entity appoint a nodal officer resident in India [checked, secondary: https://www.scconline.com/blog/post/2021/05/18/consumer-protection-e-commerce-amendment-rules-2021-comes-into-force]. Commentary says proprietorships and partnerships need no nodal officer. A lawyer must confirm against the Gazette. Do not tell the owner to form a company because of the 2020 text. |
| 2 | india-legal 4.3: list of 1 January 2027 changes | **Incomplete.** The 2026 amendment also requires the seller's name on the invoice in the same font size as the entity's name, and clear labels on sponsored listings. The rest of the list matches the Gazette text. "Prior price" is the lowest price in the 30 days before the announcement [checked: https://consumeraffairs.gov.in/public/upload/files/E%20Commerce%20Amendment%20Rules%202026_1789127949.pdf]. |
| 3 | razorpay lanes: "publish all six pages" | **Keep this advice.** The FAQ does say website policies are "No longer required at onboarding" [checked: https://razorpay.com/docs/payments/faqs]. The lanes report that the dashboard page still asks for the links. The lanes also differ on page count. Publish the six dashboard pages plus a delivery page. |
| 4 | razorpay-website: partner Schedule II, item 37, "intangible goods" | **Do not treat this as a ban.** It comes from a referral-partner agreement. Ask Razorpay in writing about the exact sub-category. |
| 5 | razorpay-website: recurring billing may need Subscriptions or e-mandate | **Not needed for the current design.** A plan is a one-time payment for one month, with no auto-renewal [repo: `research/ANDROID_PRODUCT_AUDIT.md`, plan section]. Do not write "subscription" or "cancel auto-renewal" on the site. |
| 6 | seo: Software app markup is available | **No rich result is possible yet.** Google requires `aggregateRating` or `review` as well as name and price [checked: https://developers.google.com/search/docs/appearance/structured-data/software-app]. The app has no public listing, so it has no genuine ratings to mark up. Use Organization markup only, or accept SoftwareApplication markup with no rich result. |
| 7 | seo: "Escape `<`" | **The text lost its escape code.** The replacement must be the six characters `\u003c`. |
| 8 | razorpay-webhook: the secret is "optional" | **Treat it as mandatory.** You cannot verify a webhook signature without it. |
| 9 | india-legal: selfies may be biometric data | **Narrow the question.** The app does no face matching [repo: audit]. The low-risk reading is "photo, not biometric authentication". Do not write "face recognition" or "biometric" in the copy. |

## Gaps

### Payments and platform

1. **Google Play Billing.**
   - Play requires its own billing for in-app subscriptions, app features, and cloud software or services. It also bars apps from leading users to other payment methods, unless an exception applies [checked: https://support.google.com/googleplay/android-developer/answer/9858738?hl=en].
   - India has an alternative billing programme. It needs enrolment, Play Billing offered alongside, PCI DSS certification, API integration and 24-hour transaction reports. The service fee drops by only 4% [checked: https://support.google.com/googleplay/android-developer/answer/13306652?hl=en].
   - The newer "billing choice" page does not mention India [checked: https://support.google.com/googleplay/android-developer/answer/17161464?hl=en]. Confirm the current status in Play Console.
   - Decide this before the site says "buy a plan inside the Android app". `src/app/pricing/page.tsx` says that now.
2. **Salary money flow.**
   - The salary option opens Razorpay Checkout for the net pay amount. The repo has no payout API [repo: audit].
   - If SalarySaathi's own keys are used, employers' salary money could settle to SalarySaathi. That could look like collecting money for others.
   - RBI says an aggregator must aggregate funds only for merchants with whom it has a contract [checked: https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896]. **Lawyer and Razorpay must review this.**
   - Safest action: disable the option before live mode. Do not describe it on the site or in the Razorpay business description.
3. **Live mode is not built.** The server rejects live payments and reads only test keys [repo: audit]. Keep `paidPlansOnSale: false` until a live payment and refund are tested.
4. **Webhook on free hosting.** The repo has Firebase, Vercel and Render deployments, and the live one is unknown [repo: audit]. A host that sleeps can miss Razorpay's 5-second limit. Failures for 24 hours disable the webhook.
5. **Refund mechanics.** RBI requires refunds to the original payment method, unless the payer specifically asks for another of their own methods [checked: RBI link above]. The refund page needs this rule, a time limit, and the treatment of failed or duplicate payments.
6. **Upgrade terms.** Moving from Starter to Business gives no credit for unused days. Show this before payment, not only on the pricing page. A lawyer should check its fairness.

### Privacy and data

7. **Selfie deletion conflicts with future retention law.** The app deletes selfies after 7 days [repo: audit]. The legal lane says DPDP rule 8(3) needs at least one year of retention from May 2027. The lane did not connect the two. **Lawyer needed.**
8. **GPS has no deletion rule.** Location stays with the attendance record, and no retention rule was found for salary data [repo: audit]. The privacy policy must state a real period or criterion.
9. **No in-app account deletion was found** [repo: audit]. The lane reports that Play requires both an in-app path and a web path. A web page alone is not enough.
10. **Some records cannot be deleted.** Audit logs and payment records are immutable [repo: audit]. The deletion page must say so.
11. **Data location is not settled.** Functions run in `asia-southeast1`, which is outside India. The Firestore location was not found [repo: audit]. Do not claim "data stored in India".
12. **CERT-In duties were not researched.** Secondary sources report a 6-hour incident report and 180 days of logs, and they list body corporates as covered (https://www.azbpartners.com/bank/cert-in-directions/, seen in search results only). **Lawyer:** confirm that this applies.
13. **Processors must be named.** List Google/Firebase, Razorpay, the website host and the contact-form or email provider. WhatsApp sharing also needs a line.
14. **The website's own data.** The contact form needs a notice, a retention period and spam control. If analytics are added, the privacy policy must cover them.

### Business and content

15. **The address is incomplete.** The site shows only "Hazaribagh, Jharkhand 825301". The E-Commerce Rules ask for the principal geographic address, if they apply.
16. **No named grievance officer.** `src/lib/site.ts` has no such field. The name, designation, 48-hour acknowledgement and one-month redress must be shown if the Rules apply.
17. **GST status is unknown.** An unregistered seller must not collect GST [from memory]. Do not print "plus GST" or a tax breakup until an accountant confirms.
18. **Payroll accuracy disclaimer.** The site and terms should say whether the app calculates PF, ESI, TDS, professional tax or minimum wage. If it does not, say so plainly.
19. **Razorpay submission pack.** Prepare a sample invoice, test login credentials and an accurate business description. From 1 January 2026 a sole proprietor needs two business documents, not one [checked: https://razorpay.com/docs/payments/faqs].
20. **Brand match.** The lane reports that the billing label must match the registered name or domain. "SalarySaathi" and `whishpertales.store` do not match, so a reviewer may question ownership.
21. **Name and trademark.** No lane checked whether "SalarySaathi" is free to use in India.

### Items for a lawyer

- Salary collection through Razorpay (Gap 2).
- Whether the E-Commerce Rules bind a B2B app, the current rule 4(1), and the dark-pattern certificate due from 1 January 2027.
- Fiduciary and processor roles, and the employer data processing agreement.
- Selfie and GPS legal basis, and workers under 18.
- Retention: DPDP rule 8(3), labour law and tax law against deletion promises.
- CERT-In duties.
- Refund terms, liability cap and governing law in the Terms.

## Questions for owner

**Needed before Razorpay submission**
1. What is the exact legal name on the PAN and bank account? Is the business a proprietorship, partnership, LLP or company?
2. What is the full postal address, and may the site publish it?
3. Do you own `whishpertales.store`? Can you add the DNS record for `salary`, or will you buy a domain that matches SalarySaathi?
4. Are you registered for GST? If yes, what is the GSTIN, and do ₹199 and ₹499 include GST?
5. Which two business documents can you give Razorpay?
6. Who is the grievance officer, with name, designation, phone and email?
7. May the site publish the personal Gmail address and mobile number, or will you set up a business email?

**Needed before paid plans go live**

8. Will the app be on Google Play? If yes, will you use Play Billing, join India alternative billing, or not sell inside the app?
9. Whose Razorpay account receives money from the salary option? Can we disable that option?
10. What is your refund rule: how many days, for which cases, and how fast?
11. Which server is live: Firebase, Vercel or Render? Is the webhook set up there with a secret?
12. Can you give a test login and a sample invoice for the Razorpay reviewer?

**Needed for the privacy policy**

13. In which region is the Firestore database?
14. How long do you keep GPS, salary and account data after an owner leaves?
15. Is the selfie cleanup job running in production?
16. How will you process a deletion request, and within how many days?
17. Do you use employee data for analytics, marketing or AI?
18. May employers add workers under 18?
19. Who will do the legal review, and by what date? The new e-commerce rules start on 1 January 2027.

## Not confirmed

- Official Gazette text of the 17 May 2021 amendment to E-Commerce rule 4(1). I used an SCC Online summary and search commentary only.
- Whether the Google Play India alternative billing programme is still open in December 2026. Its help page reads as open but shows only 2023 dates, and the newer billing choice page does not mention India.
- CERT-In directions. I saw secondary summaries in search results only, not the official text or its applicability to this business.
- Razorpay's merchant agreement: third-party collection, prohibited categories and refund timing. Not opened.
- Whether Razorpay accepts payroll software as a supported sub-category.
- The GST rule that an unregistered seller must not collect tax is from memory. GST registration thresholds and the GST rate were not checked.
- I did not re-check the DPDP Act, DPDP Rules or SPDI Rules citations. I relied on the india-legal lane, including for rule 8(3).
- I did not re-check the Razorpay dashboard page, Razorpay webhook pages, Core Web Vitals or Next.js metadata claims.
- Whether the installed Next.js 16.5.2 includes the security release of 15 December 2026. Answered later: yes ([Next.js post](https://nextjs.org/blog/december-2026-security-release)).
- App behaviour (salary checkout, test-only keys, 7-day selfie deletion, no account deletion) comes from research/ANDROID_PRODUCT_AUDIT.md. I did not read the Android or server source code.
- Trademark status of the name SalarySaathi.
- The privacy, terms, refunds, delivery and delete-data pages did not exist in src/app when I checked, though the navigation and sitemap link to them. Other agents may be writing them, so I could not review their content.
