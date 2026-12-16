import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, CheckList, Container, CtaBand, JsonLd, PhoneFrame, Section, SectionHeading } from "@/components/ui";
import { WorkedMonth } from "@/components/worked-month";
import { features } from "@/lib/features";
import { plans } from "@/lib/plans";
import { primaryCta, site } from "@/lib/site";

export const metadata: Metadata = {
  description: site.description,
  alternates: { canonical: "/" },
};

const roles = [
  { name: "Owner", does: "Marks or approves attendance, gives advances, runs payroll and shares payslips." },
  { name: "Manager", does: "Sees staff records, approves check-ins and draft salaries, and reviews expense claims." },
  { name: "Staff", does: "Check in, claim expenses, ask for an advance, and see their own pay." },
];

const fits = [
  "You pay daily or monthly staff, or both.",
  "You track advances and small expenses today in a notebook or chat.",
  "You and your staff use Android phones with Google accounts.",
  "You pay by UPI, bank transfer or cash, and want a clear record.",
];

const doesNotFit = [
  "You need ESI, TDS or professional tax, or government return files.",
  "You want the app to transfer salaries to bank accounts.",
  "You need fingerprint devices or face matching.",
  "You need an iPhone or web version, or a language other than English.",
];

export default function HomePage() {
  return (
    <>
      <section className="on-navy ledger-lines overflow-hidden bg-navy text-white [--ledger-line:var(--color-navy-line)] [--ledger-paper:var(--color-navy)]">
        <Container className="grid items-center gap-14 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:pb-20">
          <div>
            <h1 className="text-display">From daily attendance to a clear payslip</h1>
            <p className="mt-6 max-w-xl text-lead text-navy-soft">
              SalarySaathi is an Android app for small businesses in India. It turns attendance, advances and expenses into each person&apos;s monthly pay.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={primaryCta.href} variant="saffron">{primaryCta.label}</ButtonLink>
              <ButtonLink href="#example" variant="outlineOnNavy">See a worked example</ButtonLink>
            </div>
            <p className="mt-6 text-navy-soft">Free for up to {plans[0].maxStaff} active staff.{!site.playStoreUrl && " The app is not on Google Play yet. You can request it."}</p>
          </div>
          <PhoneFrame src="/app/payroll.webp" alt="SalarySaathi payroll screen with gross pay, advance recovery and net pay for December 2026" preload className="mx-auto" />
        </Container>
      </section>

      <Section id="example">
        <SectionHeading title="One worker, one month, one clear number" lead="This example uses the same pay rules as the app. Every line has a reason you can show your staff." />
        <WorkedMonth />
      </Section>

      <Section tone="paper">
        <div className="grid gap-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
          <div>
            <SectionHeading title="The whole staff register, in one app" />
            <ul className="mt-10 border-t border-rule">
              {features.map((feature) => (
                <li key={feature.slug} className="border-b border-rule">
                  <Link href={`/features/${feature.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[13rem_1fr_auto] sm:gap-6">
                    <h3 className="text-heading text-navy underline underline-offset-4">{feature.name}</h3>
                    <p className="text-ink-soft">{feature.summary}</p>
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-1 hidden size-5 text-navy transition-transform group-hover:translate-x-1 sm:block">
                      <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <PhoneFrame src="/app/home.webp" alt="SalarySaathi home screen that lists unmarked attendance and a waiting expense claim" className="mx-auto self-center" />
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-[18rem_1fr] lg:gap-20">
          <PhoneFrame src="/app/staff-today.webp" alt="Staff check-in screen with Take selfie and Get location buttons" className="order-last mx-auto lg:order-first" />
          <div>
            <SectionHeading title="Your staff use it too" lead="Share your invite code. You approve each person and choose what they can do." />
            <dl className="mt-10 border-t border-rule">
              {roles.map((role) => (
                <div key={role.name} className="grid gap-1 border-b border-rule py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
                  <dt className="font-display text-heading font-bold">{role.name}</dt>
                  <dd className="text-ink-soft">{role.does}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href="/features/team-roles" variant="outline" className="mt-8">See what each role can do</ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Check that it fits before you start" />
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-5 text-heading">It is a good fit if</h3>
            <CheckList items={fits} />
          </div>
          <div>
            <h3 className="mb-5 text-heading">Choose another tool if</h3>
            <ul className="space-y-3">
              {doesNotFit.map((item) => (
                <li key={item} className="flex gap-3">
                  <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-1 size-5 shrink-0 text-ink-soft">
                    <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Pay for the size of your team" lead="Only active staff count. Every plan has the same features." />
        <dl className="money mt-10 border-t border-rule">
          {plans.map((plan) => (
            <div key={plan.id} className="flex items-baseline justify-between gap-4 border-b border-rule py-6">
              <dt>
                <span className="font-display text-heading font-bold">{plan.name}</span>
                <span className="block text-ink-soft">Up to {plan.maxStaff} active staff</span>
              </dt>
              <dd className="text-right">
                <span className="font-display text-2xl font-bold">{plan.price}</span>
                <span className="text-ink-soft"> a month</span>
              </dd>
            </div>
          ))}
        </dl>
        {!site.paidPlansOnSale && <p className="mt-6 text-ink-soft">Paid plans are not on sale yet. You can request the app and use the Free plan.</p>}
        <ButtonLink href="/pricing" variant="outline" className="mt-8">Compare plans</ButtonLink>
      </Section>

      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${site.url}/#organization`,
              name: site.name,
              url: site.url,
              logo: `${site.url}/apple-icon.png`,
              email: site.email,
              telephone: site.phone,
              address: { "@type": "PostalAddress", addressLocality: "Hazaribagh", addressRegion: "Jharkhand", postalCode: "825301", addressCountry: "IN" },
            },
            {
              "@type": "MobileApplication",
              name: site.name,
              description: site.description,
              operatingSystem: "Android 7.0 or later",
              applicationCategory: "BusinessApplication",
              offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
              publisher: { "@id": `${site.url}/#organization` },
            },
          ],
        }}
      />
    </>
  );
}
