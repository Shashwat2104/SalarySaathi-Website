# Competitive Analysis: salarybox.in

Date of research: 2026-12-16. Scope: public pages only. Patterns are described in our own words. No copy, brand or image assets are reproduced.

Evidence labels used below:
- [FETCHED] = read from page content returned by a fetch tool (text-to-markdown conversion, summarised by a small model).
- [HTML] = read from raw homepage HTML saved with curl.
- [INFERRED] = guessed from markup/class names/script names. Not observed running.

---

## 1. Page inventory

### 1.1 Crawl rules
- robots.txt [FETCHED]: lists 3 sitemaps (sitemap.xml, news-sitemap.xml, sitemap_index.xml). Ten AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others) get explicit full access. Generic rules block only WordPress admin and WooCommerce upload folders. A second, empty-Disallow group for all agents is also present (Yoast default; conflicting groups).
- sitemap.xml is an index pointing to sitemap-index-1.xml and image-sitemap-index-1.xml. The first points to sitemap-1/2/3.xml. Only sitemap-1.xml was read (about 150k characters; I read about 100k fully and a sampled summary of the rest). sitemap-2, sitemap-3 and news-sitemap were not read.
- Platform signals [HTML]: WordPress with Elementor, ElementsKit and Header-Footer-Elementor plugins, a theme named "finpath", Yoast-style JSON-LD (Organization, WebSite+SearchAction, BreadcrumbList), GTM and GA4 tags.

### 1.2 URL groups (from sitemap-1.xml, partial)
Core marketing pages [FETCHED]:
- `/` , `/pricing/`, `/contact/`, `/contact-sales/`, `/about-us/`, `/careers/`
- Product: `/operations/`, `/payroll/`, `/hr-and-skills/`, `/biometric-devices/`
- Legal: `/terms-and-conditions/`, `/privacy-policy/`, `/refund-and-cancellation-policy/`
- Hub: `/free-tools/`
- External store link in footer (not inspected).

Free tools, all at root level (no `/tools/` prefix), roughly 150+ pages in sitemap-1 [FETCHED]:
- Calculators: salary (in-hand), TDS, HRA, gratuity, PF, ESI, professional tax, PPF, GST, EMI, leave encashment, FNF, notice period, LTA, salary hike, employee cost, tax saving, ROI calculators, and some US-oriented ones (sales tax, S-corp).
- Generators/makers: certificate, ID card, offer letter, appointment letter, salary slip, leave policy, POSH policy, org chart, birthday/anniversary cards, business name.
- Verification lookups: GST number search, FSSAI status.
- Downloadable formats: `/download-{invoice|quotation|purchase-order|work-order}-format/` each with `/word/`, `/excel/`, `/gst/` sub-pages; rent receipt format.
- HR templates and forms: JD, onboarding, appraisal, PIP, termination, promotion, transfer, experience, probation letters, shift swap, WFH, comp-off, reimbursement.
- Safety and operations checklists (large cluster, many near-duplicate slugs): fire, food safety/HACCP, OSHA, forklift, risk assessment, incident/investigation reports, SOAP notes.

Content [FETCHED]:
- `/blog/` index: about 61 pages of pagination. Categories: Attendance Management, HR & Employee Management, Insights & Resources, Payroll & Compensation, Tax & Compliance.
- Blog posts live at `/blog/{slug}/`. Many long articles also live at root level (no `/blog/` prefix), roughly 500 root slugs in the second half of sitemap-1.
- Competitor comparison pages at root: about 15 of the form `salarybox-vs-{competitor}-2026-...` with very long slugs (Zoho, Pagarbook, Darwinbox, Tankhapay, Keka, Spine HR seen).
- Off-topic blog posts exist (company-data tools, B2B lead gen, an AI video tool) [FETCHED, blog index sample].

Not found or inaccessible:
- `/guides/`, `/glossary/`, `/help-center/` returned HTTP 404 to my fetches [FETCHED]. The nav links to Help Center, Guides and Glossary, so the real URLs are probably on a different host or path. I did not find them. I did not try a subdomain.
- `/store`: linked in footer, not fetched.
- sitemap-2.xml, sitemap-3.xml, news-sitemap.xml: not read.
- App/web dashboard and signup flow: not accessible (redirect domain `links.salaryboxapp.com`, not followed).

---

## 2. Navigation map

