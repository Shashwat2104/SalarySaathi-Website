"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { mainNav, primaryCta } from "@/lib/site";
import { buttonClass } from "./ui";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const close = () => setOpen(false);
    const onOutside = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onOutside);
    document.addEventListener("focusin", onOutside);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onOutside);
      document.removeEventListener("focusin", onOutside);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <div ref={root} className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="flex min-h-12 items-center gap-2 rounded-control px-3 font-semibold text-navy"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
          <path d={open ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} stroke="currentColor" strokeWidth="2" />
        </svg>
        {open ? "Close" : "Menu"}
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-rule bg-white px-5 pb-6 shadow-float sm:px-8"
      >
        <ul className="divide-y divide-rule">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center text-lg font-semibold">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={primaryCta.href} onClick={() => setOpen(false)} className={`${buttonClass()} mt-4 w-full`}>
          {primaryCta.label}
        </Link>
      </nav>
    </div>
  );
}
