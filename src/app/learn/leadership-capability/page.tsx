import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HashNav } from "@/components/hash-nav";
import { pageMetadata } from "@/lib/seo";
import { GROUP_PHONE } from "@/lib/brands";
import { YoutubeTestimonial } from "@/components/youtube-testimonial";

export const metadata: Metadata = pageMetadata({
  brand: "learn",
  path: "/leadership-capability",
  title: "Leadership & Capability | LigerLearn",
  description:
    "Programmes built around a diagnosed business problem and measured against business outcomes: leadership development, sales academies, customer experience, strategy and culture, executive coaching, and One Force.",
});

const practices = [
  {
    number: "01",
    title: "Leadership development",
    body: "Build leaders who can translate strategy into behaviour, accountability, and performance.",
  },
  {
    number: "02",
    title: "Sales academies",
    body: "Strengthen commercial capability around the real decisions and conversations that drive revenue.",
  },
  {
    number: "03",
    title: "Customer experience",
    body: "Align service behaviours, leadership routines, and operating standards around customer value.",
  },
  {
    number: "04",
    title: "Strategy & culture",
    body: "Turn stated values and transformation priorities into the way teams actually work.",
  },
  {
    number: "05",
    title: "Executive coaching",
    body: "Confidential, context-aware support for leaders navigating complexity, transition, and growth.",
  },
];

const participantVideos: {
  videoId: string;
  poster: string;
  posterAlt: string;
  caption: string;
}[] = [
  {
    videoId: "Di3mF5LffIU",
    poster: "/images/learn/coronation-video-cover.jpg",
    posterAlt: "Coronation Insurance Agency Sales Leadership Training: in participants' own words",
    caption: "Participants, Coronation Insurance Agency Sales Leadership Training",
  },
];

export default function LeadershipCapabilityPage() {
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

      <section className="learn-hero poster-sheet learn-subpage-hero" aria-label="Leadership & Capability">
        <div className="learn-hero__scene">
          <div className="learn-hero__scene-placeholder" aria-hidden="true" />
        </div>
        <div className="learn-hero__copy reveal">
          <p className="hero-chip">For HR, L&amp;D and business leaders</p>
          <h1>Leadership &amp; Capability</h1>
          <p className="learn-hero__intro">
            Programmes built around a diagnosed business problem and measured
            against business outcomes.
          </p>
        </div>
      </section>

      <section className="learn-practices" id="practices">
        <p className="series-label">What we solve</p>
        <h2 className="poster-display">Capability for consequential moments.</h2>
        <div className="learn-practices__grid">
          {practices.map((practice) => (
            <article key={practice.number}>
              <span>{practice.number}</span>
              <h3>{practice.title}</h3>
              <p>{practice.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-approach ink-field ink-field--1" id="approach">
        <div className="learn-approach__intro">
          <p className="series-label">How we work</p>
          <h2 className="poster-display">Our four-stage method.</h2>
          <p>
            The method keeps the intervention close to the business
            problem—and makes accountability visible throughout.
          </p>
        </div>
        <div className="learn-approach__steps">
          {[
            ["01", "Diagnose", "Clarify the performance gap and operating context."],
            ["02", "Design", "Build the right journey, practice, and reinforcement."],
            ["03", "Deliver", "Facilitate with senior practitioners and sector fluency."],
            ["04", "Drive impact", "Track application, behaviour, and agreed business signals."],
          ].map(([number, title, body]) => (
            <article key={number}>
              <span>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-one-force">
        <div>
          <p className="series-label">One Force · Post-merger integration</p>
          <h2 className="poster-display">
            Two organisations have signed. Has the workforce joined?
          </h2>
        </div>
        <div>
          <p>
            One Force is our specialised post-merger integration
            intervention—a focused diagnostic and leadership programme for
            business leaders navigating an acquisition, merger, or takeover,
            that harmonises the moving people parts after the transaction
            closes.
          </p>
          <Link href="/learn/one-force" className="poster-button">
            View the One Force overview
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {participantVideos.length > 0 ? (
        <section className="learn-participant-videos">
          <p className="series-label">What participants say</p>
          <h2 className="poster-display">
            Coronation Insurance Agency Sales Leadership Training: in
            participants&rsquo; own words
          </h2>
          <div className="learn-participant-videos__grid">
            {participantVideos.map((video) => (
              <YoutubeTestimonial key={video.videoId} {...video} />
            ))}
          </div>
          <blockquote className="learn-participant-videos__quote">
            &ldquo;The most valuable aspect was the practical strategies on
            team management, effective communication, and client engagement.
            I also appreciated the insights on consistency, follow-up, and
            accountability, as they are essential for improving sales results
            and overall performance.&rdquo;
            <footer>Participant, Stanbic IBTC Sales Leadership Retreat</footer>
          </blockquote>
        </section>
      ) : null}

      <section className="learn-recent-work">
        <p className="series-label">Recent work</p>
        <p className="learn-recent-work__entry">
          Coronation Insurance Agency (sales leadership training)
        </p>
        <p className="learn-recent-work__entry">
          Stanbic IBTC (sales leadership retreat)
        </p>
      </section>

      <section className="ink-field ink-field--3 learn-cta-closing">
        <p>Ready to discuss a programme?</p>
        <Link
          href="/learn?enquiry=leadership-capability#conversation"
          className="poster-button"
        >
          Discuss a programme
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