Header (identical on every page fetched) [FETCHED]:
- Skip-to-content link, then logo.
- Product (dropdown): Operations, Payroll, HR and Skills, Biometric Devices.
- Pricing (direct link).
- Contact (direct link).
- Company (dropdown): About Us, Careers.
- Resources (dropdown): Help Center, Guides, Blogs, Free Tools, Glossary.
- Right side: Sign In (text link) and Start Free Trial (button).
- Both right-side CTAs are redirect links on a separate tracking domain, with one distinct link per placement (header trial, header sign-in, hero trial, hero store badges, exit popup) [HTML]. This gives per-placement attribution.

Footer (identical on every page fetched) [FETCHED]:
- Brand block: logo, one-line tagline, five social icons (YouTube, X, LinkedIn, Facebook, Instagram). Icons have no text labels.
- Column Company: About Us, Store, Pricing, Contact Us, Careers.
- Column Product: Operations, Payroll, HR and Skills. Biometric Devices is missing here but present in the header.
- Column Resources: Blogs, Help Center, Guides, Free Tools, Glossary.
- Legal row: Terms, Privacy, Refund and cancellation. Copyright names the legal entity.
- No footer link to individual tools, comparisons, or popular blog topics. No newsletter field.

Mobile nav [HTML, INFERRED]: ElementsKit off-canvas menu markup is present (hamburger toggler, overlay, off-canvas container). Dropdowns open on hover on desktop (class `ekit-nav-dropdown-hover`). Mobile open/close behaviour is inferred, not observed.

---

## 3. Page-by-page analysis

### 3.1 Homepage `/` [FETCHED, HTML]
- Purpose: capture free-trial signups. Audience: owners, HR and ops managers of Indian SMEs and field-staff businesses; country selector lists India, UAE, Saudi Arabia, Singapore, UK, US.
- Title tag is the generic "employee attendance and payroll software" phrase.
- Section order: (1) hero with background image, single h1, country-code selector plus phone input, trial button, trial-terms line, app-store badges, product screenshots. (2) intro band with eyebrow, h2, short paragraph, Contact Sales link, trial button, three h4 feature points. (3) alternating feature blocks: Operations (two blocks), Payroll and Compliance, HR and Skills, Employee Self Service; each has eyebrow, h2, 4-5 bullets, screenshot. (4) three customer stories with quote, name, role, a metric counter, and a video link. (5) client logo strip (about 12, duplicated in markup, likely a looping carousel). (6) "built for scale" six-point grid. (7) AI add-ons: nine cards, five tagged as AI add-on and four tagged as MCP server. (8) FAQ with seven collapsible items. (9) final CTA: country selector, trial button, QR code, store badges.
- Heading hierarchy: 1 h1; about 19 h2 (some duplicated by responsive variants); h3 used for testimonial quotes; h4 for feature points and cards; h5 for names; h6 for small eyebrow labels. The h6-as-eyebrow and h3-as-quote choices skip levels and are semantically weak.
- CTA placement: header (always), hero, intro band, final block. Trial CTA appears about four times. Secondary CTA is Contact Sales (once).
- Pricing: no figures on the homepage. Only a nav/footer link.
- Conversion strategy: phone-first signup (see section 5), social proof with named brands, app-store badges and QR code as alternative path, exit-intent popup.
- Accessibility defects observed [FETCHED]: store badges and social icons have no text alternative.

### 3.2 Pricing `/pricing/` [FETCHED]
- Purpose: self-serve plan choice. Audience: SME owners comparing cost.
- Section order: hero heading; billing toggle; three plan cards; add-ons; "compare all plans" matrix; FAQ accordion; closing trial CTA with phone selector and store links; footer.
- Billing toggle: two options, Quarterly (labelled with a discount percentage) and Annual (labelled with a larger discount percentage). The savings are shown on the toggle itself. No monthly option in the toggle.
- Plans: Starter, Business (badge "Most Popular"), Enterprise. Starter and Business show a base monthly fee plus a per-user fee, with the struck-through list price and the discounted price both visible. Enterprise has no price and a Contact sales CTA. Feature lists are short (3-4 bullets) and use the "Everything in previous plan, plus" pattern.
- CTAs: "Start 7 Day Free Trial" on the two priced plans; Contact sales on Enterprise.
- Add-ons: five or six priced or quote-based extras (location tracking, field CRM, background verification, biometric device, bank verification, online payouts). Prices are per user per month, per user, or per verification. Some gated by plan.
- Comparison matrix: about 16 feature groups (core HR, attendance, fraud prevention, verification, rostering, leave, payroll, statutory, expenses, communication, reports, support, vendor management, access control, APIs, AI add-ons). Uses tick, dash or "Addon" label cells. Whether groups collapse, or whether the header sticks on scroll, is not visible in what I read.
- FAQ: accordion, about nine items. Topics: trial mechanics, plan fit, plan change, add-ons, cancellation, onboarding, consulting, durations, where to purchase.
- Pricing model weakness: base fee plus per-user fee plus add-ons makes the total hard to compute. No calculator or estimator was seen on the page.

