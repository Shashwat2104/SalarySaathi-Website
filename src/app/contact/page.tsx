import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Container, PageHero } from "@/components/ui";
import { plans } from "@/lib/plans";
import { operatorName, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask for the SalarySaathi Android app, get help, ask about a larger team, or send a request about your data. Use the form, email or phone.",
  alternates: { canonical: "/contact" },
};

const linkClass = "inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4";

const details = [
  { label: "Phone", value: <a href={site.phoneHref} className={linkClass}>{site.phone}</a> },
  { label: "Email", value: <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>{site.email}</a> },
  { label: "Address", value: <address className="not-italic">{operatorName}<br />{site.address}</address> },
];

const whatToWrite = [
  { topic: "To ask for the app", body: "Write your type of business and the number of active staff." },
  { topic: "For a larger team", body: `The largest plan covers ${plans[2].maxStaff} active staff. If you have more, write how many.` },
  { topic: "For help", body: "Write the screen name, what you tapped and what you saw." },
  { topic: "For a data request", body: "Write the Google email you use in the app, your company name and what you want us to do." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        lead={
          site.playStoreUrl
            ? "Get help with the app, ask about a larger team, or send a request about your data."
            : "The app is not on Google Play yet. Use this form to ask for it, to get help, or to send a request about your data."
        }
      />
      <Container className="grid gap-16 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr]">
        <section aria-labelledby="form-title" className="min-w-0">
          <h2 id="form-title" className="mb-8 text-title">Send a message</h2>
          <ContactForm />
        </section>
        <div className="min-w-0 space-y-12">
          <section aria-labelledby="details-title">
            <h2 id="details-title" className="text-heading">Call, email or write</h2>
            <dl className="mt-4 divide-y divide-rule border-y border-rule">
              {details.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[5rem_1fr] items-baseline gap-4 py-3">
                  <dt className="text-ink-soft">{label}</dt>
                  <dd className="min-w-0">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section aria-labelledby="write-title">
            <h2 id="write-title" className="text-heading">What to write</h2>
            <dl className="mt-4 divide-y divide-rule border-y border-rule">
              {whatToWrite.map(({ topic, body }) => (
                <div key={topic} className="py-4">
                  <dt className="font-semibold">{topic}</dt>
                  <dd className="mt-1 text-ink-soft">{body}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </Container>
    </>
  );
}
