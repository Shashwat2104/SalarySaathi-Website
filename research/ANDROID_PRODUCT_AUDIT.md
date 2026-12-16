# SalarySaathi Android app: product audit

Source: `C:\Users\atul7\OneDrive\Desktop\my-work\SalarySaathi` (read only). Version 1.1, versionCode 2 (`app/build.gradle.kts`).
Method: code reading only. I did not run Gradle, tests, emulators or the app. Test status below comes from reading the tests and the repo's own docs.
Paths are relative to the Android folder. Line numbers are from the files as read.

## 1. Project structure

| Path | Content |
|---|---|
| `app/src/main/java/com/example/` | Kotlin app: `auth/`, `data/{model,repository,preferences,remote}`, `domain/`, `notifications/`, `payments/`, `ui/{screens,components,navigation,theme,viewmodel}`, `utils/` |
| `app/src/main/res/` | English strings only (`values/`), fonts, icons, FileProvider paths |
| `app/src/test/` | JVM, Robolectric and Firestore-emulator unit tests |
| `app/src/androidTest/` | One placeholder `ExampleInstrumentedTest` |
| `app/src/debug/` | Local emulator harness (debug only, signs in with email and password on emulators) |
| `firestore.rules`, `firestore.indexes.json`, `firebase.json` | Database security rules |
| `functions/` | Node 22 backend: notifications, Razorpay orders/verify/webhook, daily reminders, selfie cleanup, plus rules tests |
| `docs/`, `qa/`, `.github/workflows/` | Design notes, QA agent scripts, cron jobs for reminders and selfie cleanup |
| `play-store-assets/` | Images only: 512 icon, feature graphic, 6 phone and 4 tablet screenshots. No listing text file exists. |

Largest files: `SalarySaathiRepository.kt` (3528 lines), `StaffPortalScreens.kt` (2366), `SalarySaathiViewModel.kt` (1855), `SalarySaathiApp.kt` (1618).

## 2. Tech stack

- Kotlin, Jetpack Compose, Material 3, Navigation Compose, Coil. minSdk 24, targetSdk and compileSdk 36. Java 11.
- applicationId `com.aistudio.salarysaathi.kmpvqr` (an AI Studio generated id). Release build has `isMinifyEnabled = false`. `allowBackup="true"` (AndroidManifest).
- Firebase: Firestore (named database, id from `firestore_database_id`), Auth, Cloud Messaging, App Check (reCAPTCHA provider in release, debug provider in debug; `AppCheckInit.kt`).
- Google sign-in: Android Credential Manager and `googleid`.
- Razorpay Checkout SDK (`razorpay.checkout`). Play Services Location. No CameraX (those lines are commented out). No Room, no DataStore, no Retrofit.
- Backend (`functions/`): `firebase-admin` 13, `firebase-functions` 7, Node 22. It has three deploy shapes in the repo: Firebase Cloud Functions (`index.js`, region `asia-southeast1`), a Vercel HTTP server (`api/*.js`, `vercel.json`), and a Render service (`render.yaml`). GitHub Actions run reminders and selfie cleanup on a schedule for the "Spark plan" case.
- Build inputs from `.env`: Razorpay test key id, Razorpay live key id, backend base URL, notification webhook URL. I did not open `.env`.

## 3. User roles

| Value | Where | Used? |
|---|---|---|
| `WorkspaceRole` OWNER / MANAGER / STAFF | `SalarySaathiModels.kt:36`; drives navigation, queries, rules | Yes. These are the real roles. |
| `UserRole` ADMIN ("Owner / Admin"), MANAGER, ACCOUNTANT, SUPERVISOR, STAFF, EMPLOYEE | `SalarySaathiModels.kt:42` | Not as a permission. It is only the `Employee.role` text field. The only value ever written is the default `EMPLOYEE` (`SalarySaathiModels.kt:393`, `SalarySaathiRepository.kt:938`, `EmployeesScreen.kt:441`). No screen offers Accountant, Supervisor or Admin. `firestore.rules` gives these values no rights. |

