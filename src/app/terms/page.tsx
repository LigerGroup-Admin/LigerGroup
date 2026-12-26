import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  brand: "group",
  path: "/terms",
  title: "Terms & Conditions | Liger Group",
  description: "The terms governing use of theliger.group.",
});

const sections = [
  {
    heading: "Acceptance",
    body: "By using theliger.group, you agree to these terms. If you don't agree, please don't use the site.",
  },
  {
    heading: "This site is an introduction, not a service",
    body: "theliger.group introduces the Liger Group businesses. Using LigerLearn, LigerRemote, or LigerForce's own services or submitting a form to one of them is governed by that business's own terms, not this page.",
  },
  {
    heading: "Intellectual property",
    body: "The content on theliger.group belongs to LigerRemote Limited (RC 8936489), operator of this site on behalf of the Liger Group businesses. You may view and use it for your own personal or internal business reference; redistribution or republishing requires written permission.",
  },
  {
    heading: "Liability",
    body: "This site and the information on it are provided as-is. To the fullest extent permitted by law, we are not liable for indirect or consequential loss arising from your use of it.",
  },
  {
    heading: "Changes to these terms",
    body: "We may update this page from time to time. The version live on the site at the time you use it is the one that applies.",
  },
];

export default function TermsPage() {
  return (
    <main id="main-content" className="group-page poster-page legal-page">
      <header className="legal-page__header">
        <BrandMark brand="group" href="/" framed />
        <div className="legal-page__header-links">
          <Link href="/">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Liger Group</span>
          </Link>
          <Link href="/privacy">Privacy Policy</Link>
        </div>
      </header>

      <section id="terms" className="legal-page__intro">
        <p className="series-label">Legal</p>
        <h1 className="poster-display">Terms &amp; Conditions</h1>
        <p>Last updated: 23 December 2026</p>
        <p>These terms govern your use of theliger.group.</p>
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
            <a href="mailto:hello@theliger.group">hello@theliger.group</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