### 3.3 Product pages `/operations/`, `/payroll/`, `/hr-and-skills/` [FETCHED]
- Same template for all three: header; hero (h1 = module name, one-line tagline, country selector and phone input, trial button, "7-day free trial, no credit card" line); 4-6 feature sections, each an h2 with a short line and a bulleted list with bold labels; closing CTA ("Start your trial") with the same phone block; QR code and store badges; footer; exit popup.
- Operations: six sections (attendance modes, location punch-in, shifts, live tracking, leave, field visits). Payroll: eight topics (automation, salary structure, statutory compliance, tax, loans, reimbursements, payslips, reports). HR and Skills: four sections (know your staff, documents, communication and alerts, identity verification).
- Defects: the whole feature block is rendered twice on each page (a duplication issue, probably responsive variants or a template bug) [FETCHED]. Some image slots appeared as empty placeholders in the converted text [FETCHED, may be lazy-loading].
- None of these pages have FAQ, testimonials, pricing, screenshots-in-text, comparison, or internal links to related tools. They are thin relative to the homepage.

### 3.4 Biometric devices `/biometric-devices/` [FETCHED]
- Purpose: hardware sales. Section order: hero with trial CTA; three product cards (a face-recognition terminal and two variants of a second device, differing by user and transaction capacity); a single "Buy Now" link to an external store placed after the cards; trial block; app block; footer.
- No prices, no specs table, no FAQ, no per-card CTA. The one Buy Now button is ambiguous about which device it applies to. Hardware purchase goes off-site.

### 3.5 Contact `/contact/` [FETCHED]
- Three separate forms stacked on one page. Heading "get in touch" with one sub-line.
- Form 1 (sales enquiry): enquiry-type select, name, company, country-code select, phone, email, country select, state select (India), city select (three buckets), employee count, implementation timeline select, message. All required except the timeline.
- Form 2 (support/subscription): reason select (upgrade, renew, tech support, other), name, company, country code, phone, email, message.
- Form 3: short form (name, country code, phone, email, message) with no visible heading.
- Phone input: country code is a long separate select; number is a separate text field. No format hint or sample visible.
- Validation: asterisk for required fields only; no inline error text visible in markup. Country list has duplicate entries (two countries each listed twice).
- Locations section: Singapore and Gurugram addresses; support email. Floating Sign Up popup link.
- `/contact-sales/` exists in the sitemap; not fetched.

### 3.6 About `/about-us/` [FETCHED]
- Order: hero (h1 + mission line + trial CTA); client logos (12 brands); investors (four logos); press (six cards, "Read More" links; two cards link to the same article); closing CTA pair (Contact Sales, Start Free Trial); footer.
- No team or leadership section, no numbers beyond a funding mention in press.

### 3.7 Blog index `/blog/` [FETCHED]
- Layout: title and intro, then main column plus sidebar. No featured post. Post entries are text-led: category label, title, date, author, comment link, truncated excerpt; no card thumbnails were reported in the main list.
- Sidebar: search box, categories with counts, recent posts with thumbnails, tag cloud.
- Pagination: numbered, about 61 pages.
- No newsletter form. Only comment form fields on posts. CTAs limited to the header.
- Topic drift: recent posts sampled are about unrelated products (company-data tools, B2B lead tools, an AI video tool). This dilutes topical focus.

### 3.8 Free tools hub `/free-tools/` [FETCHED]
- Order: header; two app-store promo banners above the title; h1 plus intro and "start free trial" link; five category sections (Calculators, Verification and other tools, Free Templates, Operation, HR Templates), each an h3 followed by a card grid; footer; floating Sign Up link.
- Card: whole-card link, h4 title, one-line description. No icon, image, rating or per-card CTA.
- No search, filter or sort despite 150+ tools.
- Content errors: duplicate titles; descriptions that do not match the title for at least two tools.

### 3.9 Tool page sample `/salary-calculator/` [FETCHED]
- Order: header; two store banners; h1 plus one sentence plus trial link; calculator (h2) with seven inputs and one action button; four labelled result values (monthly and annual deductions and take-home); four h3 explainer sections (definition, components list, how it works, benefits list); footer.
- No FAQ, no closing CTA block, no lead capture, no related-tools list. Conversion relies on the header button and the top trial link.
- Calculator needs the user to supply PF and tax numbers by hand rather than choosing a regime or state; that limits usefulness.