So the product has three roles: Owner, Manager, Staff. Do not advertise Admin, Accountant or Supervisor roles.

Role assignment:
- Owner: whoever registers the company. The rules treat the owner as `request.auth.uid == {userId}` in the path `users/{userId}/companies/...` (`firestore.rules:15`). There is no role field.
- Manager and Staff: a person sends a join request with the company join code. The owner approves and picks Manager or Staff (`approveJoinRequest`, repository line 699; rules lines 326-358). Requests may only be created with `assignedRole == 'STAFF'` (rules line 340). The owner can later change a member's access (`changeMemberAccess`, repository line 911, with an `access_change_role` button at `EmployeesScreen.kt:1164`). This corrects an older statement in `docs/roles-and-permissions.md` that said no screen exists.

## 4. Sign-in methods

Exactly one method in the release app: **Sign in with Google** (Credential Manager, then `signInWithCredential`). Evidence: `auth/GoogleAuthHelper.kt:75,141`; `AuthScreen.kt` has one button, `google_sign_in_button`. A silent auto sign-in with an already authorised Google account runs on start (`attemptAutoSignIn`).
Not present: phone OTP, email and password, anonymous sign-in, Apple. A grep for these found one match only: `src/debug/.../EmulatorHarnessProvider.kt:31` (email and password, debug builds, local emulator, "not committed"). Release builds do not contain it.
Staff and managers must also have a Google account. Staff phone numbers are collected as data but are not used to log in.

## 5. What each role can and cannot do

Source of truth: `firestore.rules`. The UI hides more than the rules deny. Rules are the limit. Line numbers are from the current file.

| Area | Owner | Manager (active member, role MANAGER) | Staff (active member) |
|---|---|---|---|
| Company, branding, branches, invite code | Full (rules 287-308, 361-366) | Read company and branches only | Read company and branches only |
| Members and join requests | Create, approve, reject, change role, remove (311-358) | None | Can send or cancel own request (330-357) |
| Employees | Full (369-391) | Read employees whose `managerUids` contains them (370-373). The app adds every manager to every employee, so in practice a manager reads all staff | Read only own record |
| Attendance | Create and edit any; delete (394-457) | Submit own check-in. Approve or reject team check-ins that are PENDING, not own. The rules allow 24 h from creation (423-443), but the app allows the same day only (`SalarySaathiRepository.kt:1517`) | Submit own check-in as PENDING_APPROVAL, one record per day (404-421). Re-submit after rejection (444-453) |
| Advances | Create, approve (may grant less than requested), delete (460-500) | Request own, read own only | Request own, read own only |
| Expenses | Create, final approve or reject, mark reimbursed (522-578) | Submit own (not category OTHER). First review of team claims, not own (568-574) | Submit own (not category OTHER). Read own |
| Payroll periods | Full; delete only DRAFT (581-587) | None | None |
| Payroll records | Create (PENDING only), approve, pay, reverse, reopen. PAID is locked except payslip and WhatsApp status fields (590-648) | Read records of all staff. Approve a PENDING draft for other staff, never own (636-645) | Read own records only |
| Payroll corrections | Owner creates (651-679) | Read own | Read own |
| WhatsApp logs | Owner only (682-688) | None | None |
| Audit logs | Owner reads. Members can append; edits and deletes denied (691-706) | Append only | Append only |
| Payment records | Owner only; immutable (709+) | None | None |
| Plan fields (`planTier`, `planValidUntil`) | Cannot be changed from the client after creation (rules 296 and 300-302). Only the payment server changes them | None | None |

Other facts:
- Staff and managers can read and write only their own employee-linked records (`isOwnEmployeeId`).
- A manager role gives a manager the same Staff tabs plus an Approvals tab (`SalarySaathiApp.kt:267-272`). Owner tabs: Home, Staff, Attendance, Finance, Payroll (`:251-257`). Staff tabs: Today, Requests, History (`:260-264`).
- The owner has no selfie check-in screen; the owner marks attendance by hand.
- The rules do not check that a selfie or GPS exist. That rule is only in the app (`StaffPortalScreens.kt:924-926`).
- Known gap in `docs/roles-and-permissions.md`: a removed manager may keep read access through old `managerUids` on records. I did not re-verify this.

