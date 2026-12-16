import type { Metadata } from "next";
import { ButtonLink, FaqList, PageHero, PhoneFrame, Section, SectionHeading } from "@/components/ui";
import { helpFaq } from "@/lib/faq";
import { primaryCta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Help: get started and common questions",
  description: "Set up SalarySaathi step by step. Owners learn to add staff, mark attendance and run payroll. Staff learn to join, check in, claim expenses and see their pay.",
  alternates: { canonical: "/help" },
};

const ownerSteps = [
  { title: "Sign in with Google", body: "Open the app and choose your Google account. There is no separate password to remember." },
  { title: "Register your company", body: "Tap Register my business. Enter the company name and phone. Check the working days in a month and the overtime rate, because payroll uses them." },
  { title: "Add your staff", body: "Open the Staff tab and add each person. Choose a daily wage or a monthly salary and enter the amount." },
  {
    title: "Share your invite code",
    body: "Find Team invite code in Settings and tap Share. When a person asks to join, open the request on Home and choose Staff or Manager. If you already added them, link the request to their staff record so they are not added twice.",
  },
  { title: "Mark attendance", body: "Open Attendance each day. Mark staff yourself, or approve the check-ins they send. Use All present when everyone came." },
  {
    title: "Run payroll",
    body: "At the end of the month, open Payroll and tap Generate payroll. Check each salary and approve it. Pay your staff, then tap Mark paid and record how you paid. Open Payslip to see the PDF or share it on WhatsApp.",
  },
];

const staffSteps = [
  { title: "Join with a code", body: "Ask the owner for the invite code. Sign in with Google, tap Enter invite code, find the company and send your request. Wait for the owner to approve it." },
  { title: "Check in", body: "Open the Today tab. Take a selfie, get your location and tap Submit attendance. The day counts after a manager or the owner approves it." },
  { title: "Claim an expense", body: "Open Requests and tap Claim expense. Enter the amount and what it was for. You can add a photo of the bill." },
  { title: "Ask for an advance", body: "Open Requests and tap Request advance. Enter the amount and the reason. The owner can approve all of it or less." },
  { title: "See your pay", body: "Open History to see your attendance and payslips. You can download a payslip as a PDF. A salary marked Not final can still change." },
];

function Steps({ items }: { items: typeof ownerSteps }) {
  return (
    <ol className="mt-8 divide-y divide-rule border-y border-rule">
      {items.map((step, i) => (
        <li key={step.title} className="flex gap-4 py-5 sm:gap-6">
          <span aria-hidden="true" className="money w-6 shrink-0 font-display text-2xl leading-tight font-bold text-navy">{i + 1}</span>
          <div>
            <h3 className="text-heading">{step.title}</h3>
            <p className="mt-1 text-ink-soft">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const columns = "grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-20";
const contactLink = "inline-flex min-h-11 items-center font-semibold break-all underline underline-offset-4";

export default function HelpPage() {
  return (
    <>
      <PageHero title="Help with SalarySaathi" lead={`Follow the steps for your role, or find your question below.${site.playStoreUrl ? "" : " The app is not on Google Play yet. Use Request the app to ask for it."}`}>
        <nav aria-label="On this page" className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#owners">Steps for owners</ButtonLink>
          <ButtonLink href="#staff" variant="outline" className="bg-white">Steps for staff</ButtonLink>
          <ButtonLink href="#questions" variant="outline" className="bg-white">Common questions</ButtonLink>
        </nav>
      </PageHero>

      <Section id="owners">
        <div className={columns}>
          <div>
            <SectionHeading title="Getting started for owners" lead="Set up the company once. Then mark attendance daily and run payroll monthly." />
            <Steps items={ownerSteps} />
            <ButtonLink href={primaryCta.href} className="mt-8">{primaryCta.label}</ButtonLink>
          </div>
          <PhoneFrame
            src="/app/home.webp"
            alt="Owner's Home screen with items that need action, and buttons to add staff, mark attendance, give an advance and add an expense"
            className="mx-auto self-start"
          />
        </div>
      </Section>

      <Section id="staff" tone="paper">
        <div className={columns}>
          <div>
            <SectionHeading title="Getting started for staff" lead="You need an Android phone, a Google account and the invite code from your employer." />
            <Steps items={staffSteps} />
          </div>
          <PhoneFrame
            src="/app/staff-requests.webp"
            alt="Staff Requests screen with Claim expense and Request advance, an expense claim of 80 rupees and an advance of 3,000 rupees"
            className="mx-auto self-start"
          />
        </div>
      </Section>

      <Section id="questions">
        <SectionHeading title="Common questions" />
        <div className="mt-10 space-y-12">
          {helpFaq.map((group) => (
            <section key={group.id} aria-labelledby={`faq-${group.id}`} className="grid gap-4 lg:grid-cols-[16rem_1fr] lg:gap-12">
              <h3 id={`faq-${group.id}`} className="text-heading">{group.title}</h3>
              <FaqList items={group.items} />
            </section>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/pricing" variant="outline">Plans and billing</ButtonLink>
          <ButtonLink href="/delete-data" variant="outline">Delete your data</ButtonLink>
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading title="Still need help?" lead="Tell us your company name, what you tapped and what you saw on the screen." onNavy />
          <div>
            <ButtonLink href="/contact" variant="saffron" className="w-full sm:w-auto">Contact us</ButtonLink>
            <dl className="mt-6 space-y-2">
              <div>
                <dt className="text-navy-soft">Phone</dt>
                <dd><a href={site.phoneHref} className={contactLink}>{site.phone}</a></dd>
              </div>
              <div>
                <dt className="text-navy-soft">Email</dt>
                <dd><a href={`mailto:${site.email}`} className={contactLink}>{site.email}</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}
