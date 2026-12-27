import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RemoteApplyForm } from "@/components/remote-apply-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HashNav } from "@/components/hash-nav";
import { LinkedinIcon } from "@/components/social-icons";
import { VideoTestimonial } from "@/components/video-testimonial";
import { pageMetadata } from "@/lib/seo";
import { siteOrigins, GROUP_PHONE } from "@/lib/brands";

export const metadata: Metadata = pageMetadata({
  brand: "remote",
  path: "/",
  title: "LigerRemote | Build a career the world can hire",
  description:
    "Practical remote-work training, supervised experience, and a credible pathway into global opportunities for African professionals.",
});

export const APPLY_CTA = "Apply for the next cohort, starting 18 January 2027";

const WHATSAPP_URL =
  "https://wa.me/2349073892803?text=Hello%20LigerRemote%2C%20I%20have%20a%20question%20about%20the%20next%20cohort.";

const programme = [
  {
    number: "01",
    title: "Train",
    detail:
      "Build the communication, digital workflow, and client-readiness skills global teams expect.",
    meta: "4-week accelerator",
  },
  {
    number: "02",
    title: "Test",
    detail:
      "Deliver real tasks in a supervised business environment—not classroom simulations.",
    meta: "4-week internship",
  },
  {
    number: "03",
    title: "Connect",
    detail:
      "Graduate with evidence of how you work. Vetted graduates get access to employer opportunities, including managed international placement through LigerForce.",
    meta: "Talent network",
  },
];

const mentorship = [
  {
    icon: ClipboardCheck,
    text: "Reviews your mock client work before it's “real”",
  },
  {
    icon: MessageCircle,
    text: "One-on-one check-ins during the programme",
  },
  {
    icon: Award,
    text: "Portfolio and LinkedIn feedback from someone who's hired for this role before",
  },
];

const mentors = [
  {
    name: "Modupe Marc-Dawodu",
    role: "Managing Consultant · Marcforte Business Consulting",
    qualifier: "Expertise in HR consulting, talent management, and performance coaching",
    image: "/images/remote/modupe-marc-dawodu.jpeg",
    linkedin: "https://www.linkedin.com/in/modupe-marc-dawodu-csm-114b2312/",
  },
  {
    name: "Orimolade Oluwamuyemi",
    role: "Strategic Communications Lead · Tellit.NG",
    qualifier: "18+ years in strategic communications, including senior roles at Microsoft",
    image: "/images/remote/orimolade-oluwamuyemi.jpeg",
    linkedin: "https://www.linkedin.com/in/orimoladeoluwamuyemi/",
  },
  {
    name: "Toun-Tunde Anjous",
    role: "Founder & CEO · The People Practice",
    qualifier: "13+ years in HR transformation and recruitment across Sub-Saharan Africa",
    image: "/images/remote/toun-tunde-anjous.jpeg",
    linkedin: "https://www.linkedin.com/in/tountunde-anjous/",
  },
  {
    name: "Sharon Orisakwe",
    role: "CEO · Eagle Badger Data Analytics",
    qualifier: "Background in data systems, workflow tools, and product management",
    image: "/images/remote/sharon-orisakwe.jpeg",
    linkedin: "https://www.linkedin.com/in/sharon-orisakwe-41b602186/",
  },
];

