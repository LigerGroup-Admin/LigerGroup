import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  brand: "learn",
  path: "/terms",
  title: "Terms & Conditions | LigerLearn",
  description: "The terms and conditions governing use of LigerLearn's website and services.",
});

const sections = [
  {
    heading: "Acceptance",
    body: "By using the LigerLearn website or submitting a form, you agree to these terms. If you don't agree, please don't use the site.",
  },
  {
    heading: "Who provides the service",
    body: "LigerLearn Limited (RC 1318814) provides the services on this site.",
  },
  {
    heading: "No guaranteed outcomes",
    body: "Starting a conversation or requesting an overview does not guarantee a programme, engagement, or specific outcome. We assess every enquiry on its merits and will tell you honestly if something isn't a fit.",
  },
  {
    heading: "Intellectual property",
    body: "LigerLearn Limited owns the content on this site. You may view and use it for your own personal or internal business reference; redistribution or republishing requires written permission.",
  },
  {
    heading: "Liability",
    body: "Our site and the information on it are provided as-is. To the fullest extent permitted by law, we are not liable for indirect or consequential loss arising from your use of the site.",
  },
  {
    heading: "Changes to these terms",
    body: "We may update this page from time to time. The version live on the site at the time you use it is the one that applies.",
  },
];

export default function LearnTermsPage() {
  return (
    <main id="main-content" className="poster-page legal-page">
      <header className="legal-page__header">
        <BrandMark brand="learn" href="/learn" framed />
        <div className="legal-page__header-links">
          <Link href="/learn">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to LigerLearn</span>
          </Link>
          <Link href="/learn/privacy">Privacy Policy</Link>
        </div>
      </header>

      <section id="terms" className="legal-page__intro">
        <p className="series-label">Legal</p>
        <h1 className="poster-display">Terms &amp; Conditions</h1>
        <p>Last updated: 23 December 2026</p>
        <p>These terms govern your use of the LigerLearn website and services.</p>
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
            For any question about this page, email{" "}
            <a href="mailto:support@ligerlearn.org">support@ligerlearn.org</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
