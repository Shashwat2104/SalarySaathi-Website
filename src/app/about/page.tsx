import type { Metadata } from "next";
import { ButtonLink, CheckList, CtaBand, PageHero, PhoneFrame, Section, SectionHeading } from "@/components/ui";
import { plans } from "@/lib/plans";
import { operatorName, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the app",
  description: "What SalarySaathi does, which businesses it suits, what it does not do, and who operates it.",
  alternates: { canonical: "/about" },
};

const goodFit = [
  `You run a shop, workshop or other small business with up to ${plans[2].maxStaff} active staff.`,
  "You pay staff by the day or by the month.",
  "You give advances and repay staff expenses, and you want both in the salary.",
  "You, or your managers, approve attendance before you pay.",
];

const rules = [
  { rule: "Attendance needs approval", effect: "A check-in does not change pay until a manager or the owner approves it. For monthly staff, a day you do not mark is paid." },
  { rule: "Managers do not approve themselves", effect: "A manager reviews other staff. Another manager or the owner approves a manager's attendance and salary. The owner gives the final approval for expenses." },
  { rule: "A paid salary is locked", effect: "To fix a mistake, the owner adds a correction with a reason. It goes into the next payroll." },
  { rule: "Net pay does not go below zero", effect: "If recoveries are more than the salary, the rest carries forward." },
  { rule: "Access depends on the role", effect: "Staff see only their own attendance and pay. Managers can see the records and pay of all staff. The owner sees the whole company." },
];

const limits = [
  { no: "send salary money", instead: "You pay by UPI, bank transfer or cash. The app records how you paid." },
  { no: "send WhatsApp messages by itself", instead: "The app opens WhatsApp with the payslip ready. You tap Send." },
  { no: "match faces or block a location", instead: "The app saves a selfie and a location with the check-in. You review them." },
  { no: "calculate ESI, TDS or professional tax", instead: "The app can deduct an employee EPF share. It does not file returns." },
  { no: "export reports", instead: "You read reports on the screen. Payslips are PDF files that you can share." },
  { no: "run on iPhone or in a web browser", instead: "The app runs on Android phones and tablets, in English. Everyone signs in with Google." },
];

const operator = [
  { label: "Operated by", value: operatorName },
  { label: "Address", value: site.address },
  { label: "Phone", value: <a href={site.phoneHref} className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">{site.phone}</a> },
  { label: "Email", value: <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center font-semibold break-all text-navy underline underline-offset-4">{site.email}</a> },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Attendance and payroll in one phone app"
        lead="SalarySaathi is an Android app for small businesses in India. It keeps the record of who worked, what you advanced or repaid, and what each person earns for the month."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_18rem] lg:gap-20">
          <div>
            <SectionHeading title="Who it is for" lead="It suits an owner who keeps attendance and salary records and wants them in one place." />
            <div className="mt-8 max-w-2xl">
              <CheckList items={goodFit} />
            </div>
            <ButtonLink href="/features" variant="outline" className="mt-10">See all features</ButtonLink>
          </div>
          <PhoneFrame
            src="/app/home.webp"
            alt="Home screen for a sample company with 3 staff. It shows attendance to mark, an expense claim to review, and buttons to add staff, mark attendance, give an advance and add an expense"
            className="mx-auto"
          />
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title="The rules that shape the app" lead="The app works this way for every company." />
        <dl className="mt-10 divide-y divide-rule border-y border-rule">
          {rules.map(({ rule, effect }) => (
            <div key={rule} className="grid gap-1 py-5 md:grid-cols-[1fr_1.6fr] md:gap-8">
              <dt className="font-semibold">{rule}</dt>
              <dd className="text-ink-soft">{effect}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <SectionHeading title="What the app does not do" lead="Read this before you start, so you know which work stays with you." />
        <dl className="mt-10 divide-y divide-rule border-y border-rule">
          {limits.map(({ no, instead }) => (
            <div key={no} className="grid gap-1 py-5 md:grid-cols-[1fr_1.6fr] md:gap-8">
              <dt className="font-semibold">It does not {no}</dt>
              <dd className="text-ink-soft">{instead}</dd>
            </div>
          ))}
        </dl>
        {!site.paidPlansOnSale && (
          <p className="mt-8 max-w-2xl border-l-4 border-saffron bg-saffron-soft p-5 text-amber-ink">
            Paid plans are not on sale yet. The Free plan covers up to {plans[0].maxStaff} active staff.
          </p>
        )}
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-2">
          <SectionHeading title="Who operates SalarySaathi" lead="Use these details for questions about the app, your plan or your data." />
          <dl className="divide-y divide-rule border-y border-rule">
            {operator.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-3">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="min-w-0">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
