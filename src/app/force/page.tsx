import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock3,
  FileSignature,
  Globe,
  IdCard,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HashNav } from "@/components/hash-nav";
import { ForceBookingForm } from "@/components/force-booking-form";
import { LocalInsightsNote } from "@/components/local-insights-note";
import { CALENDLY_URL } from "@/lib/calendly";
import { pageMetadata } from "@/lib/seo";
import { FOUNDER_LINKEDIN, GROUP_PHONE } from "@/lib/brands";

export const metadata: Metadata = pageMetadata({
  brand: "force",
  path: "/",
  title: "LigerForce | Managed remote talent",
  description:
    "Vetted remote professionals with structured onboarding, performance support, and one accountable partner. From $1,500/month per seat, with recruitment and management included.",
});

const steps = [
  {
    number: "01",
    title: "Set the brief",
    body: "Tell us the work, the outcomes, and the way your team operates. We challenge ambiguity before it becomes a hiring problem.",
  },
  {
    number: "02",
    title: "Meet the right person",
    body: "We source from a trained talent pipeline, test for the role, and introduce a small number of credible matches.",
  },
  {
    number: "03",
    title: "Get managed delivery",
    body: "We support onboarding, performance, HR, and continuity. You direct the work; we protect the working relationship.",
  },
];

const vettingSteps = [
  {
    number: "01",
    title: "Application and assessment",
    body: "Candidates are screened against role-specific criteria before they enter the pipeline.",
  },
  {
    number: "02",
    title: "4-week remote-work accelerator",
    body: "Communication, digital workflow, and client-readiness training built for distributed teams.",
  },
  {
    number: "03",
    title: "Supervised internship on real tasks",
    body: "Candidates deliver real work under supervision—not a classroom simulation.",
  },
  {
    number: "04",
    title: "ID, references, NDA and IP assignment",
    body: "ID and reference checks, plus a signed NDA and IP assignment, before day one.",
  },
];

const faqs = [
  {
    q: "What does it cost?",
    a: "From $1,500/month per full-time seat, depending on role and scope. One monthly price covers recruitment, onboarding, management and replacement.",
  },
  {
    q: "What time zones do you cover?",
    a: "UK hours fully, US hours on a scheduled overlap. We'll confirm the detail on the call.",
  },
  {
    q: "What happens if it isn't working out?",
    a: "We address performance first. If needed, we replace the team member as part of your monthly seat price.",
  },
];

const roles = [
  {
    slug: "va",
    title: "Virtual Assistant (VA)",
    description:
      "Trained to work with AI tools—drafting, research, and scheduling—and to handle what AI can't: judgement, follow-through, and client communication.",
  },
  {
    slug: "sdr",
    title: "Sales Development Rep (SDR)",
    description:
      "Outbound prospecting, lead qualification, and CRM discipline to keep your pipeline full.",
  },
  {
    slug: "support",
    title: "Customer Support Specialist",
    description:
      "Ticket resolution, live chat, and client communication with your tone and SOPs.",
  },
  {
    slug: "ea",
    title: "Executive Assistant (EA)",
    description:
      "High-trust support for founders and execs—scheduling, correspondence, and gatekeeping.",
  },
  {
    slug: "bookkeeping",
    title: "Bookkeeping & Admin Support",
    description:
      "Invoicing, reconciliation, and back-office admin, trained on your existing tools.",
  },
  {
    slug: "social",
    title: "Social Media / Content Coordinator",
    description:
      "Content scheduling, community management, and reporting across your channels.",
  },
];

const included = [
  "Role-specific vetting",
  "Structured onboarding",
  "Performance check-ins",
  "HR and attendance support",
  "Continuity planning",
  "One commercial relationship",
];

const trustPoints = [
  {
    text: "Every placement includes a signed NDA and IP assignment agreement before day one.",
    icon: FileSignature,
    priority: true,
  },
  {
    text: "Our data handling practices are aligned with UK GDPR requirements for our UK-based clients.",
    icon: Globe,
    priority: true,
  },
  {
    text: "Candidates are ID-verified and reference-checked prior to placement.",
    icon: IdCard,
    priority: false,
  },
  {
    text: "All work is conducted through secure, client-approved communication and file-sharing tools—never personal devices or unmanaged accounts.",
    icon: Lock,
    priority: false,
  },
];

