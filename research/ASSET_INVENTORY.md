# Asset inventory

## App screens

The owner made the source images for the Google Play listing. They are in the Android repo under `play-store-assets/`. We cropped the phone screen out of each one and saved it as WebP. No screen was redrawn.

The data is demo data: a company called "Test Traders" and three sample staff. No real person or salary is shown.

| File in `public/app/` | Pixels | Bytes | Source image | Shows | Used on (16 December 2026) |
|---|---|---|---|---|---|
| `home.webp` | 720 x 1472 | 54,268 | `phone-screenshots/01-dashboard.png` | Owner home, "Needs your action" | Home, Help, About |
| `attendance.webp` | 720 x 1472 | 58,910 | `phone-screenshots/02-attendance.png` | Owner attendance and calendar | Features, Attendance |
| `payroll.webp` | 720 x 1472 | 58,684 | `phone-screenshots/03-payroll.png` | Payroll for December 2026 | Home, Features, Payroll |
| `finance.webp` | 720 x 1472 | 46,172 | `phone-screenshots/04-finance.png` | Expense claim that waits for a manager | Features, Advances and expenses |
| `ledger.webp` | 720 x 1472 | 32,894 | `phone-screenshots/06-staff-ledger.png` | One person's ledger | Features, Payslips |
| `staff-today.webp` | 440 x 899 | 45,770 | `tablet-screenshots-7in-and-10in/04-tablet-staff-portal.png`, left phone | Staff check-in | Home, Features, Owner, manager and staff |
| `staff-requests.webp` | 440 x 899 | 40,342 | Same file, right phone | Staff claims and advances | Help |


The payslips page shows the staff ledger, because the source set has no payslip image. A real payslip with demo data would be better. The owner must make it.

Crop positions, so the work can be repeated:

- Phone images: left 180, top 312, width 720, height 1472, WebP quality 86.
- Staff portal image: left 791 and left 1359, top 91, width 440, height 899, WebP quality 90.

## Brand files

| File | Size | Source | Used by |
|---|---|---|---|
| `src/app/icon.svg` | 48 x 48 viewBox, 596 bytes | Ledger mark from the app icon, redrawn as vector | Browser tab |
| `src/components/logo.tsx` | Same drawing | Same | Header and footer |
| `src/app/apple-icon.png` | 180 x 180, 2,956 bytes | Made from `icon.svg` on navy | iPhone and iPad home screen |
| `/opengraph-image` (PNG) | 1200 x 630 | Made from `src/app/opengraph-image.tsx`. There is no stored PNG file. | Link previews |

If the mark changes, change both `icon.svg` and `logo.tsx`, then make `apple-icon.png` again.

## Fonts

Inter and Plus Jakarta Sans, through `next/font/google`. Both use the SIL Open Font License. The build downloads them and the site serves them. The visitor's browser does not call Google for fonts.

## Rules

- Do not add stock photos of people as customers, client logos, or a Google Play badge before the listing is public.
- Alt text describes the screen. Do not repeat the caption.
- If the app design changes, replace the screens. Do not edit the numbers inside them.
