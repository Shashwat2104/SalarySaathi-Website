# SEO and metadata

## Key correction to the brief
**FAQPage is NOT still eligible for Google rich results.** Google's docs say the FAQ rich result "will no longer appear in Google Search starting May 7, 2026" (notice added May 8, 2026), and the FAQ documentation was removed on June 15, 2026 ("The FAQ rich result feature is no longer shown in Google Search results"). Source (changelog section of the page): https://developers.google.com/search/docs/appearance/structured-data/faqpage. Do not add FAQPage JSON-LD for SEO gain. Plain visible FAQ text is still fine.

## Google structured data
- Software app is still documented. Required: `name`, `offers.price` (0 for free; add `priceCurrency` if above 0), and `aggregateRating` or `review`. Recommended: `applicationCategory`, `operatingSystem`. MobileApplication and WebApplication are supported subtypes. https://developers.google.com/search/docs/appearance/structured-data/software-app
- Do not add a fake `aggregateRating` or `review`. Misleading markup can cause a manual action. Only mark up visible content, and JSON-LD is the recommended format. https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Organization: no required properties. Recommended: `name`/`alternateName`, `url`, `logo`, `address`, `telephone`, `contactPoint`, `email`, `sameAs`, `description`. Logo must be at least 112x112 px, crawlable, in a format Google Images supports, and legible on a white background. https://developers.google.com/search/docs/appearance/structured-data/organization
- Google's search gallery still lists Software app and Organization. FAQ is not listed. https://developers.google.com/search/docs/appearance/structured-data/search-gallery
- Next.js recommends a native `<script type="application/ld+json">` in `layout.js` or `page.js`. Escape `<` as `\u003c` in the `JSON.stringify` output to prevent XSS. It suggests validating with the Rich Results Test and the Schema Markup Validator. https://nextjs.org/docs/app/guides/json-ld (lastUpdated 2026-03-02)

## Open Graph
- Required: `og:title`, `og:type`, `og:image`, `og:url`. Recommended image properties: `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt`. The spec says a page that sets `og:image` should set `og:image:alt`. https://ogp.me/

## Next.js App Router metadata
- Latest major as of 2026-12-16 is Next.js 16 (released 2025-10-21). The latest minor is 16.5 (2026-12-02). A security release was published 2026-12-15. https://nextjs.org/blog , https://nextjs.org/blog/next-16 , https://nextjs.org/blog/december-2026-security-release
- Export a `metadata` object or `generateMetadata` from `layout.js` or `page.js`. `generateMetadata` can be streamed after the initial UI if it is dynamic. https://nextjs.org/docs/app/api-reference/functions/generate-metadata (lastUpdated 2026-12-01)
- `metadataBase` is normally set in the root layout. It lets relative URL fields resolve to full URLs. Absolute URLs ignore it. Set it explicitly when using relative URLs. Without it, social images use a fallback origin and can produce a warning. Same page as above.
- An explicit `openGraph.images` or `twitter.images` in metadata overrides file-based `opengraph-image` files. Same page as above.
- In v16, `params` and `searchParams` are Promises in `generateMetadata`. https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- `app/sitemap.ts` returns `MetadataRoute.Sitemap`. Fields: `url`, `lastModified`, `changeFrequency`, `priority`, `alternates.languages`, `images`, `videos`. It is a Route Handler cached by default. With Cache Components enabled, `lastModified: new Date()` makes it generate on every request unless you use `'use cache'` and `cacheLife`. Google's limit is 50,000 URLs per sitemap. https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap (lastUpdated 2026-11-26)
- `app/robots.ts` returns `MetadataRoute.Robots` with `rules` (`userAgent`, `allow`, `disallow`, `crawlDelay`), `sitemap`, and `host`. `other` for non-standard directives was added in v16.3.0. https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots (lastUpdated 2026-05-01)

## Core Web Vitals (75th percentile of page loads, split by mobile and desktop)
- Good: LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1. https://web.dev/articles/vitals (last updated 2024-10-31)
- Poor: LCP above 4 s, INP above 500 ms, CLS above 0.25. Between good and poor is "needs improvement". https://web.dev/articles/defining-core-web-vitals-thresholds
- INP replaced FID as a Core Web Vital. The web.dev vitals page is dated 2024 and I found no newer threshold change.

## Currency of sources
Next.js docs pages carry lastUpdated dates from 2026-03 to 2026-12. The Google software-app, organization and structured-data policy pages show no last-updated date in the fetched text. The Google FAQ page does show a 2026 changelog.

## Not confirmed

- I could not confirm whether FAQPage markup is still valid on schema.org or is harmless for non-Google consumers. The fetched Google text did not say. I read only the first 100,000 of 210,563 characters of the Google FAQ page.
- I did not fetch schema.org pages for SoftwareApplication, MobileApplication, Organization or FAQPage. All schema claims come from Google Search Central.
- I could not find a last-updated date on the Google software-app, organization, sd-policies or search-gallery pages. I could not check whether Google changed software-app eligibility in late 2026.
- I did not verify whether web.dev or Google changed Core Web Vitals thresholds after 2024-10-31. I found no sign of a change.
- I did not read the full Next.js 16.4 and 16.5 release notes for metadata-related changes. I checked only the metadata, sitemap and robots reference pages.
- The user's pasted contact details (email, phone, address, salary.whishpertales.store) were not used in any search or request. I did not check the live site.
