# Razorpay: website

## Scope note
I fetched the pages below directly in this session. None of the pages shows a publication or "last updated" date, so I cannot confirm how current they are as of 2026-12-16. The only dated items are the January 1, 2026 changes on the FAQ and set-up pages. These pages are therefore the best available evidence, but they may have changed since then.

## 1. What the live website or app must show at activation
- You must give live website or mobile app details during activation. Without them you get no live-mode API keys and cannot accept payments from your website or app. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- For a primary website, the dashboard asks for links to these six pages: About us, Contact us, Pricing details, Terms and conditions, Privacy policy, and Refunds policy. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- The same page asks for a sample invoice (PNG, JPG or PDF). Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- It also asks whether payment needs a user login. If it does, you must give test credentials. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- For a primary website, Razorpay runs instant checks on the website, the policy pages and the business industry. If a check fails, you can re-check the URLs or create policy pages with Razorpay. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- The page does not describe a separate product-description requirement. It lists "Pricing details" and "About us" instead. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- The URL review takes about 24-48 hours. It has two stages: automated Bank Verification System checks of 3-5 minutes, then an agent review. Source: https://razorpay.com/docs/payments/dashboard/faqs
- Razorpay says its team reviews the website or app URL details, and live-mode keys follow that review. Source: https://razorpay.com/docs/payments/dashboard/faqs
- **Conflict between pages.** The Payments FAQ lists "Website policies (Terms, Refund, Privacy)" under "Removed Requirements" and says they are "No longer required at onboarding". It places this under the Master KYC changes effective January 1, 2026. Source: https://razorpay.com/docs/payments/faqs
- That statement appears to refer to the KYC document stage. The business-website-details page still lists the policy links for the website step. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- My advice is to publish all six pages anyway.

## 2. Is a website mandatory for an app-only business?
- The dashboard accepts an "App" option with an "App URL". It then asks the login and test-credential questions, and you "Submit app for review". Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- The page says the app is reviewed by Razorpay's team. It lists no app-review criteria. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- During sign-up, the website or app URL is optional. The Basic Details step offers "Add later". Source: https://razorpay.com/docs/payments/set-up
- Live API keys still need website or app details later. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- Without a website or app, you can still accept payments through Invoices and Payment Links generated from the Dashboard. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- Payment Links do not replace the Orders API flow that your server uses.
- The activation steps are: PAN, CKYC check (via the mobile number linked to CKYC), Video KYC as the fallback, and a Rs 1 bank verification deposit. Live mode is enabled after Razorpay verifies the details. Source: https://razorpay.com/docs/payments/set-up

## 3. Business category and domain rules
- **Category.** Instant checks validate the "business industry" against the website. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- Razorpay may reject an account when it does not support the business sub-category. Source: https://razorpay.com/docs/payments/faqs
- Some entity types can never be auto-activated: HUF, Government Entity, Judicial Person and Local Authority. Other types are auto-activated only if the category supports it. Source: https://razorpay.com/docs/payments/faqs
- Extra websites (up to five beyond the main one) are available only for the e-commerce category. Each needs a reason of at least 50 words and gets a manual review. Source: https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details/
- **Prohibited list.** One Razorpay partner agreement has a Schedule II list of prohibited merchants. Item 37 reads "Merchants who deal in intangible goods/ services (e.g. Software download/ Health/ Beauty Products)". Item 9 covers unauthorized copies of software. Item 33 covers anything not compliant with applicable law. Razorpay can change the list without notice. Source: https://razorpay.com/partnership-services-and-collection-facilitation-agreement/
- That document is a referral-partner agreement, not the merchant agreement. It is dated 4 December 2025. Treat item 37 as a risk flag that needs confirmation from Razorpay, not a ruling on your business.
- **Domain.** The billing label must match your registered business name or the domain name. A new brand name must be at least 80% similar to the company name or domain name. Source: https://razorpay.com/docs/payments/dashboard/faqs
- I found no official statement on free domains, social-media pages, HTTPS, or domain ownership proof.

