import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  brand: "remote",
  path: "/privacy",
  title: "Privacy Policy | LigerRemote",
  description: "How LigerRemote collects, uses, and protects your personal data.",
});

const sections = [
  {
    heading: "1. Who We Are",
    body: "LigerRemote Limited (RC 8936489) provides the services on this site.",
  },
  {
    heading: "2. Data Controller",
    body: "LigerRemote Limited (RC 8936489) is the data controller for personal data collected on this site.",
  },
  {
    heading: "3. Data Collection",
    body: "LigerRemote gathers personal information including names, emails, and billing details, plus automatically collected data like IP addresses and browsing behaviour through cookies and analytics tools.",
  },
  {
    heading: "4. Data Usage",
    body: "We process information to match clients with Virtual Assistants, deliver services, process payments, communicate updates, and prevent fraud.",
  },
  {
    heading: "5. Data Sharing",
    body: "We do not sell or rent your personal data. Third-party sharing occurs only with payment processors, email platforms, and analytics services when necessary.",
  },
  {
    heading: "6. Data Retention",
    body: "We keep enquiry and application data for as long as we need it to respond to you — generally no longer than 24 months from your last contact with us, unless an accelerator place or VA engagement begins, in which case we keep relevant records for the duration of that engagement plus a reasonable period afterward for accounting purposes.",
  },
  {
    heading: "7. User Rights",
    body: "Under Nigeria's Data Protection Act 2023 (NDPA) and UK GDPR, you may access, update, delete, or restrict your data. Contact support@ligerremote.com to exercise these rights.",
  },
  {
    heading: "8. Refund Policy",
    body: "All payments for VA services, coaching, and training programmes are non-refundable once purchased, except where LigerRemote cancels the service.",
  },
  {
    heading: "9. Acceptable Use",
    body: "Prohibited activities include harassment, fraudulent information submission, malware uploads, and unauthorized account access.",
  },
];

export default function RemotePrivacyPage() {
  return (
    <main id="main-content" className="remote-terms-page poster-page">
      <header>
        <BrandMark brand="remote" href="/remote" framed />
        <div className="remote-terms-page__header-links">
          <Link href="/remote">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to LigerRemote</span>
          </Link>
          <Link href="/remote/terms">Terms &amp; Conditions</Link>
        </div>
      </header>
      <section className="remote-terms-page__intro">
        <p className="series-label">Legal</p>
        <h1 className="poster-display">Privacy Policy</h1>
        <p>Effective date: December 1, 2024 · Last updated: 23 December 2026</p>
        <p>
          This policy explains what personal data LigerRemote collects, how
          we use it, and the rights you have over it.
        </p>
      </section>
      <div className="remote-terms-page__body">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}
        <section>
          <h2>10. Contact Details</h2>
          <p>
            Email: <a href="mailto:support@ligerremote.com">support@ligerremote.com</a>
            <br />
            Phone: <a href="tel:+2349073892803">+234 907 389 2803</a>
            <br />
            Address: No. 1, Orefamewo Street, Redworth Terraces, Lagos, Nigeria
          </p>
        </section>
      </div>
    </main>
  );
}
