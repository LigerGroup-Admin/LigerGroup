import type { MetadataRoute } from "next";
import { siteOrigins } from "@/lib/brands";

// Every brand has its own production domain (see siteOrigins) and the proxy
// rewrites that domain's paths onto this app's internal /force, /remote,
// /learn namespaces — so the same page is also reachable, unrewritten, under
// theliger.group's own path (e.g. theliger.group/force). The sitemap lists
// only the branded-domain URL for each page (matching its canonical tag) so
// crawlers are pointed at one address per page, not the internal duplicate.
export default function sitemap(): MetadataRoute.Sitemap {
  const group = siteOrigins.group;
  const force = siteOrigins.force;
  const remote = siteOrigins.remote;
  const learn = siteOrigins.learn;

  return [
    { url: `${group}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${group}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${group}/terms`, changeFrequency: "yearly", priority: 0.3 },

    { url: `${force}/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${force}/ai-sdr-pilot`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${force}/requirement`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${force}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${force}/privacy`, changeFrequency: "yearly", priority: 0.3 },

    { url: `${remote}/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${remote}/sponsor`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${remote}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${remote}/privacy`, changeFrequency: "yearly", priority: 0.3 },

    { url: `${learn}/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${learn}/leadership-capability`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${learn}/executive-search`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${learn}/one-force`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${learn}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${learn}/privacy`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
