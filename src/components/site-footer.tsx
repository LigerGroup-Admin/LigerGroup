import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { publicBrands, siteOrigins, socialLinksByBrand, type BrandKey } from "@/lib/brands";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TelegramIcon,
  XIcon,
} from "@/components/social-icons";

const socialIcons = {
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  facebook: FacebookIcon,
  telegram: TelegramIcon,
};

type SiteFooterProps = {
  brand: BrandKey;
  statement: string;
  email: string;
  light?: boolean;
  termsHref?: string;
  privacyHref?: string;
  phone?: string;
  legalLine?: React.ReactNode;
  extraLinks?: { label: string; href: string }[];
  /** The registered company named in the copyright line, e.g. "LigerRemote Limited". */
  copyrightEntity: string;
};

export function SiteFooter({
  brand,
  statement,
  email,
  termsHref,
  privacyHref,
  phone,
  legalLine,
  extraLinks,
  copyrightEntity,
}: SiteFooterProps) {
  // Brands without their own dedicated Terms/Privacy page link to the
  // shared group-level page instead.
  const resolvedPrivacyHref = privacyHref ?? "/privacy";
  const resolvedTermsHref = termsHref ?? "/terms";
  const siblingBrands = publicBrands.filter((item) => item.key !== brand);
  const socialLinks = socialLinksByBrand[brand];

  return (
    <footer className="site-footer ink-field ink-field--deep">
      <div className="site-footer__main">
        <BrandMark brand={brand} />
        <div>
          <p className="site-footer__statement">{statement}</p>
          {legalLine ? <p className="site-footer__legal">{legalLine}</p> : null}
          <div className="site-footer__contact">
            <a href={`mailto:${email}`} className="site-footer__email">
              {email}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            {phone ? (
              <a href={`tel:${phone.replace(/\s+/g, "")}`} className="site-footer__phone">
                {phone}
              </a>
            ) : null}
          </div>
          {socialLinks.length > 0 ? (
            <div className="site-footer__social">
              {socialLinks.map((item) => {
                const Icon = socialIcons[item.icon];
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                  >
                    <Icon size={17} />
                  </a>
                ) : (
                  <span key={item.label} aria-label={`${item.label} — coming soon`}>
                    <Icon size={17} />
                  </span>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
      {siblingBrands.length > 0 ? (
        <div className="site-footer__siblings">
          <span>Also part of Liger Group</span>
          <div>
            {/* Absolute URLs: a relative href here would stay on the
                current domain and render the other brand's pages under it
                (e.g. ligerlearn.org/force) instead of taking the visitor to
                that brand's own site. */}
            {siblingBrands.map((item) => (
              <a
                key={item.key}
                href={`${siteOrigins[item.key]}${item.path}`}
                aria-label={item.name}
                className="site-footer__sibling"
              >
                <BrandMark brand={item.key} static />
              </a>
            ))}
          </div>
        </div>
      ) : null}
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} {copyrightEntity}</span>
        <div>
          {extraLinks?.map((item) =>
            item.href.startsWith("http") ? (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
          <Link href={resolvedPrivacyHref}>Privacy</Link>
          <Link href={resolvedTermsHref}>Terms</Link>
          {/* Absolute URL: on branded domains (e.g. ligerlearn.org) the proxy
              rewrites "/" to that brand's own home, not the group site. */}
          <a href="https://theliger.group">Liger Group</a>
        </div>
      </div>
    </footer>
  );
}
