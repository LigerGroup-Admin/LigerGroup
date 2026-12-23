import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HashNav } from "@/components/hash-nav";
import { CALENDLY_URL } from "@/lib/calendly";
import { pageMetadata } from "@/lib/seo";
import { GROUP_PHONE } from "@/lib/brands";

export const metadata: Metadata = pageMetadata({
  brand: "force",
  path: "/ai-sdr-pilot",
  title: "Managed AI-SDR Pilot | LigerForce",
  description:
    "AI agents run your sales development volume. A named LigerForce operator owns the replies and the results. A 60-day pilot, no long contract.",
});

const whoDoesWhat = [
  {
    ai: "Building and enriching prospect lists",
    operator: "Agreeing your target customers and message with you",
  },
  {
    ai: "First-touch emails and follow-up sequences",
    operator: "Reading and answering every reply",
  },
  {
    ai: "Scheduling and calendar invites",
    operator: "Qualifying leads before they reach your team",
  },
  {
    ai: "CRM updates and activity logging",
    operator: "Protecting your sending domain and brand",
  },
  {
    ai: "Drafting weekly reports",
    operator: "Flagging what's working and what to change",
  },
];

const pilotWeeks = [
  {
    number: "01",
    title: "Set-up",
    body: "A 45-minute call to agree your ideal customer, offer and tone. We set up separate sending domains so your main email is never at risk.",
    meta: "Week 1",
  },
  {
    number: "02",
    title: "Warm-up and first campaigns",
    body: "Small volumes while domains warm up. You approve the first messages before they go out.",
    meta: "Weeks 2-3",
  },
  {
    number: "03",
    title: "Full run",
    body: "Campaigns at full volume, replies handled daily, meetings booked into your calendar.",
    meta: "Weeks 4-8",
  },
  {
    number: "04",
    title: "Review",
    body: "We go through the numbers together. You decide whether to continue, change or stop.",
    meta: "Day 60",
  },
];

const weeklyReport = [
  "Qualified meetings accepted by your sales team",
  "Prospects contacted and reply rate",
  "Positive replies and meetings booked",
  "Cost per meeting booked",
  "Issues caught by your operator before they reached a prospect",
];