## 6. Main workflows

1. **Onboarding**: Google sign-in, then register a company (name, business type, address, phone, optional GSTIN, working days per month default 26, overtime multiplier default 1.5, optional EPF) or join one with a code. A guided tour shows on first use (`OnboardingTourDialog.kt`).
2. **Staff setup**: owner adds staff manually or approves a join request. Fields include code, name, mobile, WhatsApp number, department, designation, daily or monthly pay, joining and leaving date, overtime rate, EPF flag, bank account, IFSC, UPI id, branch.
3. **Attendance**: staff or manager checks in with a selfie and GPS, and the request goes to a manager or the owner for approval (`StaffPortalScreens.kt`). The owner can mark each day, mark all present or weekly off, use a calendar, and apply a date range of up to 62 days (`AttendanceRangePlanner.kt`, `BulkAttendanceRangeSheet.kt`). Statuses: Present, Absent, Half day, Paid leave, Unpaid leave, Weekly off, Holiday. Overtime hours are recorded.
4. **Advances**: owner gives an advance, or staff requests one and the owner approves. Recovery modes: full in next payroll, fixed instalment, manual. A ledger of transactions is kept (`EmployeeLedgerScreen.kt`).
5. **Expenses**: staff submit a claim with an optional receipt photo. Manager reviews, then owner approves. Settlement is either added to pay or deducted from pay.
6. **Payroll**: owner generates a draft per month, edits, approves, then marks paid by UPI, bank transfer, cash or Razorpay. Paid records are locked. Later fixes go through payroll corrections that carry into the next month. A "custom salary slip" mode lets the owner type the salary parts by hand.
7. **Payslips**: PDF is made on the phone, then shared. WhatsApp is a hand-off (see section 9).
8. **Reports**: payroll summary, EPF summary, bills to repay, advances due, WhatsApp log, audit log. I found no CSV, Excel or PDF export of reports.
9. **Notifications**: in-app panel, plus push through FCM (section 10).
10. **Settings**: company edit, branding, branches, invite code, notification status, appearance, plan and billing, sign out, replay the tour.

Payroll rules (`domain/PayrollEngine.kt`):
- Counts only APPROVED attendance (line 61-65).
- Daily staff: payable days times daily wage (83-87). Monthly staff: salary divided by working days per month (default 26), with proration for joining or leaving and unpaid days taken off (88-123).
- Overtime: staff rate, or daily equivalent divided by 8 times the company multiplier (125-134).
- Gross = base + overtime + bonus + incentive + other additions. Reimbursements are separate. Net pay below zero becomes 0 and the shortfall carries forward (205-214).
- EPF: employee share only, rate times base pay capped at Rs 15,000, when both company and employee flags are on (181-186).

## 7. Plan tiers and limits (verified)

Source: `SalarySaathiModels.kt:15-25`, `PlanStatus.kt`, `functions/src/razorpay.js:11-14`, `docs/superpowers/specs/2026-12-15-plan-visibility-and-limits-design.md`.

| Tier | Active staff limit | Price | Sold in app? |
|---|---|---|---|
| Free | 5 | Rs 0 | default |
| Starter | 10 | Rs 199 a month | yes |
| Business | 75 | Rs 499 a month | yes |
| Enterprise | no limit in code (`Int.MAX_VALUE`) | "Custom" | no. It exists in the model and rules only. `canBuy` returns false for price 0 |

Your figures are correct. Details:
- Only active staff count; managers with a staff record count too. The limit blocks adding staff, approving a join that creates a staff record, and re-activating a person (design doc).
- A plan lasts one calendar month from payment. There is no auto-renewal. Renewing before the end date adds a month. Upgrading Starter to Business starts a fresh month with no credit for unused days. After the end date the app applies Free limits and keeps all data.
- The limit is enforced in the app and the view model only. The rules do not check it. The design doc states a modified app can bypass it.
- The owner cannot write `planTier` or `planValidUntil` from the client (rules 296, 300-302). Only the payment server does.

