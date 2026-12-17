import type { Metadata } from "next";
import { siteOrigins, type BrandKey } from "@/lib/brands";

type PageMetadataInput = {
  brand: BrandKey;
  /** Path on that brand's own domain, e.g. "/ai-sdr-pilot" or "/" for the brand home. */
  path: string;
  title: string;
  description: string;
};

// Every public page gets a unique title/description plus matching OpenGraph
// tags and a canonical URL pointed at that brand's real domain (siteOrigins),
// since the proxy rewrites each brand's domain onto a shared path namespace
// and search engines should index the branded domain, not the internal path.
export function pageMetadata({ brand, path, title, description }: PageMetadataInput): Metadata {
  const canonical = `${siteOrigins[brand]}${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}
