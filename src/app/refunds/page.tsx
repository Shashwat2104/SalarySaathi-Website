import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Prose } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refunds and cancellation",
  description: "How cancellation works for SalarySaathi plans, which payments we refund, and how to ask for a refund.",
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <>
      <PageHero title="Refunds and cancellation" lead={`This page covers payments for SalarySaathi plans. Last updated ${site.policiesUpdated}.`} />
      <Container className="py-14 sm:py-20">
        <Prose>
          {!site.paidPlansOnSale && <p><strong>Paid plans are not on sale yet.</strong> This policy applies from the day they are.</p>}

          <h2>Cancellation</h2>
          <p>A paid plan lasts one month and does not renew by itself, so there is nothing to cancel. If you do not pay again, the Free limit applies when the month ends. Your data stays.</p>

          <h2>Payments we refund</h2>
          <ul>
            <li>You paid twice by mistake for the same plan. If the second payment added a month, we remove that month when we refund it.</li>
            <li>You were charged, but your plan did not start and we cannot start it.</li>
          </ul>

          <h2>Other refund requests</h2>
          <p>Write to us and explain the problem. We will check the request and tell you the result and the reason. We do not refund unused days when you move to a larger plan.</p>

          <h2>How to ask</h2>
          <p><Link href="/contact?topic=support">Send a message</Link> or write to <a href={`mailto:${site.email}`}>{site.email}</a>. Include your Google account email, company name, payment date, amount and Razorpay payment ID. Do not send a card number, PIN or OTP.</p>

          <h2>How the money comes back</h2>
          <p>We send a refund through Razorpay to the payment method that you used. Your bank decides how soon it appears in your account.</p>

          <h2>Failed payments</h2>
          <p>If money left your account but the payment failed, your bank normally returns it. Contact us if it does not come back, and include the payment ID.</p>

          <h2>Salary payments</h2>
          <p>This policy does not cover salary that an employer pays to staff. Ask your employer about your salary.</p>
        </Prose>
      </Container>
    </>
  );
}
