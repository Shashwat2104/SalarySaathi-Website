# Design system

Source of truth: `src/app/globals.css` (tokens) and `src/components/ui.tsx` (components). If this file and the code differ, the code is right.

## Idea

The motif is the paper salary ledger: ruled lines and one saffron margin line. Navy, saffron and green come from the app icon and the payslip header (#16335B in the app). The app screens give the pages their detail, so decoration stays small.

## Colour

Ratios use the WCAG 2.x formula and the hex values in `globals.css`, rounded to two decimals. Text needs 4.5:1. Large text and control borders need 3:1.

### Text and controls

| Pair | Ratio | Use |
|---|---|---|
| `ink` #0f1b2d on white | 17.28 | Body text |
| `ink` on `paper` #f5f7fa | 16.11 | Body text |
| `ink-soft` #47556a on white | 7.57 | Secondary text |
| `ink-soft` on `paper` | 7.05 | Secondary text |
| `navy` #16335b on white | 12.66 | Links, focus outline. Same ratio for white on navy. |
| `navy` on `paper` | 11.80 | Links |
| white on `navy-deep` #0e2444 | 15.50 | Footer, button hover |
| `navy-soft` #cbd7e8 on `navy` | 8.70 | Secondary text on navy |
| `navy-soft` on `navy-deep` | 10.65 | Footer text |
| `ink` on `saffron` #f0a11b | 8.08 | Saffron button |
| `saffron` on `navy` | 5.92 | Focus outline and accents |
| `saffron` on `navy-deep` | 7.25 | Focus outline in the footer |
| `amber-ink` #8a4b06 on `saffron-soft` #fdf1da | 6.08 | Notices |
| `green` #047857 on white | 5.48 | Money, approved, ticks |
| `green` on `paper` | 5.11 | Same |
| `green` on `mint-soft` #e9f8f1 | 5.00 | Approved state |
| `ink` on `mint` #a7e8cb | 12.39 | Selected state |
| `mint` on `navy` | 9.07 | Ticks on navy |
| `danger` #b42318 on white | 6.57 | Form errors |
| `field` #64748b on white | 4.76 | Input borders |
| `field` on `paper` | 4.43 | Input borders. Too low for small text. |

### Do not use as text

| Pair | Ratio | Rule |
|---|---|---|
| `saffron` on white | 2.14 | Decoration only |
| `saffron` on `paper` | 1.99 | Decoration only, such as the ledger spine |
| `green` on `mint` | 3.93 | Use `ink` on `mint` |
| `green` on `navy` | 2.31 | Use `mint` on navy |
| `rule` #d7dee8 on white | 1.35 | Hairlines only. Never the only edge of a control. |
| `navy-line` #35527c on `navy` | 1.60 | Hairlines only |

Colour never carries meaning alone. Add a word or an icon.

## Type

| Token | Size | Use |
|---|---|---|
| `text-display` | 36 to 64px | `h1` |
| `text-title` | 28 to 44px | `h2` |
| `text-heading` | 20px | `h3` |
| `text-lead` | 17 to 20px | Lead paragraph |
| `text-base` | 16px | Body |

Plus Jakarta Sans is for headings and Inter is for text. `next/font` serves both from our own domain. Sentence case. No small uppercase labels above headings. Use the `money` utility for rupee columns so the digits line up.

## Space and shape

- Page width: 1152px maximum, with 20px sides on a phone and 32px from 640px.
- Section: 64px top and bottom, 96px from 640px.
- Radius: 10px for controls (`rounded-control`), 16px for cards (`rounded-card`).
- Shadow: `shadow-float`, for phone frames and the mobile menu only.
- `ledger-lines`: a rule every 40px. Use it behind page heroes, not behind long text.

## Components

| Component | Use |
|---|---|
| `Container`, `Section` | Width and vertical rhythm. Tones: white, paper, navy. |
| `PageHero` | Top of every inner page. Holds the only `h1`. |
| `SectionHeading` | `h2` with an optional lead |
| `ButtonLink`, `buttonClass` | Four styles: primary, saffron, outline, outlineOnNavy. 48px tall. |
| `PhoneFrame` | A real app screen. Alt text is required. |
| `CheckList` | Short true statements |
| `FaqList` | Native `details`. Works without JavaScript. |
| `CtaBand` | Last block of a marketing page, once |
| `Prose` | Policies |
| `JsonLd` | Structured data, escaped |

## Layout rules

- Choose the layout from the content: ruled rows for steps, a table for limits, a definition list for terms, a screen beside text for a feature. Do not repeat grids of identical icon cards.
- Start at 360px with no sideways scroll. A wide table scrolls inside its own box or becomes rows.
- Touch targets are at least 44px.

## Accessibility and motion

- Target: WCAG 2.2 AA.
- Focus is a 3px outline with a 3px offset: navy on light areas, saffron inside `.on-navy`.
- A skip link is the first item. Headings go in order.
- The only motion is colour change, the disclosure icon and a small arrow move in the home page feature list. `prefers-reduced-motion` turns it off.