## Not confirmed

- Publication or last-updated dates for all Razorpay docs pages. None of the fetched pages showed one. Only the January 1, 2026 effective dates on the FAQ and set-up pages are visible.
- Whether the six policy pages are still checked at activation, given the FAQ line 'Website policies - No longer required at onboarding'. The business-website-details page still lists them.
- Whether an app-only business, with no website and only an App URL, gets live Orders API keys. The pages describe an App URL path but state no outcome or criteria.
- What Razorpay checks in an app review. No criteria were found.
- Whether subscription software or SaaS counts as a prohibited category. The current merchant agreement was not reachable, so I have no definitive list. razorpay.com/terms/ and razorpay.com/tnc/ returned only general site terms or an index. razorpay.com/s/terms/payments/ returned a 404. The only list found is Schedule II in a partner agreement, which includes item 37 on intangible goods and services such as software download.
- Any official rule on domain type (free domains, subdomains, social pages), HTTPS, or domain ownership. None was found.
- The user's domain, https://salary.whishpertales.store/, was not fetched or checked against any rule.
- The Rs 199 KYC fee mentioned in one search summary. It came from a Razorpay blog post that I did not fetch, so I did not use it.
- Razorpay's rules on recurring or subscription billing. Your Rs 199 and Rs 499 plans may fall under a different product (Subscriptions or e-mandate) and were not researched here.
- RBI payment aggregator statutes and government sources. Only Razorpay pages were consulted.

---

# Razorpay: policies

## Summary
Razorpay's own pages conflict on whether policy pages are required for activation. Check your dashboard before you rely on either version.

### Razorpay sources
- **FAQ says policies are no longer required at onboarding.** The FAQ lists "Website policies (Terms, Refund, Privacy) - No longer required at onboarding" under "Removed Requirements". This sits in a section headed "New mandatory documents (Effective January 1, 2026)". The FAQ does not give a separate date for the removal. https://razorpay.com/docs/payments/faqs
- **Dashboard docs still list the pages.** For a primary website, Razorpay asks for links to About us, Contact us, Pricing details, Terms and conditions, Privacy policy and Refunds policy. For an additional website, the last item is called "Cancellation/Refund policy". https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details
- **The dashboard docs ask for more than links.** They also ask for a sample invoice (PNG, JPG or PDF). They ask for test login credentials if buyers must log in to pay. https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details
- **Primary website checks are automatic.** Instant checks validate the website, policy pages and business industry when you add or update it. If a check fails, you re-enter valid URLs or "create policy pages with Razorpay". https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details
- **Additional websites are reviewed by hand.** Additional websites need a reason of at least 50 words. The Razorpay team reviews them manually. https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details
- **No content rules or templates found.** The same page does not say what each policy must contain. It gives no template and no last-updated date. https://razorpay.com/docs/payments/dashboard/account-settings/business-website-details
- **The shipping policy applies to international cards.** A Razorpay blog post dated 12 Nov 2026 says to publish "Terms and Conditions, Privacy, Refund and Cancellation, and Shipping" pages for international card enablement. It says "Website policy pages and additional details are checked". https://razorpay.com/blog/razorpay-merchant-activation-checklist/
- **The activation documents page has no website rules.** It covers only KYC documents: PAN, Aadhaar, bank details, business name, GST and sector certificates, and average order value. https://razorpay.com/docs/payments/account-activation-support
- **Razorpay can review your policies at any time.** Its terms let Razorpay and its partners review your "website, web app, mobile app, payment links, catalogues, listings, checkout flows, policies" with or without notice. https://razorpay.com/terms/

### Rejection reasons from official sources
- **Unsupported business sub-category.** The FAQ says "Your account may have been rejected because we do not support your business sub-category." https://razorpay.com/docs/payments/faqs
- **Blog definition of Rejected.** The blog says a Rejected account means "Submitted KYC was not approved". https://razorpay.com/blog/razorpay-merchant-activation-checklist/
- **Partner API rejection codes.** The Razorpay partner API reference reportedly lists `website_unreachable`, `category_not_allowed`, `clarification_not_answered` and `identity_not_verified`. I saw this only in a search summary and did not open the page. See the "unverified" list. https://razorpay.com/docs/api/partners/accounts/create

