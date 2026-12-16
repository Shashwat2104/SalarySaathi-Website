# Decisions log

Date of all entries: 16 December 2026. "Test" says how to check the decision. It does not say that the check has passed.

## 1. The site gives information only. It has no web checkout and no webhook.

- **Problem:** Plans cost money. Must the website take payments?
- **Evidence:** The Android repo's `functions/` server already creates Razorpay orders, verifies them and handles the `order.paid` webhook (`functions/src/razorpay.js`). It accepts test keys only. The site has no sign-in, so it cannot know which company pays.
- **Options:** (a) Information only. (b) Razorpay checkout on the site. (c) Link to a hosted payment page.
- **Choice:** (a).
- **Reason:** Two servers that change the same plan can disagree. Option (c) takes money with no safe link to a company. Nothing is on sale yet.
- **Test:** Search `src/` for `checkout.razorpay.com`, order calls and webhook routes. Expect none. While `paidPlansOnSale` is false, `/pricing` says that paid plans are not on sale.

## 2. The main button asks for the app until a Play listing exists.

- **Problem:** There is no Play Store link to give.
- **Evidence:** `playStoreUrl` is null. The owner has not supplied a listing.
- **Options:** (a) Request form. (b) A "coming soon" badge. (c) An APK download.
- **Choice:** (a), through `primaryCta`.
- **Reason:** A badge with no listing misleads people. An APK asks visitors to turn off a phone safety setting. One value in `site.ts` changes every button later.
- **Test:** Main buttons go to `/contact?topic=access`. Set a Play URL in a local copy and check that every main button changes.

## 3. No testimonials, customer counts or ratings.

- **Problem:** The competitor uses quotes, logos and counters as proof. We have none.
- **Evidence:** The audit found no installs, ratings or customer quotes.
- **Options:** (a) Leave them out. (b) Placeholders. (c) Invented examples.
- **Choice:** (a). Use real screens, prices, limits and contact details instead.
- **Reason:** Invented proof deceives buyers and can break consumer law. Placeholders look unfinished.
- **Test:** Manual copy review against `FEATURE_TRACEABILITY.md` section 2.

## 4. No FAQPage markup.

- **Problem:** Should the question lists carry FAQPage structured data?
- **Evidence:** Google's FAQ documentation says that the rich result no longer appears in Search from 7 May 2026 (https://developers.google.com/search/docs/appearance/structured-data/faqpage, read 16 December 2026).
- **Options:** (a) No markup. (b) Add it anyway.
- **Choice:** (a).
- **Reason:** It gives no visible benefit and adds a second copy of each answer to keep correct.
- **Test:** Search the built HTML for `FAQPage`. Expect none.

## 5. Feature pages show their limits.

- **Problem:** The app does not do some things that buyers may expect from a payroll app.
- **Evidence:** No geofence, face match, ESI, TDS, salary transfer or automatic WhatsApp sending (audit, section 16).
- **Options:** (a) A "Good to know" block on each feature page. (b) Limits in Help only. (c) Say nothing.
- **Choice:** (a), from `goodToKnow` in `features.ts`.
- **Reason:** A wrong expectation costs the owner a support call and the buyer a month of setup work. It also sets us apart from the pages we studied. That last point is inference.
- **Test:** Each of the five feature pages shows the block before the last main button.

## 6. A public data deletion page.

