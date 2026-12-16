# Website sitemap

Live pages: 16. `src/app/sitemap.ts` builds the XML from `mainNav`, `policyNav` and `features`, so a page added to one of those lists appears by itself.

| URL | Page | Job | Main source |
|---|---|---|---|
| `/` | Home | Say what the app does and who it is for. Lead to the app request. | `features.ts`, `plans.ts` |
| `/features` | Features | Overview with a link to each feature | `features.ts` |
| `/features/attendance` | Attendance | Check-in, day types, approval, overtime | `features.ts` |
| `/features/payroll` | Payroll | Draft, approve, record payment, correct | `features.ts` |
| `/features/advances-and-expenses` | Advances and expenses | Balance, recovery, claims | `features.ts` |
| `/features/payslips` | Payslips | PDF and manual WhatsApp share | `features.ts` |
| `/features/team-roles` | Owner, manager and staff | Who can do what, joining by code | `features.ts` |
| `/pricing` | Pricing | Compare plans and staff limits | `plans.ts` |
| `/help` | Help | Answers for owners and staff | Audit, sections 4 to 14 |
| `/about` | About | What the product is and who to contact | `site.ts` |
| `/contact` | Contact | One form, plus phone and email | `site.ts` |
| `/privacy` | Privacy policy | Data collected, why, where, how long | Audit, sections 11 and 12 |
| `/terms` | Terms and conditions | Rules for use and plans | `site.ts`, `plans.ts` |
| `/refunds` | Refunds and cancellation | Plan refunds and cancellation | `plans.ts` |
| `/delivery` | Delivery of service | How a paid plan is activated. Nothing is shipped. | Audit, section 8 |
| `/delete-data` | Delete your data | How to ask for account and data deletion | Audit, section 12 |

`/contact?topic=access` is the app request. It is the contact page with the topic already chosen, not a separate page.

## System files

| URL | Purpose |
|---|---|
| `/sitemap.xml`, `/robots.txt` | Crawling. All pages are allowed. |
| `/icon.svg`, `/apple-icon.png`, `/opengraph-image` | Browser tab, home screen and link preview |
| Not found, error | Friendly messages with a way back |

## Not built

Blog, free tools, competitor comparisons, web sign-in, web checkout, careers and language versions. See `DECISIONS.md` and the scope in `specs/1-marketing-website/spec.md`.
