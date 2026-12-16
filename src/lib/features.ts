/**
 * Every claim here has evidence in research/FEATURE_TRACEABILITY.md (section 1).
 * Do not add a claim that section 2 of that file forbids.
 */
export type Feature = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  image: { src: string; alt: string };
  points: { title: string; body: string }[];
  steps: string[];
  /** Honest limits. They are shown on the page. */
  goodToKnow: string[];
};

export const features: Feature[] = [
  {
    slug: "attendance",
    name: "Attendance",
    title: "Know who worked, every day of the month",
    summary: "Staff check in with a selfie and location, or you mark the day yourself. Daily staff are paid for approved days.",
    image: { src: "/app/attendance.webp", alt: "Attendance screen with day totals, an All present button and a December 2026 calendar" },
    points: [
      { title: "Selfie and location check-in", body: "Staff add a selfie and their current location, then send the day for approval." },
      { title: "Seven day types", body: "Present, absent, half day, paid leave, unpaid leave, weekly off and holiday." },
      { title: "Mark everyone at once", body: "Set all staff present or on weekly off for a day, or fill a date range of up to 62 days." },
      { title: "Overtime hours", body: "Add overtime for a day. Payroll uses the staff member's rate or your company multiplier." },
    ],
    steps: [
      "A staff member checks in, or you open the day and mark it.",
      "The manager or owner approves or rejects the check-in.",
      "Approved days go into that month's payroll.",
    ],
    goodToKnow: [
      "For daily staff, paid leave, weekly off and holiday each pay a full day. If you do not pay that day, leave it unmarked or mark it absent.",
      "The app saves the location of a check-in. It does not block check-ins away from your work site.",
      "The selfie is a photo for you to review. The app does not match faces, and staff can also choose a photo from the gallery.",
    ],
  },
  {
    slug: "payroll",
    name: "Payroll",
    title: "Monthly pay, worked out from attendance",
    summary: "Create a draft for the month, check each person, approve it, then record how you paid.",
    image: { src: "/app/payroll.webp", alt: "Payroll screen for December 2026 with gross pay, advance recovery, correction and net pay" },
    points: [
      { title: "Daily and monthly pay", body: "Daily staff are paid for present days, half days, paid leave, weekly offs and holidays. Monthly pay adjusts for unpaid days and for joining or leaving mid-month." },
      { title: "The full breakdown", body: "See base pay, overtime, additions, expense repayments, advance recovery and net pay for each person." },
      { title: "Approve, then pay", body: "Record a payment by UPI, bank transfer or cash. A paid salary is locked." },
      { title: "Corrections with a reason", body: "Fix a paid month with a correction. It carries into the next payroll, so the history stays clear." },
    ],
    steps: [
      "Create the month's draft from approved attendance, advances and expenses.",
      "Check and adjust each salary, then approve it.",
      "Pay your staff the way you do today, and record the method.",
    ],
    goodToKnow: [
      "Monthly staff get the full salary less approved absent, unpaid-leave and half days. A day you do not mark is paid, so mark each absence.",
      "The app records salary payments. It does not send money to staff accounts.",
      "It can deduct an employee EPF share. It does not calculate ESI, TDS or professional tax, and it does not file returns.",
    ],
  },
  {
    slug: "advances-and-expenses",
    name: "Advances and expenses",
    title: "Every advance and bill, settled in the salary",
    summary: "Give or approve advances, review expense claims, and let payroll recover or repay the right amount.",
    image: { src: "/app/finance.webp", alt: "Finance screen with an expense claim of 80 rupees waiting for a manager" },
    points: [
      { title: "Advances with a balance", body: "Give an advance, or approve a staff request for the full amount or less." },
      { title: "Choose how to recover it", body: "Recover in full in the next payroll, in fixed instalments, or by manual repayment." },
      { title: "Expense claims with a receipt", body: "Staff send a claim with an optional receipt photo. A manager reviews it and the owner approves it." },
      { title: "One ledger per person", body: "See salary, advances, expenses and attendance for each staff member in one place." },
    ],
    steps: [
      "A staff member asks for an advance or sends a claim.",
      "You approve it, or approve a smaller advance.",
      "The month's payroll recovers the advance or repays the claim.",
    ],
    goodToKnow: ["If recoveries are more than the salary, net pay stops at zero and the rest carries forward."],
  },
  {
    slug: "payslips",
    name: "Payslips",
    title: "A clear payslip for every salary",
    summary: "Create a one-page PDF payslip with your business details, then share it from your own WhatsApp.",
    image: { src: "/app/ledger.webp", alt: "Staff ledger for one person with earned pay, advance cut and net pay for December 2026" },
    points: [
      { title: "PDF on your phone", body: "The app makes an A4 payslip on the phone itself." },
      { title: "Your business on top", body: "Add your logo, header, footer, address, phone and GSTIN." },
      { title: "Share on WhatsApp", body: "The app opens WhatsApp with the payslip and message ready. You tap Send." },
      { title: "Salary slip for one person", body: "Type the salary parts by hand when one person needs a separate slip." },
    ],
    steps: [
      "Approve or pay the salary.",
      "Open the payslip and check it.",
      "Share it on WhatsApp, or let staff see their pay in the app.",
    ],
    goodToKnow: ["The screen on this page is the staff ledger. The payslip is a separate PDF.", "WhatsApp messages are not sent automatically, and the app cannot confirm delivery."],
  },
  {
    slug: "team-roles",
    name: "Owner, manager and staff",
    title: "The right access for each person",
    summary: "Owners run the company, managers review the team, and staff see only their own records.",
    image: { src: "/app/staff-today.webp", alt: "Staff screen for today's attendance with Take selfie and Get location buttons" },
    points: [
      { title: "Owner", body: "Runs the company, staff, attendance, advances, expenses, payroll and reports." },
      { title: "Manager", body: "Sees all staff records. Approves check-ins and draft salaries, and reviews expense claims, but never their own." },
      { title: "Staff", body: "Check in, claim expenses, ask for advances, and see their own attendance and pay." },
      { title: "Join with an invite code", body: "Staff send a join request with your company's invite code. You approve it and choose their role." },
    ],
    steps: [
      "Share your invite code with your team.",
      "Each person signs in with Google and sends a join request.",
      "You approve the request, choose the role and set the pay.",
    ],
    goodToKnow: [
      "A manager can see the records and salaries of all staff. Choose managers with care.",
      "Everyone needs a Google account to sign in.",
      "The app is in English and runs on Android phones and tablets.",
    ],
  },
];

export const getFeature = (slug: string) => features.find((f) => f.slug === slug);