export default function AiSdrPilotPage() {
  return (
    <div className="force-page poster-page ai-sdr-page">
      <ScrollReveal />
      <HashNav />
      <SiteHeader
        brand="force"
        nav={[
          { label: "Why AI SDRs stall", href: "#why" },
          { label: "What we offer", href: "#offer" },
          { label: "The 60-day pilot", href: "#pilot" },
          { label: "Investment", href: "#pricing" },
        ]}
        cta={{ label: "Book a 30-minute call", href: CALENDLY_URL }}
      />

      <main id="main-content">
        <section className="force-hero poster-sheet ai-sdr-hero" aria-label="Managed AI-SDR Pilot">
          <div className="force-hero__copy reveal">
            <p className="hero-chip">Now booking</p>
            <h1>Managed AI-SDR Pilot</h1>
            <p className="force-hero__intro">
              AI does the volume. A named operator owns the results.
            </p>
            <Link href={CALENDLY_URL} className="poster-button force-hero__cta">
              Book a 30-minute call
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="force-how ai-sdr-why" id="why">
          <p className="series-label">Why AI SDRs stall</p>
          <h2 className="poster-display">
            Volume was never the hard part.
          </h2>
          <p className="ai-sdr-section__lede">
            AI agents can research, write and send at a volume no human can
            match. You shouldn&rsquo;t pay a person to do that work. But most
            teams that switch to a fully autonomous AI SDR pull back within a
            year. The agent needs someone to run it: tuning messages,
            protecting your email domain, and handling the replies that
            actually turn into revenue. Without that person, results fade and
            nobody owns the outcome.
          </p>
        </section>

        <section className="force-how ai-sdr-offer" id="offer">
          <p className="series-label">What we offer</p>
          <h2 className="poster-display">
            One accountable operator, running the AI for you.
          </h2>
          <p className="ai-sdr-section__lede">
            LigerForce runs your sales development for you. AI agents do the
            volume work. A trained LigerForce operator runs the agents,
            handles every reply and books qualified meetings into your
            calendar. You get the speed and cost of AI, with a named person
            accountable for the results. You don&rsquo;t hire, train or
            supervise anyone.
          </p>
        </section>

        <section className="ai-sdr-matrix" id="roles">
          <p className="series-label">Who does what</p>
          <h2 className="poster-display">Split the work, keep one owner.</h2>
          <div className="poster-table-wrap">
            <table className="poster-table">
              <thead>
                <tr>
                  <th>AI agents handle</th>
                  <th>Your LigerForce operator handles</th>
                </tr>
              </thead>
              <tbody>
                {whoDoesWhat.map((row) => (
                  <tr key={row.ai}>
                    <td data-label="AI agents handle">{row.ai}</td>
                    <td data-label="Your LigerForce operator handles">{row.operator}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="force-how ai-sdr-pilot-weeks" id="pilot">
          <p className="series-label">The 60-day pilot</p>
          <h2 className="poster-display">
            We prove it works on your business before you commit to anything
            longer.
          </h2>
          <div className="force-how__steps">
            {pilotWeeks.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p className="ai-sdr-pilot-weeks__meta">{step.meta}</p>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ai-sdr-report" id="report">
          <p className="series-label">What you&rsquo;ll see every week</p>
          <h2 className="poster-display">
            A one-page report, every Friday.
          </h2>
          <div className="ai-sdr-report__list">
            {weeklyReport.map((item) => (
              <div key={item}>
                <Check size={16} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="ai-sdr-section__lede">
            We agree with you in week 1 what counts as a qualified meeting.
          </p>
        </section>

        <section className="ai-sdr-pricing" id="pricing">
          <p className="series-label">Investment</p>
          <h2 className="poster-display">No set-up fees. No long contract.</h2>
          <div className="poster-table-wrap">
            <table className="poster-table">
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Price</th>
                  <th>Includes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="Plan">60-day pilot</td>
                  <td data-label="Price">USD 1,500 per month (USD 3,000 for the 60 days)</td>
                  <td data-label="Includes">
                    One dedicated operator, AI and outreach tools, sending
                    domains, weekly reports
                  </td>
                </tr>
                <tr>
                  <td data-label="Plan">Ongoing service</td>
                  <td data-label="Price">USD 2,200 per month</td>
                  <td data-label="Includes">
                    Everything in the pilot, plus monthly strategy review
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="ai-sdr-section__lede">
            There are no set-up fees and no long contract. After the pilot,
            you can stop with 30 days&rsquo; notice.
          </p>
        </section>

        <section className="force-trust-security-wrap ai-sdr-compliance">
          <div className="force-trust-security__header">
            <ShieldCheck size={22} aria-hidden="true" />
            <h2>Compliance</h2>
          </div>
          <p className="ai-sdr-section__lede">
            We contact business addresses only, every message includes a
            clear opt-out, and unsubscribes are honoured immediately.
          </p>
        </section>

        <section className="force-ready ink-field ink-field--3 ai-sdr-closing">
          <p>
            Book a 30-minute call to agree your target customers. Your pilot
            can be running within two weeks.
          </p>
          <Link href={CALENDLY_URL} className="poster-button">
            Book a 30-minute call
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>

        <p className="ai-sdr-signoff">
          Obafemi Oshinowo, Founder · <a href="mailto:hello@ligerforce.com">hello@ligerforce.com</a>
        </p>
      </main>

      <SiteFooter
        brand="force"
        statement="LigerForce is a Liger Group business."
        email="hello@ligerforce.com"
        phone={GROUP_PHONE}
        privacyHref="/force/privacy"
        termsHref="/force/terms"
        copyrightEntity="LigerRemote Limited"
      />
    </div>
  );
}
