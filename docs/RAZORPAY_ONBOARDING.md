# Razorpay onboarding

Checked on 16 December 2026. The Android repository was read, not changed. No test was run and no `.env` file was opened.

**Status: paid plans cannot go on sale yet.** The payment server works with Razorpay test keys only. Keep `paidPlansOnSale` set to `false` in `src/lib/site.ts`.

File paths such as `razorpay.js:19` mean `functions/src/razorpay.js` in the Android repository, line 19. `ViewModel` means `SalarySaathiViewModel.kt`.

## Decide these four points first

1. **Google Play.** The app sells a digital subscription inside an Android app. Google lists "business productivity software" as a purchase that needs Google Play's billing system ([Payments policy](https://support.google.com/googleplay/android-developer/answer/10281818?hl=en)). In India, a developer can offer another payment system, but **alongside** Google Play's billing. The developer must enrol, certify PCI DSS compliance, give users a way to report fraud, and report each transaction to Google within 24 hours. Google's service fee is then 4 percentage points lower, not zero ([India requirements](https://support.google.com/googleplay/android-developer/answer/13306652?hl=en)). The app has Razorpay only. A search found no Google Play billing code. Publishing it in this state is a risk of rejection. The choices are:
   - add Google Play billing, with or without Razorpay beside it;
   - remove the purchase from the app and sell on the website. Google allows an app where users only use what they bought elsewhere, but limits what the app can say about it. This website has no checkout, so that is new work;
   - ask Google Play support for a written answer about this app.

   The India page shows no change dated 2025 or 2026. Read both pages again before you decide.