### Statute (India)
- **E-commerce rules.** The Consumer Protection (E-Commerce) Rules 2020 require a grievance officer. They require the entity to show its legal name, address, customer-care contacts, and return, refund, exchange, warranty and delivery information. I saw only a PIB press-release summary. The rule text did not load. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759&reg=48&lang=2
- **Amended rules.** PIB says the amended rules start on 1 Jan 2027. https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759&reg=48&lang=2

### Practical reading for a digital-service or SaaS site
This is my inference, not a Razorpay statement. Publish all of these pages:
- Contact Us.
- Terms and Conditions.
- Privacy Policy.
- Refund and Cancellation policy.
- A short shipping or delivery page that says delivery is digital and instant.

This covers the dashboard list, the international-card list and the E-Commerce Rules.

### Currency
- The FAQ and the dashboard docs show no date, so I could not check how current they are.
- The blog post is dated 12 Nov 2026.

## Not confirmed

- I did not check the website at https://salary.whishpertales.store/ or its policy pages. It was in the request, but I did not fetch it.
- Whether Razorpay still checks policy pages at activation in Dec 2026. Its FAQ and dashboard docs conflict, and neither shows a date.
- What each policy page must contain. Razorpay publishes no content spec or template that I could find.
- Details of the 'create policy pages with Razorpay' feature. I found no documentation for it.
- Razorpay documentation for shipping or delivery policy for digital goods. I found it only for international cards, in a blog post.
- The partner API rejection codes. I saw them only in a search summary and did not open https://razorpay.com/docs/api/partners/accounts/create.
- The official text of the Consumer Protection (E-Commerce) Rules 2020. The consumeraffairs.nic.in fetch timed out. I relied on PIB press-release summaries.
- The Digital Personal Data Protection Act 2023 and its privacy-notice duties. I did not search for them.

---

# Razorpay: webhook

## Checklist (Razorpay official docs, fetched 2026-12-16)

Currency of sources: the pages gave no visible "last updated" date. I could not confirm how recent they are. The content is consistent across pages.

