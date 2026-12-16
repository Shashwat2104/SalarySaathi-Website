import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero, Prose } from "@/components/ui";
import { primaryCta, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delivery of service",
  description: "SalarySaathi is a digital service. See how you get a plan after payment and what to do if it does not start.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  return (
    <>
      <PageHero title="Delivery of service" lead={`SalarySaathi is software. We do not ship any physical product. Last updated ${site.policiesUpdated}.`} />
      <Container className="py-14 sm:py-20">
        <Prose>
          <h2>How you get the service</h2>
          <p>You use SalarySaathi in an Android app. {!site.playStoreUrl && "The app is not on Google Play yet. "}<Link href={primaryCta.href}>{primaryCta.label}</Link> to get it. The Free plan starts when you register a company in the app.</p>
          <h2>How a paid plan starts</h2>
          <p>A paid plan starts in the app after our server confirms the payment with Razorpay. The plan screen then shows the plan and its end date. There is no delivery charge.</p>
          {!site.paidPlansOnSale && <p>Paid plans are not on sale yet.</p>}
          <h2>If your plan does not start</h2>
          <p>Do not pay again. Open the plan screen while you are online. If the payment still waits, <Link href="/contact?topic=support">contact us</Link> with the payment ID. If we cannot start the plan, we <Link href="/refunds">refund the payment</Link>.</p>
        </Prose>
      </Container>
    </>
  );
}
