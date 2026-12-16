import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { freePlan } from "@/lib/plans";
import { primaryCta } from "@/lib/site";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

const tones = {
  white: "bg-white",
  paper: "bg-paper",
  navy: "on-navy bg-navy text-white",
};

export function Section({ children, tone = "white", className = "", id }: { children: ReactNode; tone?: keyof typeof tones; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-16 sm:py-24 ${tones[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/** A section heading with an optional lead. */
export function SectionHeading({ title, lead, onNavy = false }: { title: string; lead?: string; onNavy?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-title">{title}</h2>
      {lead && <p className={`mt-4 text-lead ${onNavy ? "text-navy-soft" : "text-ink-soft"}`}>{lead}</p>}
    </div>
  );
}

const buttonStyles = {
  primary: "bg-navy text-white hover:bg-navy-deep",
  saffron: "bg-saffron text-ink hover:bg-white",
  outline: "border border-field text-navy hover:border-navy hover:bg-paper",
  outlineOnNavy: "border border-navy-soft text-white hover:bg-navy-deep",
};

export const buttonClass = (variant: keyof typeof buttonStyles = "primary") =>
  `inline-flex min-h-12 items-center justify-center rounded-control px-6 py-3 text-center font-semibold transition-colors ${buttonStyles[variant]}`;

export function ButtonLink({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: keyof typeof buttonStyles; className?: string }) {
  return (
    <Link href={href} className={`${buttonClass(variant)} ${className}`}>
      {children}
    </Link>
  );
}

/** A real app screen in a phone frame. Screens are 720 x 1472 (or 440 x 899). */
export function PhoneFrame({ src, alt, preload = false, className = "" }: { src: string; alt: string; preload?: boolean; className?: string }) {
  return (
    <div className={`w-full max-w-72 rounded-[2.25rem] bg-navy-deep p-2 shadow-float ${className}`}>
      <Image src={src} alt={alt} width={720} height={1472} sizes="288px" preload={preload} className="h-auto w-full rounded-[1.8rem]" />
    </div>
  );
}

/** The header block of an inner page. */
export function PageHero({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="ledger-lines border-b border-rule bg-paper py-14 sm:py-20">
      <Container>
        <div className="max-w-3xl border-l-4 border-saffron pl-5 sm:pl-8">
          <h1 className="text-display">{title}</h1>
          {lead && <p className="mt-5 text-lead text-ink-soft">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </div>
  );
}

export function CheckList({ items, onNavy = false }: { items: readonly string[]; onNavy?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg viewBox="0 0 20 20" aria-hidden="true" className={`mt-1 size-5 shrink-0 ${onNavy ? "text-mint" : "text-green"}`}>
            <path d="M4 10.5 8.5 15 16.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Native disclosure: works without JavaScript and with a keyboard. */
export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map(({ q, a }) => (
        <details key={q} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
            {q}
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 shrink-0 text-navy transition-transform group-open:rotate-45">
              <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" />
            </svg>
          </summary>
          <p className="max-w-2xl pb-5 text-ink-soft">{a}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing call to action. Use once at the end of a marketing page. */
export function CtaBand({ title = "Run this month's payroll from your phone", lead = `The Free plan covers up to ${freePlan.maxStaff} active staff.` }: { title?: string; lead?: string }) {
  return (
    <section className="on-navy bg-navy py-16 text-white sm:py-20">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <SectionHeading title={title} lead={lead} onNavy />
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <ButtonLink href={primaryCta.href} variant="saffron">{primaryCta.label}</ButtonLink>
          <ButtonLink href="/pricing" variant="outlineOnNavy">See pricing</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/** Long-form text for policies. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl space-y-5 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h3]:mt-8 [&_h3]:text-heading [&_li]:mt-2 [&_table]:w-full [&_table]:text-left [&_td]:border-t [&_td]:border-rule [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top [&_th]:py-3 [&_th]:pr-4 [&_ul]:list-disc [&_ul]:pl-6">
      {children}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
