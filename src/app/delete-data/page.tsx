import type { Metadata } from "next";
import { ButtonLink, Container, PageHero, Prose } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your data",
  description: "How to ask SalarySaathi to delete your account, your company or your staff records, and which records may stay.",
  alternates: { canonical: "/delete-data" },
};

export default function DeleteDataPage() {
  return (
    <>
      <PageHero title="Delete your SalarySaathi data" lead={`You can ask us to delete your account and its data. You do not need the app to do this. Last updated ${site.policiesUpdated}.`}>
        <ButtonLink href="/contact?topic=privacy">Send a deletion request</ButtonLink>
      </PageHero>
      <Container className="py-14 sm:py-20">
        <Prose>
          <h2>How to ask</h2>
          <p>Use the form, or write to <a href={`mailto:${site.email}?subject=Delete%20my%20SalarySaathi%20data`}>{site.email}</a> from the Google account that you use in the app. Tell us:</p>
          <ul>
            <li>your role: owner, manager or staff;</li>
            <li>the company name;</li>
            <li>what to delete: your account, the whole company, or some records.</li>
          </ul>
          <p>We will check that the request comes from you before we delete anything.</p>

          <h2>If you own a company</h2>
          <p>We can delete the company with its staff, attendance, advances, expenses, payroll and settings. This cannot be undone. Save the payslips and records that you must keep by law first.</p>
          <p>You can delete one staff member yourself. Open the person in the Staff tab, tap Delete and choose Delete everything permanently.</p>

          <h2>If you are a manager or staff member</h2>
          <p>We can delete your sign-in account. Your attendance and pay records belong to your employer&apos;s company, and your employer may need to keep them. Ask your employer to delete them. If you cannot reach your employer, write to us.</p>

          <h2>What may stay</h2>
          <ul>
            <li>Payment records, and records that a law requires us or your employer to keep.</li>
            <li>Salary corrections and the company activity log, while the company still uses SalarySaathi.</li>
          </ul>

          <h2>Data on your phone</h2>
          <p>Uninstall the app to remove its settings and saved files from your phone. If Google backup is on, your Google account can keep a copy. This does not delete data on our servers.</p>
        </Prose>
      </Container>
    </>
  );
}
