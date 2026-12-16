/** Answers follow the app code and research/ANDROID_PRODUCT_AUDIT.md. Do not add a claim that FEATURE_TRACEABILITY.md section 2 forbids. */
import { freePlan, starterPlan } from "@/lib/plans";

export type Faq = { q: string; a: string };

export const pricingFaq: Faq[] = [
  {
    q: "Who counts as active staff?",
    a: "Everyone with the Active status in your Staff list, including managers. Inactive staff do not count, and you keep their past records.",
  },
  {
    q: "Do I get fewer features on the Free plan?",
    a: "No. Every plan has the same features. Only the number of active staff is different.",
  },
  {
    q: "Does the Free plan end?",
    a: `No. The Free plan has no end date. It covers up to ${freePlan.maxStaff} active staff.`,
  },
  {
    q: "What happens if I reach my staff limit?",
    a: "You cannot add another active person until you move to a bigger plan or make someone inactive. The app keeps working for the staff you have.",
  },
  {
    q: `My paid plan ended and I have more than ${freePlan.maxStaff} staff. Do I lose them?`,
    a: `No. Your staff and records stay in the app. You cannot add more active staff until you renew, or until you have fewer than ${freePlan.maxStaff}.`,
  },
  {
    q: "Can I change from Business to Starter?",
    a: `Yes, after your Business month ends. You can then choose Starter. If you have more than ${starterPlan.maxStaff} active staff, you cannot add more on Starter.`,
  },
  {
    q: "I have two companies. Does one plan cover both?",
    a: "No. Each company in the app has its own plan and its own staff limit.",
  },
];

export const helpFaq: { id: string; title: string; items: Faq[] }[] = [
  {
    id: "sign-in",
    title: "Sign-in and phones",
    items: [
      {
        q: "Can I sign in with a phone number or email and password?",
        a: "No. Sign-in is with a Google account only. Each staff member who uses the app needs a Google account too.",
      },
      {
        q: "Does it work on iPhone or a computer?",
        a: "No. SalarySaathi runs on Android phones and tablets. The app is in English.",
      },
      {
        q: "Must every staff member use the app?",
        a: "No. You can add staff and mark their attendance yourself. Staff need the app only to check in, send requests or see their own pay.",
      },
      {
        q: "The app says my profile is not linked. What do I do?",
        a: "Ask the owner of your company to link your account to your staff record. You can check in after that.",
      },
      {
        q: "What if the internet stops while I mark attendance?",
        a: "You can keep marking one person at a time. The app saves each mark on your phone and sends it when you are online again. Do not sign out before it is sent. All present, Weekly off, date range, clearing a day and staff check-in need internet. Sign-in needs it too.",
      },
    ],
  },
  {
    id: "attendance",
    title: "Attendance",
    items: [
      {
        q: "Does the app follow staff location all day?",
        a: "No. It reads the location only while the check-in screen is open. It does not read location in the background.",
      },
      {
        q: "Does the app stop a check-in from the wrong place?",
        a: "No. It saves the location so you can look at it. You or your manager decide to approve or reject the check-in.",
      },
      {
        q: "Does it recognise faces or use fingerprints?",
        a: "No. The selfie is a photo for you to check. The app does not match faces or connect to a fingerprint machine.",
      },
      {
        q: "Why can my manager not approve an old check-in?",
        a: "A manager can review a check-in only on the day it was sent. After that, the owner reviews it.",
      },
      {
        q: "My check-in was rejected. Can I send it again?",
        a: "Yes, on the same day. Open the Today tab, correct the problem and submit it again. After that day, ask the owner to mark it.",
      },
    ],
  },
  {
    id: "payroll",
    title: "Payroll and payslips",
    items: [
      {
        q: "Does the app send salary to my staff?",
        a: "No. You pay by UPI, bank transfer or cash as you do today. Then you record the payment in the app.",
      },
      {
        q: "Why is a worked day missing from someone's pay?",
        a: "For daily staff, payroll counts approved attendance only. Approve the day in Attendance, then tap Recalculate in Payroll. Recalculate replaces changes you typed by hand in draft salaries.",
      },
      {
        q: "I found a mistake in a salary. How do I fix it?",
        a: "If it is approved but not paid, reopen it and correct it. If it is paid, add a correction. The app adds the correction to the next payroll.",
      },
      {
        q: "Are payslips sent on WhatsApp automatically?",
        a: "No. The app opens WhatsApp with the payslip ready, and you tap Send. The app cannot see if the message was delivered.",
      },
      {
        q: "Does it handle PF, ESI and tax?",
        a: "It can deduct the staff share of EPF. It does not calculate ESI, TDS or professional tax, and it does not file returns. Ask your accountant about these.",
      },
    ],
  },
  {
    id: "advances",
    title: "Advances and expenses",
    items: [
      {
        q: "How do I get an advance back?",
        a: "Choose one way for each advance: the full amount from the next payroll, a fixed amount each month, or manual repayment.",
      },
      {
        q: "What if the advance is more than the salary?",
        a: "Net pay stops at zero. The rest carries to the next month.",
      },
      {
        q: "Who approves an expense claim?",
        a: "A manager can review the claim first. The owner gives the final approval. The amount is then settled in the salary.",
      },
    ],
  },
  {
    id: "data",
    title: "Your data",
    items: [
      {
        q: "Who can see salaries?",
        a: "The owner sees everyone. A manager can also see staff records and salaries, so choose your managers with care. Staff see only their own pay.",
      },
      {
        q: "Someone left. Do I lose their records?",
        a: "No. Open the person in the Staff tab, tap Delete and choose Keep payment history. They become inactive and do not count in your staff limit. They also lose access to the app, so share any payslip they need.",
      },
      {
        q: "How do I delete my account or data?",
        a: "The app has no button to delete an account or a whole company. Send us a request. The Delete your data page, linked at the bottom of this site, explains how. An owner can delete one staff member in the app: open the person in the Staff tab, tap Delete and choose Delete everything permanently. This cannot be undone, and the activity log stays.",
      },
    ],
  },
];