export default function RemoteHomePage() {
  return (
    <div className="remote-page poster-page">
      <ScrollReveal />
      <HashNav />
      <SiteHeader
        brand="remote"
        nav={[
          { label: "The accelerator", href: "#programme" },
          { label: "Graduate stories", href: "#stories" },
          { label: "For sponsors", href: "/remote/sponsor" },
          { label: "FAQs", href: "#faqs" },
        ]}
        cta={{ label: "Apply now", href: "#apply" }}
        announcement={<span>Next cohort starts 18 January 2027 · Limited places</span>}
      />

      <main id="main-content">
        <section className="remote-hero poster-sheet" aria-label="LigerRemote">
          <div className="remote-hero__scene">
            <Image
              src="/images/remote/hero.jpg"
              alt="A LigerRemote professional working remotely from a laptop"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="remote-hero__copy reveal">
            <p className="hero-chip">Built for African professionals</p>
            <h1>
              <span className="remote-hero__phrase">Turn what you know into</span>
              <br />
              <span className="remote-hero__phrase remote-hero__phrase--accent">
                a career that travels.
              </span>
            </h1>
            <p className="remote-hero__intro">
              A practical accelerator, supervised work experience, and a
              credible route into global teams—built around how remote work
              actually happens.
            </p>
          </div>
        </section>

        <p className="remote-proof-strip">
          {[
            "Cohorts running since January 2025",
            "Participants from 10 African countries",
            "Graduates working with UK and US clients",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>

        <div className="caption-bar ink-field ink-field--1 remote-hero__caption">
          <p className="caption-bar__imperative">Go Remote. Go Beyond.</p>
          <Link href="#apply" className="poster-button poster-button--warm">
            {APPLY_CTA}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <section className="remote-facts" aria-label="Programme facts">
          <div>
            <span>
              <Clock3 size={14} aria-hidden="true" /> The training
            </span>
            <strong>4-week accelerator</strong>
          </div>
          <div>
            <span>
              <ShieldCheck size={14} aria-hidden="true" /> The proof
            </span>
            <strong>4-Week Internship</strong>
          </div>
          <div>
            <span>
              <Check size={14} aria-hidden="true" /> The investment
            </span>
            <strong>$60.00</strong>
            <div className="remote-facts__pay">
              <a
                href="https://flutterwave.com/pay/wjnl3tsyemcv"
                target="_blank"
                rel="noreferrer"
              >
                Pay · Flutterwave
              </a>
              <a
                href="https://paystack.shop/pay/Ligerremote"
                target="_blank"
                rel="noreferrer"
              >
                Pay · Paystack
              </a>
            </div>
            <p className="remote-facts__pay-note">
              $60, one-time, non-refundable. Covers the full 4-week
              accelerator. You&rsquo;ll receive a receipt by email.
            </p>
          </div>
        </section>

        <section className="remote-after-pay">
          <p className="series-label">What happens after you pay</p>
          <h2 className="poster-display">From payment to placement.</h2>
          <div className="remote-after-pay__list">
            {[
              "Application",
              "Accelerator",
              "Assessment",
              "Internship selection",
              "Talent network",
              "Placement opportunities",
            ].map((step, index) => (
              <div key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <p className="remote-after-pay__note">
            You&rsquo;ll get a confirmation email and onboarding details
            within 48 hours. Joining the talent network is not the same as
            securing a placement—a role is not guaranteed.
          </p>
        </section>

        <section className="remote-fit" id="fit">
          <div>
            <p className="series-label">Is this you</p>
            <h2 className="poster-display remote-fit__h2">
              You have ability. What you need is a credible bridge.
            </h2>
            <p className="remote-fit__lede">
              The accelerator is built for people who can already do the
              work—and need the proof, structure, and route to show it.
            </p>
          </div>
          <div className="remote-fit__list">
            {[
              "You are early in your career or ready to pivot into remote work.",
              "You can do the work, but struggle to prove it to global employers.",
              "You want structure, honest feedback, and real accountability.",
              "You are ready to practise in real working conditions—not just watch videos.",
            ].map((item) => (
              <div key={item}>
                <Check size={20} strokeWidth={2.4} aria-hidden="true" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="remote-programme ink-field ink-field--1" id="programme">
          <div className="remote-programme__intro">
            <div>
              <p className="series-label">How the pathway works</p>
              <h2 className="poster-display">From potential to proof.</h2>
            </div>
            <p>
              The programme is deliberately practical. Every stage gives you
              evidence that you can communicate, execute, and deliver inside a
              distributed team.
            </p>
          </div>
          <div className="remote-programme__steps">
            {programme.map((step) => (
              <article key={step.number}>
                <div className="remote-programme__number">{step.number}</div>
                <div>
                  <p className="remote-programme__meta">{step.meta}</p>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="remote-programme__mentors">
            <h3>Guided by people who’ve done the work</h3>
            <p>
              Every cohort is supported by mentors who’ve worked in the roles
              our participants are training for—not just instructors, but
              people who review your work, answer real questions, and stay in
              your corner past week four.
            </p>
            <div className="remote-programme__mentors-list">
              {mentorship.map((item) => (
                <div key={item.text}>
                  <item.icon size={18} aria-hidden="true" />
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <div className="remote-mentor-cards">
              {mentors.map((mentor) => (
                <a
                  className="remote-mentor-card"
                  href={mentor.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${mentor.name} on LinkedIn`}
                  key={mentor.name}
                >
                  <div className="remote-mentor-card__photo">
                    <Image
                      src={mentor.image}
                      alt={`${mentor.name}, LigerRemote mentor`}
                      width={200}
                      height={200}
                    />
                  </div>
                  <div className="remote-mentor-card__body">
                    <div className="remote-mentor-card__name-row">
                      <p className="remote-mentor-card__name">{mentor.name}</p>
                      <span className="remote-mentor-card__linkedin">
                        <LinkedinIcon size={14} aria-hidden />
                      </span>
                    </div>
                    <span className="remote-mentor-card__role">{mentor.role}</span>
                    <span className="remote-mentor-card__qualifier">
                      {mentor.qualifier}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div className="remote-programme__cta">
            <Link href="#apply" className="poster-button poster-button--warm">
              {APPLY_CTA}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="remote-stories" id="stories">
          <div className="remote-stories__heading">
            <div>
              <p className="series-label">Graduate stories</p>
              <h2 className="poster-display">
                Confidence, backed by capability.
              </h2>
            </div>
          </div>
          <div className="remote-stories__grid">
            <article className="remote-story">
              <div className="duotone">
                <Image
                  src="/images/remote/joy.jpeg"
                  alt="Joy Agbadu, LigerRemote graduate"
                  width={400}
                  height={400}
                />
              </div>
              <div>
                <blockquote>
                  “The programme pushed me outside my comfort zone and changed
                  how I position my experience.”
                </blockquote>
                <p>Joy Agbadu</p>
                <span>Project Manager · LigerRemote graduate from Nigeria</span>
              </div>
            </article>
            <article className="remote-story">
              <div className="duotone">
                <Image
                  src="/images/remote/barbara.jpg"
                  alt="Barbara Cynthia Amondi, LigerRemote graduate"
                  width={400}
                  height={400}
                />
              </div>
              <div>
                <blockquote>
                  “I learnt so much from the training. Tools like Clockify,
                  Slack, Calendly, etc. I learnt to pitch myself, improve my
                  resume, and cover letter style too. I also interned with an
                  AI Guru and gained so much from my work experience with
                  him.”
                </blockquote>
                <p>Barbara Cynthia Amondi</p>
                <span>Product Specialist · LigerRemote graduate from Kenya</span>
              </div>
            </article>
            <article className="remote-story">
              <VideoTestimonial
                src="/videos/remote/wonder-hagan-testimonial.mp4"
                poster="/images/remote/wonder-hagan-poster.jpg"
                ariaLabel="Wonder Hagan, LigerRemote graduate, video testimonial with captions"
                className="duotone remote-story__video"
              />
              <div>
                <p>Wonder Hagan</p>
                <span>Administration VA · LigerRemote graduate from Ghana, placed at a UK client</span>
              </div>
            </article>
            <article className="remote-story">
              <VideoTestimonial
                src="/videos/remote/ruth-adjetey-testimonial.mp4"
                poster="/images/remote/ruth-adjetey-poster.jpg"
                ariaLabel="Ruth Adjetey, LigerRemote graduate, video testimonial with captions"
                className="duotone remote-story__video"
              />
              <div>
                <p>Ruth Adjetey</p>
                <span>Customer Support VA · LigerRemote graduate from Ghana, placed at a US client</span>
              </div>
            </article>
          </div>
        </section>

        <section className="remote-apply" id="apply">
          <div className="remote-apply__intro">
            <p className="series-label">Start here</p>
            <h2 className="poster-display">Your next chapter could be remote.</h2>
            <p>
              Tell us a little about yourself. We will send the full application
              and next cohort details to your inbox.
            </p>
            <div className="remote-apply__meta">
              <span>Takes under 3 minutes</span>
              <span>Your answers stay private</span>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="poster-button poster-button--outline remote-apply__whatsapp"
            >
              Chat on WhatsApp
              <MessageCircle size={16} aria-hidden="true" />
            </a>
          </div>
          <Suspense fallback={null}>
            <RemoteApplyForm />
          </Suspense>
        </section>

        <section className="remote-faq" id="faqs">
          <div>
            <p className="series-label">Good questions</p>
            <h2 className="poster-display">Before you apply.</h2>
          </div>
          <div className="poster-faq">
            <details>
              <summary>
                Is there a cost to apply or join the accelerator?
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>
                Yes — a one-time $60 fee applies to join the accelerator, and
                it is non-refundable. There is no cost beyond this to
                complete the programme. You&rsquo;ll receive a receipt by
                email.
              </p>
              <div className="remote-faq__pay">
                <a
                  className="text-link"
                  href="https://flutterwave.com/pay/wjnl3tsyemcv"
                  target="_blank"
                  rel="noreferrer"
                >
                  Pay with Flutterwave
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <a
                  className="text-link"
                  href="https://paystack.shop/pay/Ligerremote"
                  target="_blank"
                  rel="noreferrer"
                >
                  Pay with Paystack
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </details>
            {[
              {
                q: "What's the weekly time commitment?",
                a: "24 hours in total: three 2-hour sessions a week for 4 weeks (about 6 hours a week). Sessions are designed to fit around a full-time job or studies.",
              },
              {
                q: "Do I need previous remote-work experience?",
                a: "No. The accelerator is designed to turn your existing professional ability into remote-ready proof.",
              },
              {
                q: "Is this only for virtual assistants?",
                a: "The foundation is remote work readiness. Available pathways and role specialisms vary by cohort.",
              },
              {
                q: "Is the internship paid?",
                a: "No. The internship is unpaid, supervised practical experience on real tasks. It is a learning placement, not employment, and it lets you show the competence employers look for.",
              },
              {
                q: "What if I'm not selected for the internship?",
                a: "You stay in our talent pool. You can take up further development opportunities with us and apply for roles in the pool that match your skills as they become available.",
              },
              {
                q: "Does completing the programme guarantee a role?",
                a: "No honest programme can guarantee employment. We prepare, test, and introduce proven talent to relevant opportunities.",
              },
            ].map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="poster-button poster-button--outline remote-faq__whatsapp"
          >
            Chat on WhatsApp
            <MessageCircle size={16} aria-hidden="true" />
          </a>
        </section>
      </main>

      <SiteFooter
        brand="remote"
        statement="The talent was always here. We built the pathway."
        email="support@ligerremote.com"
        phone={GROUP_PHONE}
        termsHref="/remote/terms"
        privacyHref="/remote/privacy"
        legalLine="LigerRemote Limited, RC 8936489."
        copyrightEntity="LigerRemote Limited"
        extraLinks={[
          { label: "Sponsor a cohort", href: "/remote/sponsor" },
          { label: "Hiring? Visit LigerForce", href: siteOrigins.force },
        ]}
      />
    </div>
  );
}
