import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { SponsorForm } from "@/components/sponsor-form";
import { SiteFooter } from "@/components/site-footer";
import { LocalInsightsNote } from "@/components/local-insights-note";
import { pageMetadata } from "@/lib/seo";
import { GROUP_PHONE } from "@/lib/brands";

export const metadata: Metadata = pageMetadata({
  brand: "remote",
  path: "/sponsor",
  title: "Sponsor a cohort | LigerRemote",
  description:
    "Request the LigerRemote sponsor pack and explore funding practical remote-work pathways for African professionals.",
});

export default function SponsorPage() {
  return (
    <main id="main-content" className="remote-sponsor-page poster-page">
      <header>
        <BrandMark brand="remote" href="/remote" framed />
        <Link href="/remote">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to LigerRemote</span>
        </Link>
      </header>

      <section className="remote-sponsor ink-field ink-field--3" id="sponsors" aria-label="For sponsors">
        <div>
          <p className="series-label">For employers and institutions</p>
          <h2 className="poster-display">
            Sponsor the next wave of global talent.
          </h2>
        </div>
        <div>
          <p>
            Fund cohort places, create meaningful workforce impact, and get a
            clear view of the outcomes your sponsorship makes possible.
          </p>
        </div>
      </section>

      <section className="remote-clients">
        <p className="remote-clients__heading">More from our clients</p>
        <p className="remote-clients__context">
          Hear from the businesses our graduates now work for.
        </p>
        <LocalInsightsNote className="remote-clients__card" />
      </section>

      <section className="remote-sponsor-page__grid">
        <div className="remote-sponsor-page__intro">
          <p className="series-label">Corporate and institutional sponsorship</p>
          <h1 className="poster-display">Fund a pathway, not just a place.</h1>
          <p>
            Sponsor cohort places for ambitious African professionals and receive
            a clear account of participation, completion, work-readiness, and
            the outcomes your support makes possible.
          </p>
          <div>
            {[
              "Cohort and individual sponsorship options",
              "Outcome reporting for CSR and workforce teams",
              "Opportunities for employee mentoring and exposure",
            ].map((item) => (
              <span key={item}>
                <Check size={15} aria-hidden="true" /> {item}
              </span>
            ))}
          </div>
        </div>
        <Suspense fallback={null}>
          <SponsorForm />
        </Suspense>
      </section>
      <SiteFooter
        brand="remote"
        statement="The talent was always here. We built the pathway."
        email="support@ligerremote.com"
        phone={GROUP_PHONE}
        termsHref="/remote/terms"
        privacyHref="/remote/privacy"
        legalLine="LigerRemote Limited, RC 8936489."
        copyrightEntity="LigerRemote Limited"
      />
    </main>
  );
}