- **Problem:** Users must be able to ask for deletion without the app.
- **Evidence:** Google Play asks apps that allow account creation for an in-app deletion path **and** a web link (https://support.google.com/googleplay/android-developer/answer/13327111, read 16 December 2026). The audit found no deletion in the app.
- **Options:** (a) A page with steps for a request by email or form. (b) A paragraph in the privacy policy. (c) A signed-in self-service tool.
- **Choice:** (a), at `/delete-data`.
- **Reason:** Play needs a direct link. Option (c) needs sign-in and server work that this release excludes.
- **Limit:** This page meets the web part only. The in-app path is still missing, and the owner must add it to the Android app before the Play release.
- **Test:** `/delete-data` opens without sign-in, names the app, gives the steps, and says what is deleted and what is kept.

## 7. Pages are static.

- **Problem:** How should pages be rendered?
- **Evidence:** Content changes only when someone edits a file. There is no database and no sign-in.
- **Options:** (a) Static pages. (b) Render on each request. (c) A content system.
- **Choice:** (a), with `cacheComponents` on. Only the contact form action runs on the server for each request.
- **Reason:** Static pages are fast on slow phones and have little to break.
- **Test:** The `next build` route table shows no fully dynamic page.

## 8. The contact form sends email through a server action.

- **Problem:** A form message must reach the owner.
- **Evidence:** The owner has an email address and no CRM. The site has no database.
- **Options:** (a) Server action that calls the Resend email API with `fetch`. (b) `mailto:` only. (c) A third-party form. (d) Store messages in a database.
- **Choice:** (a), with phone and email shown as the fallback.
- **Reason:** The key stays on the server and no new package is needed. `mailto:` fails on phones with no mail app. A database would store more personal data.
- **Limit:** The form cannot deliver until the owner sets `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and `CONTACT_TO_EMAIL` on the host. The message limit (5 in 10 minutes for each connection) is counted in each server process, so it is weak protection against a large spam attack. The form needs JavaScript, because a browser function keeps the typed text when the connection fails. With JavaScript off, the page says so and shows the email and phone.
- **Test:** Send with bad input, with no key, and with a service error. Each must show an error and must not say "sent". After the keys are set, send one real message.

## 9. Builds run in a copy on drive E.

- **Problem:** Drive C is almost full. Packages and build output do not fit safely.
- **Evidence:** On 16 December 2026, C had about 0.4 GB free and E had about 37 GB free.
- **Options:** (a) Copy the source to `E:/SalarySaathi-Website-build/site` and build there. (b) Build on C. (c) Move the repo.
- **Choice:** (a). The repo on C stays the source of truth.
- **Reason:** It needs no change to the owner's folders. A package folder inside OneDrive would also sync thousands of files.
- **Risk:** The copy can be out of date. Copy the source again before each check, and never edit the copy.
- **Test:** Compare `src/` in both places before the final build. Expect no difference.

## 10. One source for facts, plans and features.

- **Problem:** A price or limit that differs between pages misleads buyers.
- **Evidence:** Plans appear on at least the home, pricing and policy pages.
- **Options:** (a) Shared files in `src/lib/`. (b) Text in each page.
- **Choice:** (a).
- **Reason:** One edit changes every page. Unknown facts stay null, so nobody fills them with a guess.
- **Test:** Compare `plans.ts` with `SalarySaathiModels.kt:15-25` in the Android repo. Search the pages for typed prices that do not come from `plans.ts`.

## 11. The design comes from the app icon: a staff register.

- **Problem:** The site needs its own look and must not copy the reference site.
- **Evidence:** The app icon shows a ledger in navy, saffron and green. The owner asked for branding that matches the app icon and theme.
- **Options:** (a) A ledger style with the app colours. (b) A general software template. (c) A style close to the reference site.
- **Choice:** (a). See `DESIGN_SYSTEM.md`.
- **Reason:** It links the site to the app, and owners know paper registers. Option (c) would copy another brand.
- **Test:** View each page on a phone and a desktop. Run axe for contrast.

## 12. Next.js with Tailwind CSS, and Vercel as the suggested host.

- **Problem:** Which technology and host should the site use?
- **Evidence:** The owner asked for Next.js with TypeScript. The site is static, except for one server action.
- **Options:** Styles: (a) Tailwind CSS, (b) CSS Modules, (c) a component library. Host: (d) Vercel, (e) another Node.js host.
- **Choice:** (a) and (d). The owner makes the final host decision.
- **Reason:** One small set of design tokens covers all pages, with no component library to download. Vercel needs the least setup for Next.js. Its free plan does not allow business use, so the owner must compare the cost.
- **Test:** The production build passes, and the site runs with `next start` on a normal Node.js server.
