import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Prose } from "@/components/ui";
import { operatorName, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What data the SalarySaathi app and website collect, why, who can see it, how long it stays, and how to ask for deletion.",
  alternates: { canonical: "/privacy" },
};

const appData = [
  ["Google account email, name and account ID", "Sign you in and show who did each action"],
  ["Staff name, phone, WhatsApp number, job details and pay", "Keep the staff record and work out pay"],
  ["Bank account number, IFSC and UPI ID, if the owner enters them", "Keep a record for the owner. The app does not use them to send money"],
  ["Check-in selfie", "Let the owner or manager review a check-in. The app does not match faces"],
  ["Location and address at check-in", "Show where a person checked in. The app reads location only while the check-in screen is open, not in the background"],
  ["Attendance, advances, expenses, receipts, salaries and payslips", "Run payroll and keep its history"],
  ["Company name, address, phone, GSTIN and logo", "Set up the company and print payslips"],
  ["Device notification token and app version", "Send notifications to your phone"],
  ["Payment IDs, amounts and status", "Confirm a payment and prevent a double charge"],
  ["Activity log with the email of the person and the address of a check-in", "Show who changed a record"],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" lead={`This policy covers the SalarySaathi Android app and this website. Last updated ${site.policiesUpdated}.`} />
      <Container className="py-14 sm:py-20">
        <Prose>
          <p>{operatorName}, {site.address}, operates SalarySaathi. For any privacy question, write to <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phoneHref}>{site.phone}</a>.</p>

          <h2>Your employer and SalarySaathi</h2>
          <p>An employer uses SalarySaathi to keep records about its staff. The employer decides which staff data to collect and why. We store and process that data for the employer. If you are a staff member, ask your employer first about your records. You can also write to us.</p>
          <p>We decide how to use the data that you give us directly, such as your sign-in details, plan payments and messages from this website.</p>

          <h2>Data in the app</h2>
          <table>
            <thead><tr><th scope="col">Data</th><th scope="col">Why we use it</th></tr></thead>
            <tbody>{appData.map(([data, why]) => <tr key={data}><td>{data}</td><td>{why}</td></tr>)}</tbody>
          </table>

          <h2>Phone permissions</h2>
          <ul>
            <li><strong>Camera:</strong> for a check-in selfie or a receipt photo.</li>
            <li><strong>Location:</strong> to record where a person checks in. The app does not read it in the background.</li>
            <li><strong>Notifications:</strong> for alerts. You can refuse and still use the app.</li>
          </ul>

          <h2>Data from this website</h2>
          <p>The contact form sends us your name, email, message and topic, and your phone number if you add it. We use these to answer you. The server also uses your internet address for a short time to limit repeated messages. This website has no advertising or analytics trackers.</p>

          <h2>Who can see staff records</h2>
          <ul>
            <li>The company owner can see all records of the company.</li>
            <li>A manager can see the staff records, attendance, selfies, locations, expense claims and salaries of all staff. A staff record includes phone, bank and UPI details if the owner entered them.</li>
            <li>A staff member can see their own records.</li>
            <li>We, the people who run SalarySaathi, can also reach these records on our server. We need this to run the service and to answer your requests.</li>
          </ul>

          <h2>Companies that process data for us</h2>
          <ul>
            <li><strong>Google and Firebase:</strong> sign-in, database, notifications and location services.</li>
            <li><strong>Razorpay:</strong> plan payments. If an owner chooses Razorpay for a salary payment, Razorpay also receives the staff member&apos;s name, staff code, WhatsApp number, salary month and amount. Razorpay collects card, UPI or bank details. We do not receive your full card number.</li>
            <li><strong>Hosting and email providers:</strong> this website and our payment and notification server. Resend delivers the messages from the contact form.</li>
          </ul>
          <p>If an owner shares a payslip on WhatsApp, WhatsApp handles that message under its own policy. We do not sell personal data. These companies may process data outside India.</p>

          <h2>How long data stays</h2>
          <ul>
            <li>Company and staff records stay while the company uses SalarySaathi, or until the owner deletes them. The owner cannot delete salary corrections, payment records or the activity log. The log can keep the name of a deleted person.</li>
            <li>Your sign-in account, its notifications and your contact form messages stay until we delete them. You can ask us to do this.</li>
            <li>A selfie and its location belong to the attendance record. Before that month&apos;s salary is approved, an owner can clear a day, which removes both from the attendance record. The check-in address stays in the company activity log.</li>
            <li>App settings and saved payslips stay on your phone until you uninstall the app. If Google backup is on, your Google account can keep a copy.</li>
            <li>We may keep some records longer when a law needs it, such as payment records.</li>
          </ul>

          <h2>Security</h2>
          <p>Data moves over encrypted connections. Database rules limit each person to the records for their role. No system is free of risk, so tell us at once if you think someone used your account.</p>

          <h2>Your choices</h2>
          <p>You can ask to see, correct or delete your data, or withdraw consent. Read <Link href="/delete-data">how to delete your data</Link>, or <Link href="/contact?topic=privacy">send a privacy request</Link>. We may ask you to prove who you are.</p>

          <h2>Complaints</h2>
          <p>Send a complaint to <a href={`mailto:${site.email}`}>{site.email}</a> with the subject &ldquo;Privacy complaint&rdquo;. We aim to settle it within one month.</p>

          <h2>People under 18</h2>
          <p>SalarySaathi is for people aged 18 or over. Employers must not add a person under 18.</p>

          <h2>Changes</h2>
          <p>We will change the date at the top of this page when we update this policy.</p>
        </Prose>
      </Container>
    </>
  );
}
