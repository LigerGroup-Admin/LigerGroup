import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HashNav } from "@/components/hash-nav";
import { pageMetadata } from "@/lib/seo";
import { GROUP_PHONE } from "@/lib/brands";

export const metadata: Metadata = pageMetadata({
  brand: "learn",
  path: "/executive-search",
  title: "Retained Executive Search | LigerLearn",
  description:
    "Confidential, retained search for senior and critical roles, for boards, CEOs and founders.",
});

const processSteps = [
  {
    number: "01",
    title: "Brief and role scoping",
    body: "We clarify the mandate, the context, and what success in the role looks like.",
  },
  {
    number: "02",
    title: "Market mapping and confidential approach",
    body: "We map the relevant market and approach candidates discreetly.",
  },
  {
    number: "03",
    title: "Assessment and shortlist",
    body: "Candidates are assessed against the mandate before a shortlist is presented.",
  },
  {
    number: "04",
    title: "Client interviews and references",
    body: "You meet the shortlist; we complete references on your preferred candidate.",
  },
  {
    number: "05",
    title: "Offer and onboarding support",
    body: "We support the offer process and the first stage of onboarding.",
  },
];

export default function ExecutiveSearchPage() {
  return (
    <main id="main-content" className="learn-page one-force-page poster-page">
      <ScrollReveal />
      <HashNav />
      <header>
        <BrandMark brand="learn" href="/learn" framed />
        <Link href="/learn">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to LigerLearn</span>
        </Link>
      </header>

      <section className="learn-hero poster-sheet learn-subpage-hero" aria-label="Retained Executive Search">
        <div className="learn-hero__scene">
          <div className="learn-hero__scene-placeholder" aria-hidden="true" />
        </div>
        <div className="learn-hero__copy reveal">
          <p className="hero-chip">For boards, CEOs and founders</p>
          <h1>Retained Executive Search</h1>
          <p className="learn-hero__intro">
            Confidential, retained search for senior and critical roles.
          </p>
        </div>
      </section>

      <section className="one-force-problem">
        <div>
          <p className="series-label">Who it&rsquo;s for</p>
          <h2 className="poster-display">
            Boards, CEOs and founders filling senior or critical roles.
          </h2>
        </div>
        <div>
          <p>
            We run a confidential, retained process for mandates where the
            wrong appointment is expensive and the right one is decisive.
          </p>
          <p>
            We don&rsquo;t disclose your organisation&rsquo;s name to
            candidates until you&rsquo;re ready.
          </p>
        </div>
      </section>

      <section className="one-force-signals ink-field ink-field--1">
        <p className="series-label">The process</p>
        <h2 className="poster-display">Five steps, one mandate.</h2>
        <div className="one-force-signals__grid">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-testimonial" aria-label="Client testimonial">
        <p className="learn-testimonial__eyebrow">Executive search</p>
        <div className="learn-testimonial__card">
          <div className="learn-testimonial__logo-tile">
            <Image
              src="/images/learn/iomi-water-logo.png"
              alt="IOMI Water"
              width={160}
              height={40}
            />
          </div>
          <div className="learn-testimonial__body">
            <span className="learn-testimonial__mark" aria-hidden="true">
              “
            </span>
            <blockquote>
              “You understood both what IOMI needs at this stage and the
              significance of finding the right person to lead it. Your
              guidance throughout the process gave us the clarity and
              confidence to recognise that person. Thank you for being such
              an important part of this defining appointment and of IOMI’s
              unfolding story.”
            </blockquote>
            <figcaption>
              <span>
                Yinka Ogunsulire &amp; Mosun Ogunbanjo
                <em>
                  Founding Director &amp; Co-Founding Director, IOMI Water
                  Company
                </em>
              </span>
            </figcaption>
            <p className="learn-testimonial__mandate">
              Executive search mandate LL-IOMI-MD-001 — MD search, completed.
            </p>
          </div>
        </div>
      </section>

      <section className="learn-recent-work">
        <p className="series-label">Recent work</p>
        <p className="learn-recent-work__entry">
          IOMI Water Company (MD search)
        </p>
      </section>

      <section className="ink-field ink-field--3 learn-cta-closing">
        <p>Ready to discuss a search?</p>
        <Link
          href="/learn?enquiry=executive-search#conversation"
          className="poster-button"
        >
          Discuss a search
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </section>

      <SiteFooter
        brand="learn"
        statement="Serious capability work begins with a serious business question."
        email="support@ligerlearn.org"
        phone={GROUP_PHONE}
        privacyHref="/learn/privacy"
        termsHref="/learn/terms"
        copyrightEntity="LigerLearn Limited"
      />
    </main>
  );
}
