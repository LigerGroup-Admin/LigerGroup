import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  brand: "force",
  path: "/privacy",
  title: "Privacy Policy | LigerForce",
  description: "How LigerForce collects, uses, and protects your personal data.",
});

const sections = [
  {
    heading: "Who we are",
    body: "Services under the LigerForce brand are provided by LigerRemote Limited (RC 8936489).",
  },
  {
    heading: "Data controller",
    body: "LigerRemote Limited (RC 8936489) is the data controller for personal data collected on this site.",
  },
  {
    heading: "What we collect",
    body: "When you book a call or submit a requirement, we collect your name, work email, company, team size, the role or support you need, your preferred timeline and working hours, and anything else you tell us in the form.",
  },
  {
    heading: "Why we collect it",
    body: "To respond to your booking or requirement, match you with the right support, and follow up about next steps. We don't use it for anything beyond that purpose.",
  },
  {
    heading: "How long we keep it",
    body: "We keep enquiry data for as long as we need it to respond to you — generally no longer than 24 months from your last contact with us, unless an engagement begins, in which case we keep relevant records for the duration of that engagement plus a reasonable period afterward for accounting purposes.",
  },
  {
    heading: "We don't sell your data",
    body: "We do not sell or rent personal data to third parties. We share data only with the service providers who help us operate — for example, hosting, scheduling, and email delivery — and only to the extent needed for them to provide that service.",
  },
  {
    heading: "Your rights",
    body: "Under Nigeria's Data Protection Act 2023 (NDPA) and, where you're a UK-based client or applicant, UK GDPR, you can ask us to access, correct, or delete the personal data we hold about you at any time. Contact us using the details below and we'll action it promptly.",
  },
];

export default function ForcePrivacyPage() {
  return (
    <main id="main-content" className="poster-page legal-page">
      <header className="legal-page__header">
        <BrandMark brand="force" href="/force" framed />
        <div className="legal-page__header-links">
          <Link href="/force">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to LigerForce</span>
          </Link>
          <Link href="/force/terms">Terms &amp; Conditions</Link>
        </div>
      </header>

      <section id="privacy" className="legal-page__intro">
        <p className="series-label">Legal</p>
        <h1 className="poster-display">Privacy Policy</h1>
        <p>Last updated: 23 December 2026</p>
        <p>
          This policy explains what personal data LigerForce collects
          through our booking and requirement forms, why, and the rights
          you have over it.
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
            <a href="mailto:hello@ligerforce.com">hello@ligerforce.com</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
