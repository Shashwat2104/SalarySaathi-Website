import type { Metadata } from "next";
import Link from "next/link";
import { PlanFinder } from "@/components/plan-finder";
import { ButtonLink, FaqList, PageHero, Section, SectionHeading } from "@/components/ui";
import { pricingFaq } from "@/lib/faq";
import { features } from "@/lib/features";
import { businessPlan, freePlan, plans, starterPlan } from "@/lib/plans";
import { primaryCta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing: plans by number of active staff",
  description: `SalarySaathi is free for up to ${freePlan.maxStaff} active staff. Starter is ${starterPlan.price} a month for ${starterPlan.maxStaff} staff and Business is ${businessPlan.price} a month for ${businessPlan.maxStaff}.${site.paidPlansOnSale ? "" : " Paid plans are not on sale yet."}`,
  alternates: { canonical: "/pricing" },
};

const rows = [
  ...plans.map((plan) => {
    const paid = plan.priceValue > 0;
    return {
      name: plan.name,
      staff: `Up to ${plan.maxStaff} active staff`,
      price: plan.price,
      term: paid ? "for one month" : "no end date",
      action: paid && !site.paidPlansOnSale ? { label: `Ask about ${plan.name}`, href: "/contact?topic=plan" } : primaryCta,
      main: !paid,
    };
  }),
  {
    name: "Custom",
    staff: `More than ${businessPlan.maxStaff} active staff`,
    price: "Ask us",
    term: "we agree the price with you",
    action: { label: "Ask for a custom plan", href: "/contact?topic=custom-plan" },
    main: false,
  },
];

const billing = [
  { term: "You pay for one month", text: "A paid plan starts when your payment is confirmed. It lasts one month from that day." },
  { term: "No automatic payment", text: "The plan does not renew by itself. You choose to pay again in the app, under Settings, Plan and billing." },
  { term: "If you renew early", text: "One month is added to your current end date. You do not lose the days you have left." },
  { term: "When the month ends", text: `The app applies the Free limit of ${freePlan.maxStaff} active staff. Your staff and records stay. You cannot add more active staff while you are at or over the limit.` },
  { term: "Moving from Starter to Business", text: "A new month starts on the day you pay. The days left on Starter are not added and there is no credit for them." },
];

const textLink = "font-semibold text-navy underline underline-offset-4";

export default function PricingPage() {
  return (
    <>
      <PageHero title="Pay by the size of your team" lead={`Free covers up to ${freePlan.maxStaff} active staff. Every plan has the same features. Only the staff limit changes.`}>
        <PlanFinder />
      </PageHero>

      <Section>
        <SectionHeading title="Plans" />
        {!site.paidPlansOnSale && (
          <div className="mt-6 max-w-3xl rounded-card bg-saffron-soft p-5 text-amber-ink">
            <p className="font-semibold">Paid plans are not on sale yet.</p>
            <p className="mt-1">
              You can request the app and use the Free plan. The Starter and Business prices below are for when sales open.
            </p>
          </div>
        )}
        <ul className="mt-8 divide-y divide-rule border-y-2 border-navy">
          {rows.map((row) => (
            <li key={row.name} className="grid gap-4 py-6 sm:grid-cols-2 sm:items-center lg:grid-cols-[1fr_1fr_15rem] lg:gap-8">
              <div>
                <h3 className="text-heading">{row.name}</h3>
                <p className="mt-1 text-ink-soft">{row.staff}</p>
              </div>
              <p>
                <span className="money font-display text-3xl font-bold">{row.price}</span>{" "}
                <span className="text-ink-soft">{row.term}</span>
              </p>
              <ButtonLink href={row.action.href} variant={row.main ? "primary" : "outline"} className="sm:col-span-2 lg:col-span-1">
                {row.action.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper">
        <SectionHeading title="What every plan includes" lead="No feature is kept for paid plans. Managers can use the app on the Free plan too." />
        <dl className="mt-10 divide-y divide-rule border-y border-rule">
          {features.map((feature) => (
            <div key={feature.slug} className="grid gap-1 py-5 md:grid-cols-[18rem_1fr] md:gap-8">
              <dt className="font-semibold">{feature.name}</dt>
              <dd className="text-ink-soft">{feature.summary}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink href="/features" variant="outline" className="mt-8">
          See all features
        </ButtonLink>
      </Section>

      <Section>
        <SectionHeading
          title="How billing works"
          lead={site.paidPlansOnSale ? "You buy a plan inside the Android app." : "These rules apply when paid plans go on sale. You will buy a plan inside the Android app."}
        />
        <dl className="mt-10 divide-y divide-rule border-y border-rule">
          {billing.map(({ term, text }) => (
            <div key={term} className="grid gap-1 py-5 md:grid-cols-[18rem_1fr] md:gap-8">
              <dt className="font-semibold">{term}</dt>
              <dd className="max-w-2xl text-ink-soft">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8">
          Read the full <Link href="/refunds" className={textLink}>refund and cancellation policy</Link> and the{" "}
          <Link href="/terms" className={textLink}>terms and conditions</Link>.
        </p>
      </Section>

      <Section tone="paper">
        <SectionHeading title="Questions about plans" />
        <div className="mt-8 max-w-3xl">
          <FaqList items={pricingFaq} />
          <p className="mt-8">
            For anything else, see <Link href="/help" className={textLink}>Help</Link> or <Link href="/contact" className={textLink}>contact us</Link>.
          </p>
        </div>
      </Section>
    </>
  );
}