export default function ForceHomePage() {
  return (
    <div className="force-page poster-page">
      <ScrollReveal />
      <HashNav />
      <SiteHeader
        brand="force"
        nav={[
          { label: "Roles", href: "#roles" },
          { label: "How we vet", href: "#vetting" },
          { label: "Why managed", href: "#managed" },
          { label: "What clients say", href: "#client-note" },
        ]}
        cta={{ label: "Book a 30-minute call", href: CALENDLY_URL }}
      />

      <main id="main-content">
        <section className="force-hero poster-sheet" aria-label="LigerForce">
          <div className="force-hero__scene">
            <Image
              className="force-hero__scene-img--desktop"
              src="/images/force/headset-laptop.jpg"
              alt="Headset resting on a laptop, ready for remote work"
              fill
              priority
              sizes="100vw"
            />
            <Image
              className="force-hero__scene-img--mobile"
              src="/images/force/headset-laptop-mobile.jpg"
              alt="Headset resting on a laptop, ready for remote work"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="force-hero__copy reveal">
            <p className="hero-chip">Remote talent without the uncertainty</p>
            <h1 className="force-hero__headline">
              Managed.
              <br />
              Vetted.
              <br />
              <span className="force-hero__word-accent">Accountable.</span>
            </h1>
            <Link href={CALENDLY_URL} className="poster-button force-hero__cta">
              Book a 30-minute call
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <p className="force-hero__intro">
              From $1,500/month per full-time seat. One monthly price covers
              recruitment, management and replacement.
            </p>
          </div>
        </section>

        <div className="caption-bar ink-field ink-field--deep force-hero__caption">
          <p className="caption-bar__imperative">
            Add capacity. Not complexity.
          </p>
        </div>

        <section className="force-pilot-teaser" aria-label="AI-SDR pilot">
          <p className="force-pilot-teaser__kicker">
            <span className="force-pilot-teaser__dot" aria-hidden="true" />
            Now booking: Managed AI-SDR pilot.
          </p>
          <h2 className="poster-display force-pilot-teaser__headline">
            <span className="force-pilot-teaser__beat force-pilot-teaser__beat--1">
              AI does the volume,
            </span>{" "}
            <span className="force-pilot-teaser__beat force-pilot-teaser__beat--2">
              a named operator{" "}
              <span className="force-pilot-teaser__underline">owns the results</span>.
            </span>
          </h2>
          <p className="force-pilot-teaser__detail">60 days, no long contract.</p>
          <p className="force-pilot-teaser__compare">
            A managed seat is a person working for you. The AI-SDR pilot is a
            sales outcome run for you.
          </p>
          <Link
            href="/force/ai-sdr-pilot"
            className="poster-button poster-button--outline force-pilot-teaser__cta"
          >
            See the AI-SDR pilot
            <ArrowRight size={15} aria-hidden="true" className="force-pilot-teaser__cta-arrow" />
          </Link>
        </section>

        <section className="force-roles" id="roles">
          <p className="series-label">Roles we place</p>
          <h2 className="poster-display">
            Match the role to the work, not the other way round.
          </h2>
          <div className="force-roles__grid">
            {roles.map((item) => (
              <article key={item.slug}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link
                  href={`/force?role=${item.slug}#book`}
                  className="force-roles__cta"
                >
                  Request this role
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="force-facts" aria-label="Service facts">
          <div>
            <span>Typical introduction</span>
            <strong>5 business days</strong>
          </div>
          <div>
            <span>Management model</span>
            <strong>HR + performance + continuity</strong>
          </div>
          <div>
            <span>Your point of contact</span>
            <strong>One accountable partner</strong>
          </div>
        </section>

        <section className="force-how" id="how">
          <p className="series-label">A clearer way to hire remotely</p>
          <h2 className="poster-display">
            Not a marketplace. A managed relationship.
          </h2>
          <div className="force-how__steps">
            {steps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="force-vetting" id="vetting">
          <p className="series-label">How we vet</p>
          <h2 className="poster-display">
            Every placement earns its way through four checkpoints.
          </h2>
          <div className="force-how__steps">
            {vettingSteps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
          <p className="force-vetting__note">
            Not every graduate is deployed. Selection is based on demonstrated
            competence.
          </p>
        </section>

        <section className="force-managed ink-field ink-field--1" id="managed">
          <div className="force-managed__statement">
            <p className="series-label">We know what you are thinking</p>
            <h2>
              “I have tried a remote freelancer before. It created more work,
              not less.”
            </h2>
          </div>
          <div className="force-managed__answers">
            <div>
              <span>01</span>
              <p>
                Talent is trained, assessed, and tested in real working
                conditions before a match is made.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <strong>You do not inherit the HR burden.</strong> We support
                onboarding, attendance, performance conversations, and
                continuity.
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <strong>There is someone accountable.</strong> When something
                needs attention, you have a partner—not a platform ticket.
              </p>
            </div>
          </div>
        </section>

        <section className="force-note" id="client-note">
          <p className="force-note__eyebrow">What clients say</p>
          <h2 className="poster-display force-note__heading">
            A managed relationship, without building another hiring function.
          </h2>
          <p className="force-note__lede">
            A real client relationship, in their own words.
          </p>
          <LocalInsightsNote className="force-note__card" />
        </section>

        <section className="force-included">
          <p className="series-label">Built into every placement</p>
          <h2 className="poster-display">Less uncertainty. Fewer loose ends.</h2>
          <div className="force-included__list">
            {included.map((item) => (
              <div key={item}>
                <Check size={16} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="force-trust-security-wrap">
          <div className="force-trust-security__header">
            <ShieldCheck size={22} aria-hidden="true" />
            <h2>Built on trust, not just talent</h2>
          </div>
          <div className="force-trust-security__grid">
            {trustPoints.map((point) => (
              <div
                key={point.text}
                className={
                  point.priority
                    ? "force-trust-security__card force-trust-security__card--priority"
                    : "force-trust-security__card"
                }
              >
                <point.icon size={20} aria-hidden="true" />
                <p>{point.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="force-faq" id="faqs">
          <p className="series-label">Good questions</p>
          <h2 className="poster-display">Before you book the call.</h2>
          <div className="poster-faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="force-book" id="book">
          <div className="force-book__intro">
            <p className="series-label">One useful conversation</p>
            <h2 className="poster-display">Tell us where work is getting stuck.</h2>
            <p>
              In 30 minutes we will establish whether the LigerForce model fits
              the role you need. If it does not, we will say so.
            </p>
            <div>
              <span>
                <Clock3 size={16} aria-hidden="true" /> 30 minutes
              </span>
              <span>
                <ShieldCheck size={16} aria-hidden="true" /> No hard sell
              </span>
            </div>
          </div>
          <Suspense fallback={null}>
            <ForceBookingForm />
          </Suspense>
        </section>

        <section className="force-ready ink-field ink-field--3">
          <p>Already know exactly what you need?</p>
          <Link href="/force/requirement" className="poster-button">
            Submit a requirement
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>

        <section className="force-founder" aria-label="Who you're working with">
          <p className="series-label">Who you&rsquo;re working with</p>
          <div className="force-founder__grid">
            <div className="force-founder__photo">
              <Image
                src="/images/force/obafemi-oshinowo.jpg"
                alt="Obafemi Oshinowo, Founder, LigerForce"
                width={400}
                height={400}
              />
            </div>
            <div>
              <h2 className="poster-display">Obafemi Oshinowo, Founder</h2>
              <p className="force-founder__bio">
                20+ years building and leading teams across HR, leadership
                and organisational development (FCIPD, GPHR, ICF ACC). I
                personally oversee every LigerForce placement.
              </p>
              <a
                className="text-link"
                href={FOUNDER_LINKEDIN}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* LigerForce has no UK entity yet, so the footer intentionally shows
          no registration number or legal entity name. */}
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
