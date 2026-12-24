import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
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
    "Request the LigerRemote sponsor pack and explore funding practical remote-work pathways for African professionals. Sponsorship from $300.",
});

const packages = [
  {
    key: "individual",
    title: "Fund 5 places",
    price: "$300",
    text: "Give five African professionals a place on the four-week accelerator.",
    includes: [
      "Five accelerator places",
      "24 hours of live training for each participant",
      "A participation and completion summary",
    ],
    cta: "Fund 5 places",
    highlight: false,
  },
  {
    key: "cohort",
    title: "Sponsor a full cohort",
    price: "$2,500",
    text: "Back a full cohort of 30 and see what your support achieved.",
    includes: [
      "30 accelerator places",
      "Full report on participation, completion and work-readiness",
      "Mentoring opportunities for your employees",
      "Recognition as cohort sponsor",
    ],
    cta: "Sponsor a cohort",
    highlight: true,
  },
] as const;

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
          <h1 className="poster-display">
            Sponsor the next wave of global talent.
          </h1>
        </div>
        <div>
          <p>
            Fund cohort places, create meaningful workforce impact, and get a
            clear view of the outcomes your sponsorship makes possible.
          </p>
        </div>
      </section>

      <section className="remote-sponsor-packages" aria-label="Sponsorship packages">
        <p className="series-label">Sponsorship packages</p>
        <h2 className="poster-display">Choose the impact you want to fund.</h2>
        <div className="remote-sponsor-packages__grid">
          {packages.map((pkg) => (
            <article
              key={pkg.key}
              className={`remote-sponsor-packages__card${
                pkg.highlight ? " remote-sponsor-packages__card--highlight" : ""
              }`}
            >
              <h3>{pkg.title}</h3>
              <p className="remote-sponsor-packages__price">{pkg.price}</p>
              <p className="remote-sponsor-packages__text">{pkg.text}</p>
              <ul className="remote-sponsor-packages__list">
                {pkg.includes.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/remote/sponsor?interest=${pkg.key}#sponsor-enquiry`}
                className={`poster-button${pkg.highlight ? "" : " poster-button--outline"}`}
              >
                {pkg.cta}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <p className="remote-sponsor-packages__enterprise">
          Planning a larger CSR or foundation partnership?{" "}
          <Link href="/remote/sponsor#sponsor-enquiry" className="text-link">
            Tell us what you want to achieve.
          </Link>
        </p>
      </section>

      <section className="remote-sponsor-page__grid">
        <div className="remote-sponsor-page__intro">
          <p className="series-label">Corporate and institutional sponsorship</p>
          <h2 className="poster-display">Fund a pathway, not just a place.</h2>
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

      <section className="remote-clients">
        <p className="remote-clients__heading">Where sponsorship can lead</p>
        <p className="remote-clients__context">
          Local Insights, a UK business, on working with a LigerRemote graduate.
        </p>
        <LocalInsightsNote className="remote-clients__card" />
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
