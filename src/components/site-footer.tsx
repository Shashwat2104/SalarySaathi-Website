import Link from "next/link";
import { features } from "@/lib/features";
import { mainNav, operatorName, policyNav, site } from "@/lib/site";
import { LogoMark } from "./logo";
import { Container } from "./ui";

const groups = [
  { title: "Features", links: features.map((f) => ({ label: f.name, href: `/features/${f.slug}` })) },
  { title: "SalarySaathi", links: mainNav.slice(1) },
  { title: "Policies", links: policyNav },
];

export function SiteFooter() {
  return (
    <footer className="on-navy bg-navy-deep text-white">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-3 font-display text-xl font-bold">
            <LogoMark />
            {site.name}
          </p>
          <address className="mt-5 text-navy-soft not-italic">
            {site.address}
            <a href={site.phoneHref} className="flex min-h-11 w-fit items-center text-white hover:underline">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex min-h-11 w-fit items-center break-all text-white hover:underline">{site.email}</a>
          </address>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-base">{group.title}</h2>
            <ul className="mt-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="flex min-h-11 w-fit items-center text-navy-soft hover:text-white hover:underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t border-navy-line py-6 text-sm text-navy-soft">
        <Container>© 2026 {operatorName}. Android is a trademark of Google LLC. WhatsApp is a trademark of WhatsApp LLC.</Container>
      </div>
    </footer>
  );
}