### 3.10 Comparison and blog article pages
- Not fetched. Only slugs and counts were read from the sitemap. I cannot describe layout or CTAs for them. The slug pattern shows heavy keyword stuffing (very long, multi-clause URLs with year).

### 3.11 Help Center, Guides, Glossary
- Fetch of the guessed paths returned 404. Not analysed. Real locations unknown.

---

## 4. UX observations

Strengths
- One consistent header and footer everywhere. Simple five-item top nav.
- Every product page opens with the phone-number trial form above the fold, with a reassurance line (7 days, no card).
- Plan names and a "most popular" badge give a clear default choice. Discount is visible on the billing toggle label.
- Add-ons are separated from plans, so the plan cards stay short.
- Large free-tool surface (calculators, templates) feeds organic search.
- Alternative acquisition path: app store badges and a QR code on most pages.

Weaknesses
- Duplicate content blocks on product pages (feature sections repeated twice).
- Product pages lack FAQ, proof, pricing hints and screenshots-with-captions in readable text.
- Biometric page has no price, no specs and an ambiguous single Buy button.
- Contact page has three forms with overlapping purpose; one has no heading; city field offers only three buckets; duplicate countries in the list.
- No search or filter on the tools hub; no related-tool links on tool pages.
- Tool pages have no closing CTA and no email capture.
- Blog has no newsletter, no featured post, off-topic posts, no author or reviewer credibility cues seen.
- Missing alt text on store badges and social icons.
- Pricing: base plus per-user plus add-ons, no estimator; no monthly billing option visible in the toggle.
- Footer Product column omits Biometric Devices; footer has no link to tools, comparisons or popular guides.
- Resource nav items (Help Center, Guides, Glossary) did not resolve at the common URLs I tried.
- Homepage title tag is generic.
- Heading semantics skip levels (h6 eyebrows, h3 quotes, h4 cards).

---

## 5. Conversion-flow analysis

- Primary goal: 7-day free trial, no credit card.
- Primary mechanism: inline mobile-number field with country-code select in the hero and in the closing block of each product page [HTML: `type="tel"`, `inputmode="numeric"`, `autocomplete="tel"`, `name="phone"`; placeholders for mobile number]. Select2 library is loaded for the country select [HTML]. Where the number is sent after the button is pressed is not visible; the header and hero buttons point to tracked redirect links on a separate domain [HTML]. I could not follow them. The next step (OTP, app install, web signup) is unknown.
- Secondary: Start Free Trial in header (always visible when the header is visible), Contact Sales (homepage intro band, About, Enterprise plan), store badges and QR code (hero, closing block).
- Exit-intent: a "Sign Up Now" popup link exists on all pages [FETCHED, markup shows an exit-journey tracking link; the exit trigger itself is INFERRED from the link name and a popup anchor].
- Sticky header uses "show on scroll up" behaviour [HTML data-settings: `ekit_sticky: show_on_scroll_up`], so the trial button reappears when the user scrolls up. Whether a separate mobile sticky bar exists: not seen.
- Funnel entry points: organic via tools and blog (about 150 tools, 60 blog pages, ~15 comparison pages); paid and direct via the home and product pages.
- Leaks: tool and blog pages give only a top-of-page trial link; no lead capture, no next-step suggestions; no comparison of plans from product pages; pricing hidden from home and product pages except via nav.
- Trust assets: client logos, investor logos, press cards, three video testimonials with metrics. Trust blocks are on home and About only, not on pricing or product pages.
- Sales-assist path: Contact Sales plus detailed qualification form (company size, timeline, city) on Contact. Enterprise plan pushes to sales.

---

## 6. Responsive observations

All from HTML/CSS, not from rendering [HTML, INFERRED]:
- Viewport meta is standard (`width=device-width, initial-scale=1`).
- Breakpoints seen in inline/custom CSS: 400, 380, 640/641, 960, 1024/1025, 1279, 1439 and 1600 px. Elementor's own tablet/mobile breakpoints also apply.
- Header: desktop menu switches to hamburger plus off-canvas panel; the header trial button carries Elementor "hidden-tablet, hidden-mobile" classes, so it is likely hidden on small screens (INFERRED from class names). Mobile therefore depends on the hero form.
- Some decorative images are hidden on tablet and mobile. A social-icons group is hidden on desktop and tablet and shown on mobile.
- Hero phone block uses its own class set (`sb-hero__*`, `sb-cta__*`), which suggests custom code rather than the page builder; its mobile layout was not verified.
- Comparison matrix on mobile: unknown. Cannot say whether it scrolls horizontally, stacks or collapses.
- Counters and carousels: JS-driven; mobile behaviour not verified.

---

## 7. Interactions

