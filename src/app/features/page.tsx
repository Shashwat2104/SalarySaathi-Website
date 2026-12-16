import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, PhoneFrame, Section, SectionHeading } from "@/components/ui";
import { features } from "@/lib/features";

export const metadata: Metadata = {
  title: "Features",
  description:
    "See what SalarySaathi does: staff attendance, monthly payroll, advances, expense claims, PDF payslips, and separate access for owners, managers and staff.",
  alternates: { canonical: "/features" },
};

const alsoInApp = [
  { title: "Needs your action", body: "The owner's Home screen lists requests that wait for a decision." },
  { title: "Reports on screen", body: "The owner can read payroll, EPF deduction, expense and advance reports in the app. There is no file export." },
  { title: "Audit log", body: "The app keeps a record of actions such as company and staff changes. The owner can read recent entries under Reports." },
  { title: "Branches", body: "Add your branches and set the branch for each staff member." },
  { title: "Weak internet", body: "If the connection drops while you mark attendance, the app saves the entry on the phone. It syncs later, when you are online." },
  { title: "Themes and text size", body: "Choose from 8 themes or make your own. You can also change the font and the text size." },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="From daily attendance to the monthly payslip"
        lead="Attendance, advances and expenses go into one payroll. See how each part works, and what it does not do."
      />

      <Section>
        <div className="border-t border-rule">
          {features.map((f) => (
            <article key={f.slug} className="grid gap-8 border-b border-rule pt-10 md:grid-cols-[1fr_18rem] md:gap-12 md:pt-12">
              <div className="md:pb-12">
                <h2 className="text-title">{f.name}</h2>
                <p className="mt-4 max-w-2xl text-lead text-ink-soft">{f.summary}</p>
                <ul className="mt-6 grid max-w-2xl gap-x-8 sm:grid-cols-2">
                  {f.points.map((p) => (
                    <li key={p.title} className="border-t border-rule py-3 font-medium">{p.title}</li>
                  ))}
                </ul>
                <Link href={`/features/${f.slug}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4 hover:text-navy-deep">
                  {`See how it works: ${f.name}`}
                </Link>
              </div>
              {/* The row rule cuts the phone, so each row shows only the top of the screen. */}
              <div className="h-72 overflow-hidden md:h-96">
                <PhoneFrame {...f.image} className="mx-auto" />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Also in the app" />
        <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
          {alsoInApp.map(({ title, body }) => (
            <div key={title} className="border-t border-rule py-5">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1 text-ink-soft">{body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand />
    </>
  );
}
