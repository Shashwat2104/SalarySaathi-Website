import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Prose } from "@/components/ui";
import { plans } from "@/lib/plans";
import { operatorName, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "The terms for using the SalarySaathi app and website, including plans, owner duties, payroll limits and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms and conditions" lead={`These terms apply when you use the SalarySaathi app or this website. Last updated ${site.policiesUpdated}.`} />
      <Container className="py-14 sm:py-20">
        <Prose>
          <h2>Who we are</h2>
          <p>{operatorName}, {site.address}, operates SalarySaathi. Contact us at <a href={`mailto:${site.email}`}>{site.email}</a> or <a href={site.phoneHref}>{site.phone}</a>.</p>

          <h2>The service</h2>
          <p>SalarySaathi is an Android app. It helps a business record attendance, advances, expenses and salaries, and create payslips. You need a Google account, a supported Android device and an internet connection for most features.</p>

          <h2>Your account</h2>
          <ul>
            <li>You must be 18 or over.</li>
            <li>Keep your Google account safe. You are responsible for actions from your account.</li>
            <li>If you register a company, you confirm that you may act for it.</li>
          </ul>

          <h2>Duties of a company owner</h2>
          <ul>
            <li>Enter correct staff, wage and attendance data, and check each salary before you approve it.</li>
            <li>Tell your staff which data you collect, including selfies and location, and get consent where the law needs it.</li>
            <li>Follow the labour, wage, tax and privacy laws that apply to you.</li>
            <li>Do not add a person under 18.</li>
            <li>Remove access when a person leaves.</li>
          </ul>

          <h2>What the app does not do</h2>
          <p>The app calculates pay from your data and settings. It can deduct an employee share of EPF. It does not calculate ESI, TDS or professional tax, check minimum wages, or file returns. It does not give legal, tax or accounting advice. It records salary payments. It does not send salary money to staff.</p>

          <h2>Plans and payment</h2>
          <ul>
            {plans.map((plan) => <li key={plan.id}>{plan.name}: {plan.price} a month, up to {plan.maxStaff} active staff.</li>)}
            <li>A paid plan lasts one month from payment. It does not renew by itself.</li>
            <li>If you pay again for the same plan before it ends, we add one month to the end date.</li>
            <li>If you move from Starter to Business, a new month starts. Unused Starter days give no credit.</li>
            <li>When a paid plan ends, the Free limit applies. Your data stays.</li>
            <li>A plan starts only after our server confirms the payment.</li>
          </ul>
          {!site.paidPlansOnSale && <p>Paid plans are not on sale yet.</p>}
          <p>Read <Link href="/refunds">refunds and cancellation</Link>.</p>

          <h2>Fair use</h2>
          <p>Do not break the law with the service, enter data that you have no right to use, try to get around plan limits or security, or harm the service or other users. We may suspend an account that does this.</p>

          <h2>Your data</h2>
          <p>Your business data belongs to you. You let us process it to run the service. Read the <Link href="/privacy">privacy policy</Link>. Keep your own copy of the records that a law requires you to keep.</p>

          <h2>Availability and changes</h2>
          <p>We may update, change or stop a feature. The service can be unavailable during maintenance or a failure at a provider. We do not promise that it will always work without interruption.</p>

          <h2>Liability</h2>
          <p>We provide the service as it is, as far as the law allows. We are not liable for indirect loss, or for loss caused by wrong data or settings that you entered. Nothing in these terms removes a right or liability that the law does not let us remove.</p>

          <h2>Law</h2>
          <p>The laws of India apply to these terms.</p>

          <h2>Changes to these terms</h2>
          <p>We will change the date at the top of this page when we update these terms. A price change does not affect a plan that you have already paid for.</p>
        </Prose>
      </Container>
    </>
  );
}