2. **Permitted business.** Schedule II, item 37 of one Razorpay agreement lists "Merchants who deal in intangible goods/ services (e.g. Software download/ Health/ Beauty Products)" ([partnership agreement](https://razorpay.com/partnership-services-and-collection-facilitation-agreement/)). That is a partner agreement, and it may not apply to a normal merchant account. Ask Razorpay in writing: "Can I sell a monthly plan for an Android payroll app?"
3. **Name and domain.** Razorpay says the billing label "must match your registered business name or the domain name", and a new brand name must be at least 80% similar to one of them ([Dashboard FAQ](https://razorpay.com/docs/payments/dashboard/faqs)). The domain `whishpertales.store` does not match "SalarySaathi". Either the registered name must match, or you need a domain such as one that contains "salarysaathi". Solve this before you apply.
4. **Salary checkout.** The app can also open Razorpay for a staff salary (`ViewModel:1698`). With live keys, that money goes to **your** Razorpay account, not to the staff member. The server has no payout code. Collecting salary money for other businesses is a different activity from selling a plan. Remove or hide this option before live keys exist. The website says that the app does not send salary money.

## Part A: website and merchant verification

Razorpay's [Business website details](https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details) page asks for these items. Without them, Razorpay does not give access to live API keys.

| Razorpay asks for | Where it is |
|---|---|
| About us | `/about` |
| Contact us | `/contact` |
| Pricing details | `/pricing` |
| Terms and conditions | `/terms` |
| Privacy policy | `/privacy` |
| Cancellation or refunds policy | `/refunds` |
| Shipping policy (some versions of the page) | `/delivery` |
| Sample invoice (PNG, JPG or PDF) | **Missing.** The owner must make one |
| Test login details, if payment needs a login | **Missing.** See below |

**Conflict in Razorpay's documents.** The [payments FAQ](https://razorpay.com/docs/payments/faqs) says: "Website policies (Terms, Refund, Privacy) - No longer required at onboarding." The page above still asks for the links. The site has all of these pages, so give the links if the form asks.

**Sample invoice.** Use the registered name, address, plan name, one-month period, price and date. Add GST details only if the business is registered for GST. Ask an accountant if you are not sure. Mark it "Sample".

**Test login.** The app has Google sign-in only. Make a new Google account for the reviewer, with a sample company and no real staff data. Google can ask for a phone check on a new device, so tell Razorpay how to contact you. The app link also needs a public listing, or a test build that the reviewer can install.

## Part B: checkout

What exists:

- The server creates each order. It accepts only the fixed plan prices, ₹199 and ₹499 (`razorpay.js:11-14`, `62-67`, `91-114`).
- Only the signed-in owner of the company can create an order (`razorpay.js:102-103`).
- The app opens Razorpay Checkout with that order, under the name "SalarySaathi" (`ViewModel:1638-1660`).
- The server checks the checkout signature. It then reads the plan from the order at Razorpay, not from the app (`razorpay.js:180-199`).

Gaps:

- **No live mode.** `LIVE` returns error 503 (`razorpay.js:19-27`).
- **Capture is not checked.** The server starts a plan for an authorised payment that is not captured yet (`razorpay.js:196`). Razorpay refunds a payment that is not captured within 3 days ([capture settings](https://razorpay.com/docs/payments/payments/capture-settings/)). The plan would stay active. Set automatic capture in the live Dashboard.
- **No invoice.** `razorpay.js` does not create or send one.

## Part C: webhook

The address is `/api/razorpay/webhook` on the payment server, not on this website. Razorpay's rules are in [webhook best practices](https://razorpay.com/docs/webhooks/best-practices/) and [validate and test](https://razorpay.com/docs/webhooks/validate-test/).

| Razorpay rule | Handled? | Evidence |
|---|---|---|
| Check `X-Razorpay-Signature`: HMAC-SHA256 of the raw body with the webhook secret | **Yes** | Raw bytes `razorpay.js:292-304`, check `razorpay.js:315-316`, constant-time compare `razorpay.js:29-33`. Vercel body parsing is off in `functions/api/razorpay/webhook.js:19` |
| Reply 2xx within 5 seconds | **Not guaranteed** | The server saves to the database and sends the notice before it replies (`razorpay.js:326`, `285`). There is no time limit. A late reply causes a repeat, and repeats are safe |
| Expect duplicates. `x-razorpay-event-id` is unique per event | **Yes, another way** | The header is not read. The server uses the payment ID in a database transaction, so one payment counts once (`razorpay.js:127-137`, `217-226`) |
| Events can arrive out of order | **Yes, for now** | Only `order.paid` is used (`razorpay.js:324`). It can arrive before or after the app's own check. If you add refund events, handle order then |
| Failed deliveries repeat for 24 hours, then Razorpay disables the webhook | **Partly** | A database error returns 500, so Razorpay tries again (`razorpay.js:273`, `327-331`). Nothing in this file warns you when the webhook is disabled. Set the alert email in Razorpay |
| Set up test and live webhooks separately ([webhooks](https://razorpay.com/docs/webhooks/)) | **Test only** | One secret, `RAZORPAY_TEST_WEBHOOK_SECRET` (`razorpay.js:313`). The payment is always saved as `TEST` (`razorpay.js:326`) |

Other gaps:

- A payment for a company that no longer exists is written to the server log only. Razorpay gets a success reply and does not repeat it (`razorpay.js:213-216`). Read the log, or refund by hand.
- `payment.failed` and refund events are ignored (`razorpay.js:324`).

## Part D: payment state

What exists:

- A payment starts or extends the plan by one calendar month. The company, payment record and audit record are saved together (`razorpay.js:119-177`, month rule `82-89`).
- A renewal of the same active plan adds a month to its end date (`razorpay.js:142`).
- Starter to Business starts a new month from the payment. There is no credit for unused days (`razorpay.js:70-74`, `142`).
- Starter is refused while Business is active (`razorpay.js:76-80`).
- A received payment that cannot start a plan is saved as `PENDING_VERIFICATION`, and the owner gets a notice (`razorpay.js:272-276`, `282-287`).
- The app cannot change its own plan. The database rules block it (`firestore.rules:296`, `302`).

Gaps:

- **Refunds do not change the plan.** A full refund in the Dashboard leaves the plan active. Until this is built, the owner must correct the plan by hand.
- Nothing compares Razorpay's payment list with the saved payments. Do this by hand each week after launch.

### Tests that exist

`functions/test/razorpay.test.js` covers orders and signatures. `functions/test/razorpay.emulator.test.js` covers plan start, duplicates, month ends, wrong price, wrong owner, the app and webhook together, and bad webhook signatures. They cover test mode. No test covers live mode, refunds or the 5-second limit.

## Owner's checklist

Before you apply:

- [ ] Decide the Google Play billing route (point 1).
- [ ] Get Razorpay's written answer on the business type (point 2).
- [ ] Choose a name and domain that match (point 3).
- [ ] Give the developer the legal name for `legalName` in `src/lib/site.ts`.
- [ ] Put the website live on its final domain. See [DEPLOYMENT.md](DEPLOYMENT.md).

Apply to Razorpay:

- [ ] Prepare PAN, bank account and other KYC documents for your business type. Since 1 January 2026, a sole proprietor needs two business documents ([FAQ](https://razorpay.com/docs/payments/faqs)).
- [ ] Make the sample invoice and the reviewer's test account.
- [ ] Submit the website and app details, with the links in Part A.

Ask the developer to:

- [ ] Remove or hide the Razorpay salary option.
- [ ] Add live keys and a live webhook secret on the server. Keep test and live data apart.
- [ ] Handle refunds and uncaptured payments.
- [ ] Reply to the webhook within 5 seconds and add an alert for failures.
- [ ] Run the payment tests and add tests for the new parts.

Set in the Razorpay Dashboard, in **Live** mode:

- [ ] Automatic capture.
- [ ] A live webhook for `order.paid` with its own secret and an alert email that you read.
- [ ] The billing label.

Never put a key secret or webhook secret in the app, this website, Git, chat or email.

Before you set `paidPlansOnSale` to `true`:

- [ ] Buy each plan with real money. Check the plan, end date, payment record and bank settlement.
- [ ] Close the app after payment, and check that the webhook starts the plan.
- [ ] Refund one payment, and check the plan.
- [ ] Check that the pricing, refunds and terms pages describe what really happens.
