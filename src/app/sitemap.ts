import type { MetadataRoute } from "next";
import { features } from "@/lib/features";
import { mainNav, policyNav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...mainNav.map((n) => n.href), ...features.map((f) => `/features/${f.slug}`), ...policyNav.map((n) => n.href)];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
