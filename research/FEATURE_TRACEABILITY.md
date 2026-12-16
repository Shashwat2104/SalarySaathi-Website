# SalarySaathi: feature traceability

Source: Android app `C:\Users\atul7\OneDrive\Desktop\my-work\SalarySaathi` (read only). I read the code and tests. I did not run any test, so "A" means a test exists in the repo or the code path is complete and I read it. It does not mean I saw it pass.

Status key: **A** implemented and verified by tests or clear evidence. **B** implemented but incomplete. **C** UI only. **D** planned, unused or absent.
Paths are relative to the Android folder. Line numbers are from the files as read.

## 1. Feature table

| Feature | Description | Role | Entry point | Dependencies | Status | Evidence (file:line) | Safe to advertise |
|---|---|---|---|---|---|---|---|
| Google sign-in | Single sign-in method, Google account only | All | `AuthScreen` button `google_sign_in_button` | Credential Manager, Firebase Auth, Play Services | B | `auth/GoogleAuthHelper.kt:75,141`; no test for the helper | yes ("Sign in with Google"). Do not say phone or email login |
| Company registration | Create a company with address, phone, GSTIN, working days, overtime multiplier | Owner | Settings > Register company; `CompanyFormSheet` | Firestore | A | `SalarySaathiRepository.kt:464`; rules `firestore.rules:292-297`; `CompanyUpdateMapTest`, emulator tests | yes |
| Join by invite code | Staff or manager enters the code and sends a request | Staff, Manager | Settings > Join company; `JoinCompanySheet` | Firestore, company_directory | A | `SalarySaathiRepository.kt:610,629`; rules 326-358; `SalarySaathiRepositoryRuleTest`, `OwnerFullAccessEmulatorTest` | yes |
| Approve join request, pick Manager or Staff | Owner reviews request and sets role, pay type, wage | Owner | Home "Needs your action"; `JoinRequestApprovalDialog` | Firestore | A | `SalarySaathiRepository.kt:699`; rules 311-323; emulator tests above | yes |
| Change a member's role | Owner promotes, demotes or removes access | Owner | Staff screen, `access_change_role` | Firestore | B | `SalarySaathiRepository.kt:911`; `EmployeesScreen.kt:1164`; no dedicated test found | yes, low emphasis |
| Staff directory | Add, edit, archive, delete staff with pay, EPF flag, bank and UPI fields | Owner | Staff tab; `EmployeesScreen` | Firestore | A | `SalarySaathiRepository.kt:1113,1175`; `EmployeeFormDiscardTest`, `NextEmployeeNumberTest`, `PayrollLifecycleEmulatorTest` | yes |
| Bank, IFSC, UPI id storage | Stored on the employee record only | Owner | Staff form | Firestore | B | Written at `SalarySaathiRepository.kt:1144-1146`; no other use found | yes only as "keep records". Never as "pay to bank" |
| Branches | Add and edit branches, tag staff | Owner | Settings > Branches | Firestore | B | rules 361-366; `SalarySaathiRepository.kt:1050-1094`; no test found | yes, minor |
| Selfie check-in | Selfie and GPS, sent for approval | Staff, Manager | Today tab; `StaffPortalScreens.kt` | System camera app, location permission, Firestore | B | `StaffPortalScreens.kt:414-471,924-926`; rules 404-421; `LocationAndImageHelper.kt`; no test for capture or location; device checks only in docs | yes ("selfie and location check-in"). Not "verified identity" |
| GPS capture | One current location with address text | Staff, Manager | Check-in form | Play Services Location, Geocoder | B | `LocationAndImageHelper.kt:43-83`; no test | yes as "location stamp" |
| Attendance approval | Manager (all other staff, same day only) or owner approves or rejects. The rules allow 24 h, but the app allows the same day only (`SalarySaathiRepository.kt:1517`) | Manager, Owner | Approvals tab; Attendance tab | Firestore rules | A | rules 423-443; `ManagerReviewWindowTest`; `SalarySaathiRepositoryRuleTest` | yes |
| Owner marks attendance by day | Per day statuses, calendar, all-present, weekly off | Owner | Attendance tab; `AttendanceScreen` | Firestore | A | `SalarySaathiRepository.kt:1295,1598`; `PayrollLifecycleEmulatorTest:176-223`; `CalendarDayStatusCountsTest` | yes |
| Bulk attendance for a date range | Up to 62 days, conflict detection, locked months | Owner | Attendance > range sheet | Firestore | A | `domain/AttendanceRangePlanner.kt:26-68`; `PayrollLifecycleEmulatorTest:176` | yes |
| Overtime | Hours per day, rate or multiplier | Owner | Attendance more menu | Payroll engine | A | `PayrollEngine.kt:75,125-134`; `PayrollEngineTest` | yes |
| Advances | Give or request, approve less than asked, instalment recovery, ledger | Owner, Staff, Manager | Finance tab; Requests tab; `EmployeeLedgerScreen` | Firestore | A | rules 460-519; `SalarySaathiRepository.kt:1913,2077`; `AdjustmentPreviewTest`, `SalarySettlementTest`, `PayrollEngineTest` | yes |
| Expense claims with receipt | Claim with optional photo, manager then owner approval | Staff, Manager, Owner | Requests tab; Finance tab | Firestore, camera or gallery | A for approval flow, B for receipt capture | rules 522-578; `SalarySaathiRepository.kt:2218`; `SalarySaathiRepositoryRuleTest`; receipt capture untested | yes |
| Payroll generation | Draft per month from approved attendance, advances, expenses | Owner | Payroll tab | PayrollEngine | A | `PayrollEngine.kt:51-300`; `PayrollEngineTest` (18 tests); `PayrollLifecycleEmulatorTest` | yes |
| Custom salary slip | Owner types the salary parts by hand | Owner | Payroll > custom slip | PayrollEngine | A | `CustomSalarySlipTest` (13), `CustomSlipAndManagerApprovalEmulatorTest` | yes |
| Payroll approve, mark paid, reverse, correct | Lifecycle with locked PAID records and corrections | Owner (Manager approves drafts of other staff) | Payroll tab | Firestore rules | A | rules 590-679; `SalarySaathiRepository.kt:2782,3132,3334,2902`; `PayrollLifecycleEmulatorTest`, `SalarySettlementTest` | yes |
| Payment method record | UPI, bank, cash or Razorpay recorded on the salary | Owner | Mark paid dialog | Firestore | A | `PayrollScreen.kt:1229`; `PayrollLifecycleEmulatorTest` | yes as "record how you paid" |
| Pay salary through Razorpay | Opens Razorpay Checkout for the net amount | Owner | Mark paid > Razorpay | Razorpay SDK, backend | B | `PayrollScreen.kt:1238-1240`; `functions/src/razorpay.js`; test mode only. Not a payout to staff | **no** |
| PDF payslip | One-page A4 PDF with branding, advance summary | Owner, Staff (view own) | Payroll > Payslip; `SalarySlipSheet` | `PdfDocument`, FileProvider | B | `utils/PayslipPdfGenerator.kt`; `DocumentBranding.kt`; no test of the generator | yes ("PDF payslip") |
| Payslip branding | Header, footer, logo (150 KB cap) | Owner | Settings > Branding; `BrandingSheet` | Firestore | B | `DocumentBranding.kt:41-46,63-70`; rules 71; `CompanyUpdateMapTest` partial | yes. Colour is fixed navy, no colour picker |
| Share payslip on WhatsApp | Opens WhatsApp with PDF and text. Owner taps Send | Owner | Payroll > Send / Send again | WhatsApp app | B | `utils/WhatsAppDeliveryHelper.kt:49-103`; status QUEUED only (`SalarySaathiModels.kt:159`); no test | yes as "share on WhatsApp". **Not** "auto send" |
| WhatsApp delivery status | QUEUED shown as "Opened in WhatsApp" | Owner | Reports > WhatsApp | Firestore | B | `docs/ux-audit.md` B2; rules allow SENT/DELIVERED but app does not write them | no |
| Staff portal (payslips, history, requests) | Staff see own pay, attendance, advances, expenses | Staff, Manager | Staff tabs | Firestore rules | A | rules (own-record reads); `RoleBarTest`, `RoleSelectionTest`, `ProductRedesignVerificationTest` | yes |
| Manager approvals tab | Attendance, expense and salary approvals for all other staff | Manager | Approvals tab | Firestore rules | A | `SalarySaathiApp.kt:267-272`; rules 423-443, 568-574, 636-645; `SalarySaathiRepositoryRuleTest` | yes |
| Manager record access | A manager reads the employee, attendance, expense and payroll records of all staff. The app puts every company manager in `managerUids`. A new manager does not see older approved or paid salaries. Advances are not included | Manager | Approvals tab | Firestore rules | A | `SalarySaathiRepository.kt:744-746,832-848,1124,1434`; `firestore.rules:370-373,396,524,591-595` | yes |
| Reports | Payroll summary, EPF, bills, advances, WhatsApp log, audit log | Owner | Home > Reports; `ReportsAndLogsScreen` | Firestore | B | `ReportsAndLogsScreen.kt:131-189`; no export; no test found | yes, as "on-screen reports". Not "export" |
| EPF deduction | Employee share, rate on base up to Rs 15,000 | Owner | Company form EPF switch; employee flag | PayrollEngine | B | `PayrollEngine.kt:181-186`; `PayrollEngineTest` partial | careful: "EPF deduction line". Not "EPF compliance" |
| Audit log | Append-only record of actions | Owner (read) | Reports > Audit | Firestore | A | rules 691-706; emulator tests | yes |
| Plan tiers and staff limit | Free 5, Starter 10 Rs 199, Business 75 Rs 499 | Owner | Home plan card; limit dialog | Plan status | A (logic) | `SalarySaathiModels.kt:15-25`; `PlanStatus.kt`; `PlanStatusTest` (11). Limit is app-side only | yes. Do not say "enforced by server" |
| Enterprise plan | Custom, unlimited | Owner | none | none | D | `SalarySaathiModels.kt:24`; `canBuy` is false at `PlanStatus.kt:37`. Not sold | "contact us" only |
| Buy a plan with Razorpay | Order, checkout, server verify, one-month plan | Owner | Settings > Plan and billing; `RazorpayBillingSheet` | Razorpay, backend server | B | `razorpay.js:62-199`; `functions/test/razorpay*.test.js`; server accepts TEST keys only (`razorpay.js:19-27`) | **no** (real payments not set up) |
| Push notifications | FCM push and in-app panel | All | Bell icon; system tray | FCM, backend triggers | B | `PushMessagingService.kt`; `functions/index.js:46-75`; `functions/test/*notification*`, `pushDelivery.emulator.test.js`; `NotificationPermissionTest`; deployment status unknown | yes, with "when connected" wording |
| Daily reminders | Missing attendance, waiting approvals, payroll not run | Owner, Staff, Manager | automatic, 11:00 IST | Cloud scheduler or GitHub cron | B | `functions/src/reminders.js`; `functions/test/reminders.emulator.test.js`; deployment unknown | cautious |
| Selfie auto-delete after 7 days | Removes selfie image, keeps the record | System | automatic, 02:30 IST | Cloud scheduler or GitHub cron | B | `functions/src/selfieCleanup.js:24`; `selfieCleanup.emulator.test.js`; deployment unknown | yes only after you confirm the job is live |
| Offline use | Firestore queue, offline banner | All | automatic | Firestore cache | B | `OfflineBanner.kt`; `strings_common.xml:80`; only attendance tested offline in docs | yes, limited: "keeps working, syncs later" |
| Themes and fonts | 8 themes, custom themes, 5 fonts, custom font upload, text size | All | Settings > Appearance | SharedPreferences | A | `UserAppearancePreferences.kt:21-157`; `FieldInkThemeTest`, `ThemeSystemModeTest`, `ContrastTest` | yes |
| Onboarding tour | First-run guide | All | automatic | none | A | `OnboardingTourDialog.kt`; `ProductRedesignVerificationTest` | yes |
| Accessibility work | Contrast, 48dp targets, semantic labels | All | UI | none | B | `docs/ux-audit.md` section 3; `ContrastTest`; no TalkBack walkthrough | careful: "designed for readability" |
| Hindi or other languages | none | All | none | none | D | one `res/values` folder | **no** |
| Jarvis AI assistant, voice | QA brief only, no code | Owner | none | none | D | `qa/.../06-jarvis-ai-assistant.md`; no match in `app/src` | **no** |
| Accountant, Supervisor, Admin roles | Enum values only | none | none | none | D | `SalarySaathiModels.kt:42-49`; no rule or screen | **no** |
| Report export (CSV, Excel) | none | Owner | none | none | D | no match found | **no** |
| Account deletion in app | none | All | none | none | D | no match found | **no** |

