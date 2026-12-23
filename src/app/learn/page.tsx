import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Check, ExternalLink } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HashNav } from "@/components/hash-nav";
import { ClientTrust } from "@/components/client-trust";
import { LearnConversationForm } from "@/components/learn-conversation-form";
import { pageMetadata } from "@/lib/seo";
import { FOUNDER_NAME, FOUNDER_CREDENTIALS, FOUNDER_LINKEDIN, GROUP_PHONE } from "@/lib/brands";

export const metadata: Metadata = pageMetadata({
  brand: "learn",
  path: "/",
  title: "LigerLearn | Corporate capability and executive search",
  description:
    "Leadership and capability programmes and retained executive search, grounded in measurable business outcomes.",
});

const serviceLines = [
  {
    key: "leadership-capability",
    title: "Leadership & Capability",
    audience: "For HR, L&D and business leaders",
    body: "Programmes built around a diagnosed business problem and measured against business outcomes.",
    cta: "Discuss a programme",
    href: "/learn/leadership-capability",
  },
  {
    key: "executive-search",
    title: "Executive Search",
    audience: "For boards, CEOs and founders",
    body: "Confidential, retained search for senior and critical roles.",
    cta: "Discuss a search",
    href: "/learn/executive-search",
  },
];

export default function LearnHomePage() {
  return (
    <div className="learn-page poster-page">
      <ScrollReveal />
      <HashNav />
      <SiteHeader
        brand="learn"
        nav={[
          { label: "Leadership & Capability", href: "/learn/leadership-capability" },
          { label: "Executive Search", href: "/learn/executive-search" },
          { label: "Our approach", href: "/learn/leadership-capability#approach" },
          { label: "Contact", href: "#conversation" },
        ]}
        cta={{ label: "Start a conversation", href: "#conversation" }}
      />

      <main id="main-content">
        <section className="learn-hero poster-sheet" aria-label="LigerLearn">
          <div className="learn-hero__scene learn-hero__scene--zoom">
            <Image
              src="/images/learn/coronation-group-v2.webp"
              alt="Obafemi Oshinowo with participants at the Coronation Insurance Agency Sales Leadership Training"
              fill
              priority
              sizes="100vw"
              className="learn-hero__scene-img"
            />
          </div>
          <div className="learn-hero__copy reveal">
            <p className="hero-chip">
              Corporate capability · Leadership advisory
            </p>
            <h1>
              We start with{" "}your
              <br />
              <span className="learn-hero__underline">business problem.</span>
            </h1>
            <p className="learn-hero__intro">
              Leadership, commercial capability and workforce alignment.
            </p>
            <div className="learn-hero__ctas">
              <Link href="/learn/leadership-capability" className="poster-button learn-hero__cta--solid">
                Discuss a programme
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/learn/executive-search" className="poster-button poster-button--outline">
                Discuss a search
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <div className="caption-bar ink-field ink-field--1 learn-hero__caption">
          <p className="caption-bar__imperative">
            <strong>Performance</strong> before programmes.
          </p>
          <Link href="#work" className="poster-button poster-button--warm">
            Explore our work
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <ClientTrust
          label="Our leadership's experience includes"
          className="learn-trust"
        />

        <section className="learn-position ink-field ink-field--2">
          <p className="series-label">The standard we hold</p>
          <blockquote>
            If the intervention cannot connect to revenue, retention,
            performance, risk, or succession, it is not yet well designed.
          </blockquote>
          <p>
            Activity is not impact. We diagnose the performance context, design
            around the work, and agree how change will be observed before
            delivery begins.
          </p>
        </section>

        <section className="learn-services" id="work">
          <p className="series-label">Two ways we work with you</p>
          <h2 className="poster-display">
            Capability for consequential moments.
          </h2>
          <div className="learn-services__grid">
            {serviceLines.map((line) => (
              <article key={line.key} className="learn-services__card">
                <p className="learn-services__audience">{line.audience}</p>
                <h3>{line.title}</h3>
                <p>{line.body}</p>
                <Link href={line.href} className="poster-button poster-button--outline">
                  {line.cta}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="learn-leadership" id="leadership">
          <p className="series-label">Leadership</p>
          <div className="learn-leadership__grid">
            <article className="learn-leadership__entry">
              <div className="duotone">
                <Image
                  src="/images/learn/femi.jpg"
                  alt="Obafemi Oshinowo, Founding Partner of LigerLearn"
                  width={640}
                  height={800}
                />
              </div>
              <div className="learn-leadership__copy">
                <h2 className="poster-display">{FOUNDER_NAME}</h2>
                <p className="learn-leadership__role">Founding Partner</p>
                <p className="learn-leadership__bio">{FOUNDER_CREDENTIALS}</p>
                <a
                  className="text-link"
                  href={FOUNDER_LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="learn-leadership__entry">
              <div className="duotone">
                <Image
                  src="/images/learn/eseohe.jpg"
                  alt="Eseohe Kanu, Certified Coach and Facilitator at LigerLearn"
                  width={640}
                  height={800}
                />
              </div>
              <div className="learn-leadership__copy">
                <h2 className="poster-display">Eseohe Kanu</h2>
                <p className="learn-leadership__role">Certified Coach &amp; Facilitator</p>
                <div className="learn-leadership__credentials">
                  <span>
                    <Award size={15} aria-hidden="true" /> Certified Coach
                  </span>
                  <span>
                    <Award size={15} aria-hidden="true" /> ThinkBuzan Licensed Instructor
                  </span>
                  <span>
                    <Award size={15} aria-hidden="true" /> Accredited Facilitator &amp; Corporate Trainer
                  </span>
                </div>
                <p className="learn-leadership__bio">
                  A Certified Coach, ThinkBuzan Licensed Instructor, and
                  accredited Facilitator and Corporate Trainer.
                </p>
                <a
                  className="text-link"
                  href="https://www.linkedin.com/in/eseohe-kanu-9975068/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Connect on LinkedIn
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section
          className="learn-conversation ink-field ink-field--3"
          id="conversation"
        >
          <div>
            <p className="series-label">Start with the problem</p>
            <h2 className="poster-display">
              If performance is not where it needs to be, we would like to
              understand why.
            </h2>
          </div>
          <div>
            <div className="learn-conversation__list">
              {[
                "A clear, senior conversation",
                "No pre-packaged programme pitch",
                "A practical recommendation—even if it is not us",
              ].map((item) => (
                <p key={item}>
                  <Check size={16} aria-hidden="true" /> {item}
                </p>
              ))}
            </div>
            <Suspense fallback={null}>
              <LearnConversationForm />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter
        brand="learn"
        statement="Serious capability work begins with a serious business question."
        email="support@ligerlearn.org"
        phone={GROUP_PHONE}
        privacyHref="/learn/privacy"
        termsHref="/learn/terms"
        copyrightEntity="LigerLearn Limited"
      />
    </div>
  );
}
