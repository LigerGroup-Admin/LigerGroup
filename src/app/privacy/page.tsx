import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  brand: "group",
  path: "/privacy",
  title: "Privacy Policy | Liger Group",
  description:
    "How theliger.group handles personal data, and where to find each Liger Group business's own privacy policy.",
});

const sections = [
  {
    heading: "Who operates this site",
    body: "This website is operated by LigerRemote Limited (RC 8936489) on behalf of the Liger Group businesses — LigerLearn, LigerRemote, and LigerForce.",
  },
  {
    heading: "Data controller",
    body: "LigerRemote Limited (RC 8936489) is the data controller for personal data collected on this site.",
  },
  {
    heading: "What this page covers",
    body: "theliger.group is an introduction to the three Liger Group businesses; it doesn't collect personal data through forms itself. Each business handles its own enquiries, applications, and bookings under its own privacy policy: see LigerLearn's, LigerRemote's, or LigerForce's privacy page for what that business collects, why, and your rights over it.",
  },
  {
    heading: "What we do collect here",
    body: "Like most websites, this site uses basic analytics (see our cookie banner) to understand how visitors use it. We don't use this to identify you personally, and we don't sell or share it with third parties beyond the analytics provider needed to run it.",
  },
  {
    heading: "Your rights",
    body: "Under Nigeria's Data Protection Act 2023 (NDPA), you can ask us to access, correct, or delete any personal data we hold about you at any time. Contact us using the details below and we'll action it promptly.",
  },
];

export default function PrivacyPage() {
  return (
    <main id="main-content" className="group-page poster-page legal-page">
      <header className="legal-page__header">
        <BrandMark brand="group" href="/" framed />
        <div className="legal-page__header-links">
          <Link href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Liger Group</span>
          </Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
        </div>
      </header>

      <section id="privacy" className="legal-page__intro">
        <p className="series-label">Legal</p>
        <h1 className="poster-display">Privacy Policy</h1>
        <p>Last updated: 23 December 2026</p>
        <p>
          This page explains what personal data theliger.group collects, and
          where to find the privacy policy for each individual Liger Group
          business.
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
            <a href="mailto:hello@theliger.group">hello@theliger.group</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
