import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  brand: "force",
  path: "/terms",
  title: "Terms & Conditions | LigerForce",
  description: "The terms and conditions governing use of LigerForce's website and services.",
});

const sections = [
  {
    heading: "Acceptance",
    body: "By using the LigerForce website or submitting a booking or requirement form, you agree to these terms. If you don't agree, please don't use the site.",
  },
  {
    heading: "Who provides the service",
    body: "Services under the LigerForce brand are provided by LigerRemote Limited (RC 8936489).",
  },
  {
    heading: "No guaranteed outcomes",
    body: "Submitting a requirement or booking a call does not guarantee a placement or specific outcome. We assess every requirement on its merits and will tell you honestly if something isn't a fit.",
  },
  {
    heading: "Pricing",
    body: "Managed seats are priced per role and scope, structured as a monthly fee that includes recruitment. Current pricing is shown on the site and confirmed before any engagement begins.",
  },
  {
    heading: "Intellectual property",
    body: "LigerRemote Limited owns the content on this site. You may view and use it for your own personal or internal business reference; redistribution or republishing requires written permission.",
  },
  {
    heading: "Liability",
    body: "Our site and the information on it are provided as-is. To the fullest extent permitted by law, we are not liable for indirect or consequential loss arising from your use of the site.",
  },
  {
    heading: "Governing law",
    body: "These terms are governed by Nigerian law. For clients based in the UK, nothing in these terms limits your statutory rights under UK law.",
  },
  {
    heading: "Changes to these terms",
    body: "We may update this page from time to time. The version live on the site at the time you use it is the one that applies.",
  },
];

export default function ForceTermsPage() {
  return (
    <main id="main-content" className="poster-page legal-page">
      <header className="legal-page__header">
        <BrandMark brand="force" href="/force" framed />
        <div className="legal-page__header-links">
          <Link href="/force">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to LigerForce</span>
          </Link>
          <Link href="/force/privacy">Privacy Policy</Link>
        </div>
      </header>

      <section id="terms" className="legal-page__intro">
        <p className="series-label">Legal</p>
        <h1 className="poster-display">Terms &amp; Conditions</h1>
        <p>Last updated: 23 December 2026</p>
        <p>These terms govern your use of the LigerForce website and services.</p>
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
            <a href="mailto:hello@ligerforce.com">hello@ligerforce.com</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
