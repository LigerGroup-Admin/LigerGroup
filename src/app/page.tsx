import type { Metadata } from "next";
import { ArrowRight, GraduationCap, Rocket, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HashNav } from "@/components/hash-nav";
import { ClientTrust } from "@/components/client-trust";
import { socialLinksByBrand, FOUNDER_WORDING, FOUNDER_LINKEDIN, GROUP_PHONE } from "@/lib/brands";
import { pageMetadata } from "@/lib/seo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TelegramIcon,
  XIcon,
} from "@/components/social-icons";

export const metadata: Metadata = pageMetadata({
  brand: "group",
  path: "/",
  title: "Liger Group | Talent, capability and performance",
  description:
    "Liger Group builds organisational capability, develops global talent, and deploys that talent to deliver business performance for international clients.",
});

const socialIcons = {
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  facebook: FacebookIcon,
  telegram: TelegramIcon,
};

const workflow = [
  {
    key: "learn",
    icon: GraduationCap,
    name: "LigerLearn",
    accent: "#902f2f",
    body: "Builds organisational and leadership capability.",
  },
  {
    key: "remote",
    icon: Users,
    name: "LigerRemote",
    accent: "#467e6b",
    body: "Develops talent and readiness.",
  },
  {
    key: "force",
    icon: Rocket,
    name: "LigerForce",
    accent: "#0097b2",
    body: "Deploys and manages that talent for international clients.",
  },
] as const;

const series = [
  {
    key: "remote",
    name: "LigerRemote",
    path: "/remote",
    series: "For African professionals",
    description:
      "Practical training, supervised experience, and a credible pathway into global remote work.",
    imperative: "Go remote",
    heroImage: "/images/remote/hero.jpg",
    heroAlt: "A LigerRemote professional working remotely from a laptop",
    vars: {
      "--poster-ink": "#122840",
      "--poster-accent": "#e39b2d",
      "--poster-accent-deep": "#467e6b",
    },
  },
  {
    key: "force",
    name: "LigerForce",
    path: "/force",
    series: "For UK & US growth businesses",
    description: "Managed remote professionals and AI-SDR for UK & US businesses.",
    imperative: "Add capacity",
    heroImage: "/images/force/hero.jpg",
    heroAlt: "Two business leaders shaking hands over a deal",
    vars: {
      "--poster-ink": "#1f2b26",
      "--poster-accent": "#b5482f",
      "--poster-accent-deep": "#0097b2",
    },
  },
  {
    key: "learn",
    name: "LigerLearn",
    path: "/learn",
    series: "For leaders & organisations",
    description: "Leadership & capability programmes and executive search.",
    imperative: "Raise the standard",
    heroImage: "/images/learn/boardroom.jpg",
    heroAlt: "A leadership team celebrating a win together",
    vars: {
      "--poster-ink": "#2a1730",
      "--poster-accent": "#b98a3c",
      "--poster-accent-deep": "#902f2f",
    },
  },
] as const;

export default function GroupHomePage() {
  return (
    <main id="main-content" className="group-page poster-page">
      <ScrollReveal />
      <HashNav />
      <section className="group-hero poster-sheet ink-field ink-field--1">
        <nav className="group-nav" aria-label="Liger Group navigation">
          <BrandMark brand="group" framed />
          <div className="group-nav__meta">
            <span>Africa · Global</span>
          </div>
        </nav>
        <div className="group-hero__copy reveal">
          <p className="hero-chip">Liger Group</p>
          <h1>
            Human potential,
            <br />
            put to work.
          </h1>
          <p className="group-hero__intro">
            Building organisational capability. Developing global talent.
            Delivering business performance.
          </p>
        </div>
        <div className="group-hero__badge" aria-hidden="true">
          <Image
            src="/images/group/liger-group-badge-circle.png"
            alt=""
            width={600}
            height={600}
            priority
          />
        </div>
      </section>

      <div className="caption-bar ink-field ink-field--2 group-caption">
        <a href="#businesses" className="caption-bar__imperative group-caption__link">
          Three businesses, one group
        </a>
      </div>

      <section
        id="businesses"
        className="group-series"
        aria-label="Liger Group businesses"
      >
        {series.map((poster, index) => (
            <a
              key={poster.key}
              href={poster.path}
              aria-label={poster.name}
              className={`group-poster reveal reveal--${index + 1}`}
              style={poster.vars as React.CSSProperties}
            >
              <div className="group-poster__scene">
                <Image
                  src={poster.heroImage}
                  alt={poster.heroAlt}
                  fill
                  sizes="(min-width: 900px) 33vw, 100vw"
                />
              </div>
              <div className="group-poster__body">
                <span className="group-poster__series">{poster.series}</span>
                <BrandMark brand={poster.key} static />
                <p>{poster.description}</p>
                <span className="group-poster__imperative">
                  {poster.imperative}
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
      </section>

      <section className="group-together ink-field ink-field--2" aria-label="How our businesses work together">
        <p className="series-label">How our businesses work together</p>
        <div className="group-together__flow">
          {workflow.flatMap((step, index) => {
            const card = (
              <div
                key={step.key}
                className="group-together__card"
                style={{ "--card-accent": step.accent } as React.CSSProperties}
              >
                <span className="group-together__icon">
                  <step.icon size={34} aria-hidden="true" />
                </span>
                <h3>{step.name}</h3>
                <p>{step.body}</p>
              </div>
            );
            if (index === workflow.length - 1) return [card];
            return [
              card,
              <ArrowRight
                key={`${step.key}-arrow`}
                className="group-together__arrow"
                size={36}
                aria-hidden="true"
              />,
            ];
          })}
        </div>
      </section>

      <ClientTrust
        label="Our leadership's experience includes"
        className="group-trust"
      />

      <p className="group-founder">
        Founded by {FOUNDER_WORDING}.{" "}
        <a href={FOUNDER_LINKEDIN} target="_blank" rel="noreferrer">
          Connect on LinkedIn
        </a>
      </p>

      <footer className="group-bottom">
        <span>Liger Group · One system, three distinct businesses</span>
        <span>Talent · Deployment · Capability</span>
        <span>{GROUP_PHONE}</span>
        <div className="group-bottom__social">
          {socialLinksByBrand.group.map((item) => {
            const Icon = socialIcons[item.icon];
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
              >
                <Icon size={16} />
              </a>
            ) : (
              <span key={item.label} aria-label={`${item.label} — coming soon`}>
                <Icon size={16} />
              </span>
            );
          })}
        </div>
        <div className="group-bottom__links">
          <a href="mailto:hello@theliger.group">hello@theliger.group</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/privacy#terms">Terms</Link>
          <Link href="/admin" className="group-bottom__admin" aria-label="Admin sign-in">
            <Image
              src="/images/group/liger-group-badge-circle.png"
              alt=""
              width={14}
              height={14}
              aria-hidden="true"
            />
          </Link>
        </div>
      </footer>
    </main>
  );
}