Seen in content or markup:
- Accordions: FAQ on home (seven items) and pricing (about nine). Markup uses Bootstrap-style collapse ids [FETCHED]. Open-by-default state not known.
- Billing toggle on pricing (two options) [FETCHED]. Price swap behaviour is INFERRED; I did not see it run.
- Dropdown menus on hover (desktop) [HTML].
- Off-canvas mobile menu [HTML, INFERRED].
- Country-code select (Select2 searchable select, flag icon library loaded) [HTML].
- Exit-intent or floating "Sign Up" popup on every page [FETCHED; trigger INFERRED].
- Sticky header that reveals on scroll up [HTML].
- Logo carousel (logos duplicated in markup) and animated metric counters (values start at 0 in static markup) [FETCHED, INFERRED].
- Calculator: button-triggered calculation with four result fields [FETCHED].
- Video testimonials open as external YouTube links, not an in-page modal [FETCHED].

Could not verify: hover/focus states, animation timing, form validation messages, popup timing, toggle animation, carousel speed, any chat widget, cookie banner, keyboard support.

---

## 8. Design-system observations

From homepage HTML only [HTML]. Computed styles were not available because I could not run a browser, so values below are what appear in markup or inline CSS.

- Typography: DM Sans loaded in weights 400, 500, 600, 700 (with an optical-size axis variant) and set as the family on custom blocks. Many other fonts are declared by WordPress presets but are probably unused. Icon set: Font Awesome 6.4 (CDN). Flag icons: flag-icons 7 (CDN).
- Colour: top hex values in the page are mostly flag-icon colours (navy, red, orange, white) and are not brand tokens. The only likely brand/UI values seen are a blue (#1890ff), light blue-grey surfaces (#f3f6fc, #e2e6ed, #d9dfea), a mid grey (#8a93a6, #6e6e73) and a pale blue (#9dbbf3). I did not find Elementor global-colour variables. I cannot state the exact primary button colour or text colour with confidence.
- Spacing and radius: not extractable with confidence (the page builder generates per-element classes; external CSS was minified and bundled and I did not parse it).
- Layout patterns: alternating text/screenshot blocks; eyebrow (small label) above h2; bulleted feature lists with bold lead-ins; card grids for features and AI add-ons; logo strip; testimonial trio.
- Buttons: a filled primary "Start Free Trial" repeated everywhere; a text-link style secondary ("Start free trial →" on tool pages); "Sign In" as plain text.
- Forms: pill/field styling and Select2 widgets; one custom class prefix for the hero input.
- Components: accordion, toggle, plan cards with badge, comparison matrix, off-canvas nav, popup.
- Stack costs: WordPress plus a page builder, several CSS bundles and third-party CDN libraries on one page (page HTML about 437 KB). Performance not measured.
- Page template reuse: product, tool, free-tools and About pages share the same header/footer and hero structure, so the system is consistent but visually repetitive.

---

## 9. Limitations

- I could not run a browser. No screenshots, no computed CSS, no viewport tests, no JS execution, no network inspection.
- WebFetch converts HTML to markdown and a small model summarises it. Details such as exact heading counts, alt text, and hidden elements may be wrong or missing. Counts marked "about" are approximate.
- Only homepage raw HTML was read directly. All other pages were read through the converter.
- Not accessed or not analysed: Help Center, Guides, Glossary (404 at guessed URLs), Careers, Store, Contact Sales, any comparison page, any blog article, any template or download-format page, news-sitemap, sitemap-2, sitemap-3, the signup/app flow, and any logged-in product.
- Sitemap-1 was partly summarised by the tool; totals are estimates. Total site size is therefore unknown.
- Mobile-only layout, scroll-triggered behaviour, popup timing, toggle result and carousels are inferred from markup, not observed.
- Pricing figures were read once and are not reproduced here on purpose. Check the live page before using any number.
- Anything not listed above was not observed.

---

## Top patterns to adopt and weaknesses to beat (5 lines)

1. Adopt: phone-number-first trial form in the hero and closing block, with a one-line "no card, N days" reassurance and an app/QR alternative.
2. Adopt: three plans with a "most popular" badge, discount shown on the billing toggle, add-ons separated from plans, plus a full comparison matrix and FAQ on the same page.
3. Adopt: a large root-level free-tools cluster (salary, PF, ESI, gratuity, letters) as an organic funnel into the trial.
4. Beat: add an estimator for per-user pricing, fix duplicated blocks, give product pages FAQ, proof and screenshots, and show device prices and specs.
5. Beat: add search/filters, related tools, email capture and closing CTAs on tool and blog pages; one clean contact form with inline validation; semantic headings and alt text; a working help/guides/glossary hub.
