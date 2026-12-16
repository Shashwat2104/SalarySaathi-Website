import Link from "next/link";
import { mainNav, primaryCta, site } from "@/lib/site";
import { LogoMark } from "./logo";
import { MobileNav } from "./mobile-nav";
import { ButtonLink, Container } from "./ui";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link href="/" className="flex min-h-12 items-center gap-3 font-display text-xl font-bold text-navy">
          <LogoMark />
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex min-h-11 items-center rounded-control px-4 font-medium text-ink-soft hover:bg-paper hover:text-navy">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block"><ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink></div>
        <MobileNav />
      </Container>
    </header>
  );
}
