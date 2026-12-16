# Information architecture

The URL list is in `WEBSITE_SITEMAP.md`. This file explains how people move through it.

## Navigation

| Place | Items | Source |
|---|---|---|
| Header, 1024px and wider | Logo, Features, Pricing, Help, About, Contact, main button | `mainNav`, `primaryCta` |
| Header, below 1024px | Logo and a Menu button. The menu holds the same links and the main button. | Same |
| Footer | Contact details, then Features, SalarySaathi and Policies | `features`, `mainNav`, `policyNav` |

Rules:

- The header is flat. There are no dropdown menus. `/features` is the hub for the five feature pages.
- The footer links to every page except the home page and the Features overview, which the header links to.
- Policies are in the footer only. They are not buying pages.

## Main journeys

| Visitor | Path | End |
|---|---|---|
| Owner who is new to the app | Home, a feature page, Pricing | Request the app |
| Owner who compares cost | Pricing | Request the app, or contact for more than 75 staff |
| Owner with one worry, for example advances | Search, feature page | Request the app |
| Staff member with an invite code | Help | Finds how to sign in and join |
| User who wants data removed | Footer or Google Play, Delete your data | Sends a request |
| Payment or Play reviewer | Footer, policies, Contact | Finds policies, prices and contact details |

## Page order of content

1. **Home:** what it does, a real screen, how a month works, features, staff roles, fit check, price summary, main button.
2. **Feature page:** what it does, a real screen, main points, good to know (the limits), steps, main button.
3. **Pricing:** paid plans are not on sale yet, plan comparison, how staff are counted, what happens when a plan ends, questions.
4. **Help:** questions grouped by task. Native disclosure, so it works without JavaScript.
5. **Contact:** one form with a topic, then phone and email.
6. **Policies:** plain headings and a last-updated date. The page says how to contact us.

The limits come before the last button on a feature page. A visitor must see them before they ask for the app.

## Cross-links

- Feature pages link to pricing through the closing band.
- Pricing links to terms and refunds.
- Privacy links to the data deletion page.
- Help links to contact.

## Search

- One topic, one page, one `h1`, and a unique title and description.
- Each page has a canonical URL. `/contact?topic=access` uses `/contact` as its canonical.
- No FAQPage markup. See decision 4 in `DECISIONS.md`.
