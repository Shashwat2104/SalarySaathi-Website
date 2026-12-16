import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, CtaBand, PageHero, PhoneFrame, Section, SectionHeading } from "@/components/ui";
import { features, getFeature } from "@/lib/features";
import { primaryCta } from "@/lib/site";

// Without this, an unknown slug gets the prerendered shell with status 200 before notFound() runs. With it, the response is a real 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return features.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/features/[slug]">): Promise<Metadata> {
  const feature = getFeature((await params).slug);
  if (!feature) notFound();
  return {
    title: feature.name,
    description: feature.summary,
    alternates: { canonical: `/features/${feature.slug}` },
  };
}

export default async function FeaturePage({ params }: PageProps<"/features/[slug]">) {
  const feature = getFeature((await params).slug);
  if (!feature) notFound();

  return (
    <>
      <PageHero title={feature.title} lead={feature.summary}>
        <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 md:grid-cols-[18rem_1fr] lg:gap-20">
          <PhoneFrame {...feature.image} preload className="mx-auto self-start" />
          <div>
            <SectionHeading title="What is included" />
            <dl className="mt-8 border-b border-rule">
              {feature.points.map(({ title, body }) => (
                <div key={title} className="gap-x-8 border-t border-rule py-5 lg:grid lg:grid-cols-[14rem_1fr]">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 text-ink-soft lg:mt-0">{body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 rounded-card bg-saffron-soft p-6">
              <h2 className="text-heading text-amber-ink">Good to know before you start</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {feature.goodToKnow.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading title="How it works" />
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {feature.steps.map((step, i) => (
            <li key={step} className="border-t-2 border-navy pt-4">
              <span className="font-display text-title font-bold text-navy">{i + 1}</span>
              <p className="mt-2">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeading title="Other features" />
        <ul className="mt-8 border-b border-rule">
          {features
            .filter((f) => f.slug !== feature.slug)
            .map((f) => (
              <li key={f.slug} className="border-t border-rule">
                <Link href={`/features/${f.slug}`} className="group grid min-h-14 gap-x-8 py-4 hover:bg-paper sm:grid-cols-[16rem_1fr]">
                  <span className="font-semibold text-navy underline underline-offset-4">{f.name}</span>
                  <span className="text-ink-soft">{f.title}</span>
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