## 8. Payments

Two purposes: plan purchase and salary payment.
- **Plan purchase**: the app asks the backend for a Razorpay order (`/orders`), opens Razorpay Checkout, then calls `/verify`. The server checks the signature, reads the order at Razorpay, and activates the plan once per payment. A signed `order.paid` webhook covers the case where the app never gets the reply (`functions/src/razorpay.js`).
- **Test mode only today**: the server rejects LIVE with "Razorpay LIVE mode is not configured" (`razorpay.js:19-27`) and only reads `RAZORPAY_TEST_*` variables. The Test and Live switch is shown only in debug builds (`RazorpayBillingSheet.kt:175`). `Company.razorpayEnvironment` defaults to TEST. The design doc says "public builds have taken no real payments" and lists live keys, live mode and a Google Play billing rules check as work still needed before real sales. I could not see whether a deployed server has live keys.
- **Salary "Razorpay" option**: it opens Razorpay Checkout for the net amount (`PayrollScreen.kt:1229-1240`). This is a payment collection flow. I found no payout API, no beneficiary set up, and no use of the stored bank, IFSC or UPI fields. Do not call it "pay staff salary from the app". The other methods (UPI, Bank transfer, Cash) only record how the owner paid outside the app.
- Play policy risk (not a code fact): selling in-app plans through Razorpay instead of Google Play Billing may break Play rules. The design doc flags it as unchecked.

## 9. WhatsApp and payslips

