import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  brand: "learn",
  path: "/privacy",
  title: "Privacy Policy | LigerLearn",
  description: "How LigerLearn collects, uses, and protects your personal data.",
});

const sections = [
  {
    heading: "Who we are",
    body: "LigerLearn Limited (RC 1318814) provides the services on this site.",
  },
  {
    heading: "Data controller",
    body: "LigerLearn Limited (RC 1318814) is the data controller for personal data collected on this site.",
  },
  {
    heading: "What we collect",
    body: "When you start a conversation or request the One Force overview, we collect your name, work email, organisation, your role, what kind of conversation you're after, a short description of the business problem (or your merger-journey stage), and anything else you tell us in the form.",
  },
  {
    heading: "Why we collect it",
    body: "To respond to your enquiry, understand the context before a conversation, and follow up about next steps. We don't use it for anything beyond that purpose.",
  },
  {
    heading: "How long we keep it",
    body: "We keep enquiry data for as long as we need it to respond to you — generally no longer than 24 months from your last contact with us, unless a programme or engagement begins, in which case we keep relevant records for the duration of that engagement plus a reasonable period afterward for accounting purposes.",
  },
  {
    heading: "We don't sell your data",
    body: "We do not sell or rent personal data to third parties. We share data only with the service providers who help us operate — for example, hosting and email delivery — and only to the extent needed for them to provide that service.",
  },
  {
    heading: "Your rights",
    body: "Under Nigeria's Data Protection Act 2023 (NDPA), you can ask us to access, correct, or delete the personal data we hold about you at any time. Contact us using the details below and we'll action it promptly.",
  },
];

export default function LearnPrivacyPage() {
  return (
    <main id="main-content" className="poster-page legal-page">
      <header className="legal-page__header">
        <BrandMark brand="learn" href="/learn" framed />
        <div className="legal-page__header-links">
          <Link href="/learn">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to LigerLearn</span>
          </Link>
          <Link href="/learn/terms">Terms &amp; Conditions</Link>
        </div>
      </header>

      <section id="privacy" className="legal-page__intro">
        <p className="series-label">Legal</p>
        <h1 className="poster-display">Privacy Policy</h1>
        <p>Last updated: 23 December 2026</p>
        <p>
          This policy explains what personal data LigerLearn collects
          through our contact and overview-request forms, why, and the
          rights you have over it.
        </p>
      </section>

      <div className="legal-page__body">
        {sections.map((section) => (
          <section key={section.heading}>
            <h3>{section.heading}</h3>
            <p>{section.body}</p>
          </section>
        ))}

        <section>
          <h3>Contact</h3>
          <p>
            For data requests, or any question about this page, email{" "}
            <a href="mailto:support@ligerlearn.org">support@ligerlearn.org</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