### Webhook signature verification
- Header name is `X-Razorpay-Signature`. (https://razorpay.com/docs/webhooks/validate-test/)
- Algorithm is HMAC with SHA256, hex digest. The key is your webhook secret. (https://razorpay.com/docs/webhooks/validate-test/)
- Use the raw request body. Do not parse or cast it before you verify. In Express, use a raw body parser. (https://razorpay.com/docs/webhooks/validate-test/)
- Compute the HMAC of the raw body, compare it with the header, and reject if they differ. The official SDK has `verifyWebhookSignature`. (https://razorpay.com/docs/webhooks/validate-test/)
- The secret is optional but recommended. It must stay private. It need not equal the API key secret. (https://razorpay.com/docs/webhooks/setup-edit-payments/)
- If you change the secret, retried older events fail with the new secret. Validate them with the old secret. (https://razorpay.com/docs/webhooks/validate-test/)

### Events
- `order.paid` fires when an order is successfully paid. (https://razorpay.com/docs/webhooks/all.md)
- `payment.failed` fires when a payment fails. (https://razorpay.com/docs/webhooks/all.md)
- `payment.authorized` and `payment.captured` also exist. (https://razorpay.com/docs/webhooks/all.md)
- Events can arrive out of order. For example, `payment.captured` can arrive before `payment.authorized`. (https://razorpay.com/docs/webhooks/validate-test/)

### Retries, duplicates, idempotency
- A non-2xx response counts as a delivery failure. (https://razorpay.com/docs/webhooks/)
- Respond with 2XX within 5 seconds. Any other code or a timeout is a failure. (https://razorpay.com/docs/webhooks/setup-edit-payments/)
- Retries use exponential back-off for 24 hours. If failures continue for 24 hours, the webhook is disabled. You must re-enable it in the Dashboard. (https://razorpay.com/docs/webhooks/setup-edit-payments/ and https://razorpay.com/docs/webhooks/)
- The same event may be delivered more than once. This is expected behaviour. (https://razorpay.com/docs/webhooks/validate-test/)
- The `x-razorpay-event-id` header is unique per event. Store processed IDs and skip repeats. (https://razorpay.com/docs/webhooks/validate-test/ and https://razorpay.com/docs/webhooks/)

### Endpoint requirements
- Razorpay recommends an HTTPS URL. I found no text that makes HTTPS mandatory. (https://razorpay.com/docs/webhooks/setup-edit-payments/)
- The URL must be public. Localhost is rejected. A `razorpay` domain is rejected. Up to 30 URLs are allowed. (https://razorpay.com/docs/webhooks/setup-edit-payments/)
- Ports 80 and 443 only. (https://razorpay.com/docs/webhooks/). The setup page does not state a port rule.
- Allow Razorpay webhook IPs on your server and firewall. (https://razorpay.com/docs/webhooks/)

### Test vs live
- Set up webhooks in the Dashboard under Accounts & Settings, Website and app settings, Webhooks. Live and Test have separate URLs. (https://razorpay.com/docs/webhooks/ and https://razorpay.com/docs/webhooks/setup-edit-payments/)
- A Test mode webhook receives events for test transactions. The payload structure is the same as Live. (https://razorpay.com/docs/webhooks/validate-test/)
- In Test mode, enter OTP `754081` when you set up, edit, or delete a webhook. (https://razorpay.com/docs/webhooks/setup-edit-payments/)
- `webhook.site`, `ngrok.io`, and `localhost` are blacklisted as webhook URLs. (https://razorpay.com/docs/webhooks/validate-test/)

### Checkout (payment) signature verification
- Your server builds `generated_signature = hmac_sha256(order_id + "|" + razorpay_payment_id, key_secret)`. (https://razorpay.com/docs/payments/server-integration/nodejs/payment-gateway/build-integration/)
- Take `order_id` from your own server. Do not use the `razorpay_order_id` returned by Checkout. (same URL)
- Compare it with `razorpay_signature` from Checkout. A match means the payment is authentic. (same URL)
- The key secret stays on the server. (same URL)

### Conclusion for your question
- Razorpay webhooks are server-to-server notifications. They are configured per Dashboard URL and need a public endpoint (https://razorpay.com/docs/webhooks/setup-edit-payments/). A page that only shows information takes no payments. So it has nothing for a webhook to report and needs no webhook of its own.
- The existing server endpoint that creates orders and verifies payments is the right place for payment handling. If that server already receives Razorpay webhooks, keep it as the only receiver. Razorpay calls webhooks the primary method for event notifications. For critical flows it advises an immediate API fetch to confirm status. (https://razorpay.com/docs/payments/server-integration/nodejs/payment-gateway/build-integration/)
- Caveat: I cannot see your repo's server. Whether it has a webhook configured, and whether it verifies the raw body and de-duplicates by event ID, are not checked here.

## Not confirmed

- Last-updated dates of all the Razorpay doc pages (none shown in fetched content), so currency as of 2026-12-16 is unconfirmed.
- Whether HTTPS is mandatory: the setup page only says HTTPS is recommended.
- Port rule (80/443 only) appears on the webhooks overview page but not on the setup page.
- Exact retry intervals and retry count: docs only say exponential back-off for 24 hours.
- How order.paid relates to payment.captured, and which one to rely on: not explained in the event list page.
- Whether Razorpay doc pages hold other rules for test mode webhooks beyond the OTP, since the setup page describes none.
- Whether the user's existing server endpoint already verifies signatures, uses raw body, and de-duplicates by x-razorpay-event-id (repo not inspected).
- Contact details and the salary.whishpertales.store site in the request were not examined and are not part of this research.