- WhatsApp: the app builds a text message and a PDF, then opens WhatsApp or WhatsApp Business through an Android share intent, with the staff number as a hint (`utils/WhatsAppDeliveryHelper.kt`). The owner must tap Send. The status saved is "QUEUED" shown as "Opened in WhatsApp". The enum comment says the app cannot confirm the user tapped Send (`SalarySaathiModels.kt:159`). Rules still accept SENT and DELIVERED values, but `docs/ux-audit.md` says the app no longer writes them. There is no WhatsApp Business API and no automatic sending.
- Payslip PDF (`utils/PayslipPdfGenerator.kt`): made on the phone with `PdfDocument`, one A4 page (595 x 842), saved in app files, shared through FileProvider. Header colour is a fixed navy (#16335B) with a green accent. Branding: company header text (max 120 chars), footer (max 300), optional PNG or JPEG logo (max 150 KB), address, phone and GSTIN in the subtitle (`DocumentBranding.kt`). The default footer is "This is a computer-generated salary statement. No signature required." Brand colour customising of the PDF was not found. The PDF shows advance deduction and balance.
- The PDF needs no network.

## 10. Notifications

- Android permission `POST_NOTIFICATIONS`, asked once at first launch (`MainActivity.kt`). Channel `salarysaathi_events`, "Payroll & approvals", high importance. If denied, the in-app panel still shows every item (`PushMessagingService.kt:145-149`).
- Server creates in-app notification documents and FCM pushes on writes to expenses, advances, attendance, payroll records, adjustments, join requests, memberships, audit logs, advance transactions, payroll periods, WhatsApp logs, employees and payment transactions (`functions/index.js:46-67`).
- Daily reminders at 11:00 IST (`index.js:84`, or GitHub cron `30 5 * * *`): staff with no attendance today, approvals waiting more than 24 hours, last month's payroll not generated from day 3. Reminders skip Sundays and holidays (`reminders.js`).
- The app also posts a hint to an optional webhook (`NotificationWebhookClient.kt`) for the free-hosting case. Content is not sent by the client. The server rebuilds it from Firestore.
- Device push tokens are stored in `users/{uid}/devices`, and removed on sign-out when online.

## 11. Android permissions and why

| Permission | Why | Code |
|---|---|---|
| `CAMERA` | Selfie for attendance. The app launches the system camera app (`ACTION_IMAGE_CAPTURE`) with front-camera hints. Also used for expense receipts. Gallery picker is the fallback. Camera is not required (`uses-feature required=false`) | `LocationAndImageHelper.kt:126`, `StaffPortalScreens.kt:414-423` |
| `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION` | One GPS reading at check-in, shown as an address. It is read on a check-in only, not in the background. Required to submit | `LocationAndImageHelper.kt:43`, `StaffPortalScreens.kt:446-471` |
| `POST_NOTIFICATIONS` | Push alerts | `MainActivity.kt` |
| `INTERNET`, `ACCESS_NETWORK_STATE` | Firestore, backend, offline banner | `OfflineBanner.kt` |

No background location, no contacts, no storage permission. The `queries` entries allow detecting WhatsApp, WhatsApp Business and PDF apps. A rationale and an "Open settings" button show after a permanent deny (`docs/ux-audit.md` C1).

## 12. Data collected (for a privacy policy)

| Data | Who | Stored where | Retention |
|---|---|---|---|
| Google account email, display name, Firebase uid | all users | Firebase Auth; email copies in company, join request and audit records | Until deleted by the owner or Firebase. No in-app account deletion found |
| Phone numbers (staff mobile, WhatsApp, company phone, join-request phone) | owner, staff | Firestore (employee, company, join_requests) | Until record deleted |
| **Selfie** (JPEG, resized to at most 360 px, about 50 KB, base64 text) | staff, managers | **Inside the attendance document in Firestore** (`selfieBase64`, rules cap 80,000 chars, rules line 105). No Cloud Storage. Also a temporary file in the app cache | **Auto-deleted after 7 days** by the cleanup job (`functions/src/selfieCleanup.js:24`); the attendance record stays and gets `selfieDeletedAt`. Job runs daily 02:30 IST (Cloud Function or GitHub cron `0 21 * * *`). I could not see whether it is live. If the job is not deployed, selfies are kept without limit. Owner can also clear a day, which deletes photo and location (`strings_people.xml:222`) |
| GPS latitude, longitude, address text | staff, managers | Attendance document | **No automatic deletion found.** Location stays with the attendance record |
| Salary, wages, payroll records, advances, expenses, receipts (photo base64 up to 80,000 chars) | all | Firestore | No retention rule found |
| Bank account number, IFSC, UPI id | staff (entered by owner) | Employee document, plain text | No retention rule found. Not used for any payout |
| Company name, address, GSTIN, logo (base64, up to 210,000 chars) | owner | Firestore | Until deleted |
| FCM device token, app version | all | `users/{uid}/devices` | Removed on sign-out when online |
| Audit log (who did what, email) | all | Firestore, append only | Cannot be deleted by rules |
| Payment records (Razorpay ids, signature, amounts) | owner | Firestore | Immutable |
| Appearance settings, custom fonts | each user | Device only (SharedPreferences, private files) | Until uninstall |
| Notification-asked flag | device | excluded from backup | |

Other: Razorpay (checkout), Google (sign-in, FCM, Play Services location) and Firebase are third-party processors. Firestore data is under `users/{ownerUid}/companies/...`; the Cloud Functions region is `asia-southeast1`; the Firestore database location was not found. No privacy policy file or URL exists in the repo (a text search found none outside docs about UX). Android backup is on, so app data may be backed up by Google.

## 13. Offline behaviour

- Firestore's default local cache is used (no custom settings found). Writes queue offline and send later.
- An offline banner says "No internet. You can keep working; changes are sent when you are back online." (`strings_common.xml:80`, `OfflineBanner.kt`).
- Sign-out checks for unsent writes and warns (`pendingWritesSent`, repository line 87).
- A slow-save message appears (`messages_slow_save`).
- `docs/issue-15/phase-9-final-review.md` records only attendance queued offline as tested on a phone. Other forms were not tested offline.
- Needs network: Google sign-in, plan purchase, Razorpay, push, join-code lookup, selfie cleanup. The PDF works offline. WhatsApp needs the WhatsApp app.

## 14. Languages, themes, accessibility

- **Language: English only.** One `res/values` folder, no translations. WhatsApp text and PDF text are English. `docs/ux-audit.md` lists Hindi as a future opportunity (C3). The company number format uses the en-IN locale and the rupee sign. A Jarvis AI assistant appears in `qa/.../06-jarvis-ai-assistant.md`, but I found no such code in the app. Do not claim it, voice input, or Hindi.
- Themes: 8 built-in (Field Ink default, System Auto, Quiet Paper, Midnight Graphite, Warm Sand, Forest Ledger, Ocean Slate, High Contrast). Users can add custom colour themes and upload custom fonts (TTF/OTF). 5 built-in fonts. Four font sizes (Small to Extra large). Settings are saved per user on the device (`UserAppearancePreferences.kt`).
- Accessibility work is documented (contrast fixes, 48dp targets, TalkBack semantics). A full TalkBack walkthrough was not done (`docs/ux-audit.md` section 5). RTL is declared (`supportsRtl`) but no RTL language exists.

## 15. Tests and verification status (read, not run)

I did not run any test. Evidence is from reading.
- JVM unit tests (`app/src/test`): about 190 `@Test` methods in about 35 files. Strong coverage: `PayrollEngineTest` (18), `SalarySettlementTest` (18), `CustomSalarySlipTest` (13), `PlanStatusTest` (11), `RazorpayGatewayTest` (4), form, theme, contrast and role-bar tests.
- Emulator tests with the real rules (`data/repository/*EmulatorTest.kt`, `SalarySaathiRepositoryRuleTest`): join approval, role-based access, payroll lifecycle, bulk range attendance, owner access. They need the Firebase emulator.
- Backend tests (`functions/test`, `functions/rules.test.js` about 1400 lines): Razorpay orders and verify, webhook, reminders, selfie cleanup, push and in-app delivery, notification events, firestore rules.
- Repo docs state 123 passing tests at one earlier commit and 59 of 59 at another. These counts are old. The repo also records that instrumented (`androidTest`) tests never ran, and the only androidTest file is a placeholder.
- **No tests found** for: `PayslipPdfGenerator`, `WhatsAppDeliveryHelper`, `LocationAndImageHelper`, `GoogleAuthHelper`, camera and location permission flows, push display, Razorpay checkout on a device, or the plan purchase end to end against live Razorpay. Selfie cleanup has an emulator test, but not a deployed-job test.
- CI: `.github/workflows` has an Android replay regression flow and a QA agent flow; I did not check their run history.
- Phone checks (Oppo, Samsung) are recorded in `docs/ux-audit.md` and `docs/issue-15/*`. These are manual evidence from the repo authors, not from me.

## 16. Limitations (state these honestly)

1. Google account is required to sign in. No phone OTP.
2. English only.
3. Payments for plans are in Razorpay test mode in the repo. Real money is not set up on the server.
4. Salary via Razorpay is not a payout to staff.
5. WhatsApp is a manual share. Delivery cannot be confirmed.
6. Payroll compliance is thin: only an employee EPF share (flat percentage on base up to Rs 15,000), no ESI, no TDS, no professional tax, no gratuity, no employer contribution, no challan or return files. The EPF report's "total" doubles the employee share as an estimate (`ReportsAndLogsScreen.kt:184-189`).
7. Attendance is selfie plus a single GPS reading. No geofence, no distance check, no face matching, no biometric device, no liveness check, no QR or Wi-Fi check. The photo comes from the phone camera app, so a gallery photo is accepted as a fallback. Staff can also check in from anywhere.
8. Staff limit and plan state are enforced by the app, not the rules.
9. No report export (CSV, Excel). Only the single-payslip PDF.
10. No in-app account or data deletion found.
11. Single device type: Android phone and tablet. No iOS app and no web app were found.
12. Selfies and receipts are stored as base64 in Firestore, with size caps. Selfies auto-delete after 7 days only if the cleanup job runs.
13. The app id is an AI Studio style id. Release build is not minified.
14. Free-tier hosting (Render, Vercel, GitHub Actions) is used for notifications, payments and cleanup. Which host is live is unknown to me.
15. `docs/roles-and-permissions.md` was written for a bug and may be stale. Rules line numbers there differ from the current file by 11 to 24 lines.