## 2. What NOT to claim

1. Biometric devices, fingerprint or face attendance. Only a selfie photo is taken; nothing is matched or checked for liveness.
2. GPS geofencing, work-site radius, distance checks, or "location verified". One GPS reading is stored. Staff can check in from anywhere.
3. Automatic WhatsApp sending, WhatsApp Business API, or "delivered" and "read" ticks. The owner opens WhatsApp and taps Send.
4. Tax, PF, ESI, TDS, professional tax, gratuity or statutory compliance. Only an employee EPF line exists. No ESI, no TDS, no challans, no returns, no Form 16.
5. Paying salaries to staff accounts from the app, bank file export, UPI payout or Razorpay payout. The Razorpay option is a checkout collection. Bank, IFSC and UPI fields are stored but unused.
6. Live paid subscriptions. The payment server accepts Razorpay test keys only.
7. Server-enforced staff limits.
8. Roles named Admin, Accountant, Supervisor, HR.
9. Phone number or OTP login, email login.
10. Languages other than English, voice, or an AI assistant.
11. iOS or web app. Only Android was found.
12. Report export, bulk salary export, accounting software links.
13. Data security claims such as "bank-grade" or compliance certificates. The rules are strict, but I found no audit or certificate. Selfies and receipts are stored as text inside Firestore documents.
14. "Selfies deleted after 7 days" unless you confirm the cleanup job is deployed. GPS location and address are not auto-deleted.
15. Play Store claims such as "100,000 installs" or ratings: no evidence in the repo.

## 3. Test coverage summary (by reading)

- Covered with tests: payroll math, plan status, custom slips, settlement, advances, role and rules behaviour (emulator), bulk attendance, join flow, Razorpay config and backend order and verify, theme and contrast, notification event building.
- No test found: PDF generation, WhatsApp intent, camera and location capture, Google sign-in, FCM display on a device, real Razorpay checkout, deployed backend jobs, instrumented UI.
- I did not run any test. Repo docs report 123 passing JVM tests at one earlier commit.
