"use client";

import { PageHero, buttonClass } from "@/components/ui";
import { site } from "@/lib/site";

export default function ErrorPage() {
  return (
    <PageHero title="This page did not load" lead={`Load it again. If it still fails, write to ${site.email}.`}>
      <button type="button" onClick={() => window.location.reload()} className={buttonClass()}>Load again</button>
    </PageHero>
  );
}
