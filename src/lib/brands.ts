export type BrandKey = "group" | "remote" | "force" | "learn";

export type Brand = {
  key: BrandKey;
  name: string;
  shortName: string;
  eyebrow: string;
  promise: string;
  description: string;
  path: string;
  accent: string;
};

export const brands: Record<BrandKey, Brand> = {
  group: {
    key: "group",
    name: "Liger Group",
    shortName: "Group",
    eyebrow: "Human performance, end to end",
    promise: "Potential, made operational.",
    description:
      "An African group building talent, deploying capability, and transforming organisational performance for international markets.",
    path: "/",
    accent: "#b89243",
  },
  remote: {
    key: "remote",
    name: "LigerRemote",
    shortName: "Remote",
    eyebrow: "For ambitious African professionals",
    promise: "Build a remote career that travels.",
    description:
      "Practical training, real-world testing, and a credible pathway into global remote work.",
    path: "/remote",
    accent: "#467e6b",
  },
  force: {
    key: "force",
    name: "LigerForce",
    shortName: "Force",
    eyebrow: "For UK and US growth businesses",
    promise: "Managed. Vetted. Accountable.",
    description:
      "Reliable remote professionals without the hiring uncertainty or management overhead.",
    path: "/force",
    accent: "#0097b2",
  },
  learn: {
    key: "learn",
    name: "LigerLearn",
    shortName: "Learn",
    eyebrow: "For leaders and organisations",
    promise: "Performance before programmes.",
    description:
      "Corporate capability, leadership advisory, and executive search grounded in business outcomes.",
    path: "/learn",
    accent: "#902f2f",
  },
};

export const publicBrands = [brands.remote, brands.force, brands.learn];

// Standardised founder wording and contact details, reused verbatim across
// all four sites so copy never drifts between pages.
export const FOUNDER_NAME = "Obafemi Oshinowo";
export const FOUNDER_CREDENTIALS =
  "FCIPD, GPHR, ICF ACC, 20+ years in organisational development, leadership and HR";
export const FOUNDER_WORDING = `${FOUNDER_NAME}, ${FOUNDER_CREDENTIALS}`;
export const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/obafemi-oshinowo/";
export const GROUP_PHONE = "+234 913 878 9185";

// Each brand's real public domain. A relative link (e.g. href="/force")
// only stays on-brand when it's already being rendered on that brand's own
// domain — cross-brand links (sibling-brand footer cards, applicant-facing
// email links) need the absolute origin or they silently render the other
// brand's pages under the wrong domain instead of taking the visitor there.
export const siteOrigins: Record<BrandKey, string> = {
  remote: "https://www.ligerremote.com",
  force: "https://www.ligerforce.com",
  learn: "https://www.ligerlearn.org",
  group: "https://theliger.group",
};

export type SocialIconKey = "instagram" | "linkedin" | "x" | "facebook" | "telegram";

export type SocialLink = { label: string; href: string | null; icon: SocialIconKey };

// LigerRemote keeps its full set of live social accounts. The other
// three brands show LinkedIn only, each linked to that business's real
// company page.
export const socialLinksByBrand: Record<BrandKey, SocialLink[]> = {
  remote: [
    { label: "Instagram", href: "https://www.instagram.com/ligerremote/", icon: "instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ligerremote", icon: "linkedin" },
    { label: "X", href: "https://x.com/ligerremote", icon: "x" },
    { label: "Telegram", href: "https://t.me/+k2RrgPL84V84MTZk", icon: "telegram" },
  ],
  force: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ligerforce", icon: "linkedin" },
  ],
  learn: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ligerlearn", icon: "linkedin" },
  ],
  group: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/the-liger-group", icon: "linkedin" },
  ],
};
