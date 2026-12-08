import { BRAND, DEFAULT_IMAGE } from "./config";
import { FAQS } from "../data/faq";
import { CP_FAQS } from "../data/channelPartner";
import {
  aboutSchemas,
  blogSchemas,
  breadcrumbs,
  channelPartnerSchemas,
  contactSchemas,
  faqSchemas,
  homeSchemas,
  legalSchemas,
  postSchemas,
  projectSchemas,
  projectsSchemas,
} from "./schema";

/*
 * One SEO record per page: title (<= ~60 chars), description (<= ~155 chars), keywords, canonical path,
 * share image, breadcrumb trail and JSON-LD. The same records drive the prerendered <head>, client-side
 * route changes, the sitemap and llms.txt.
 */
const HOME = { name: "Home", path: "/" };

const finish = (seo, crumbs, schemas) => {
  const trail = crumbs ? [HOME, ...crumbs] : [HOME];
  return {
    type: "website",
    ...seo,
    breadcrumbs: crumbs ? trail : null,
    jsonLd: [...(schemas || []), ...(crumbs ? [breadcrumbs(trail)] : [])],
  };
};

const BASE_KEYWORDS = ["Ananda Homes", "Ananda Homes Hyderabad", "real estate developer Hyderabad", "gated community Hyderabad"];

const raw = {
  home: {
    title: `${BRAND} | Luxury Gated Communities in Hyderabad`,
    description:
      "Ananda Homes, established in 2007, builds luxury apartments in Manikonda, Tellapur and Narsingi. 20+ completed projects, 2,500+ happy families. Book a site visit.",
    keywords: [...BASE_KEYWORDS, "luxury apartments in Hyderabad", "flats in Manikonda", "3 BHK apartments Hyderabad", "high-rise apartments Hyderabad", "The Legacey Manikonda", "The Sky 49 Tellapur", "The Drizzle Alkapoor"],
    path: "/",
    image: DEFAULT_IMAGE,
    preloadImage: "ananda-hero-legacey-v2-poster.webp",
  },
  about: {
    title: `About ${BRAND} | Hyderabad Developer Since 2007`,
    description:
      "Ananda Homes is a Hyderabad developer with 17+ years of experience, 20+ completed projects and 2,500+ happy families. Read our vision, mission and commitment.",
    keywords: [...BASE_KEYWORDS, "about Ananda Homes", "Hyderabad builders since 2007", "TS-RERA compliant builder", "residential developer Hyderabad"],
    path: "/about",
    image: "ananda-legacey-hd-skyline.webp",
  },
  projects: {
    title: `${BRAND} Projects | Ongoing & Ready-to-Move in Hyderabad`,
    description:
      "Explore Ananda Homes communities in Hyderabad: ongoing The Legacey, The Drizzle and The Sky 49, plus completed and ready-to-move gated communities and villas.",
    keywords: [...BASE_KEYWORDS, "new projects in Hyderabad", "ongoing projects Hyderabad", "ready to move apartments Hyderabad", "apartments in Manikonda", "apartments in Tellapur", "Narsingi gated community"],
    path: "/projects",
    image: "ananda-drizzle-lake-dusk.webp",
  },
  blog: {
    title: `Hyderabad Real Estate Blog & Updates | ${BRAND}`,
    description:
      "Manikonda real estate trends, investment outlooks and project spotlights from Ananda Homes, Hyderabad. Read the latest market notes from our team.",
    keywords: [...BASE_KEYWORDS, "Manikonda real estate", "Manikonda property trends", "invest in Manikonda", "Hyderabad property market", "real estate blog Hyderabad"],
    path: "/blog",
    image: "ananda-legacey-hd-evening.webp",
  },
  contact: {
    title: `Contact ${BRAND} | Kokapet, Hyderabad - Book a Site Visit`,
    description:
      "Visit or call Ananda Homes: Dev n Dev Layout, Plot 17 & 18, Kokapet, Hyderabad 500075. +91-7679777888, info@anandahomes.co.in. Book a site visit today.",
    keywords: [...BASE_KEYWORDS, "contact Ananda Homes", "book site visit Hyderabad", "Ananda Homes Kokapet office", "Ananda Homes phone number"],
    path: "/contact",
    image: "ananda-legacey-hd-gate.webp",
  },
  channelPartner: {
    title: `Channel Partner Programme | ${BRAND}, Hyderabad`,
    description:
      "Become an Ananda Homes channel partner: RERA-compliant gated communities in Manikonda, Narsingi and Tellapur, clear lead rules and written brokerage terms.",
    keywords: [...BASE_KEYWORDS, "channel partner Hyderabad", "real estate channel partner program", "Ananda Homes channel partner", "become a real estate channel partner", "builder channel partner Hyderabad", "RERA agent Hyderabad"],
    path: "/channel-partner",
    image: "ananda-drizzle-lake-dusk.webp",
  },
  faq: {
    title: `FAQs | Buying a Home with ${BRAND}, Hyderabad`,
    description:
      "Answers to common questions about Ananda Homes: projects, RERA compliance, home sizes, office address and how to book a site visit in Hyderabad.",
    keywords: [...BASE_KEYWORDS, "Ananda Homes FAQ", "is Ananda Homes RERA registered", "Ananda Homes ongoing projects", "how to book a site visit"],
    path: "/faq",
    image: DEFAULT_IMAGE,
  },
  terms: {
    title: `Terms & Conditions | ${BRAND}`,
    description: "The terms that apply when you use the Ananda Homes website: eligibility, property information, intellectual property and governing law.",
    keywords: ["Ananda Homes terms and conditions"],
    path: "/terms",
    image: "ananda-legacey-hd-skyline.webp",
  },
  privacy: {
    title: `Privacy Policy | ${BRAND}`,
    description: "How Ananda Homes collects, uses and protects your personal information, cookies and your rights over your data.",
    keywords: ["Ananda Homes privacy policy"],
    path: "/privacy",
    image: "ananda-legacey-hd-skyline.webp",
  },
};

export const PAGE_META = {
  home: finish(raw.home, null, homeSchemas()),
  about: finish(raw.about, [{ name: "About Us", path: "/about" }], aboutSchemas(raw.about)),
  projects: finish(raw.projects, [{ name: "Projects", path: "/projects" }], projectsSchemas(raw.projects)),
  blog: finish(raw.blog, [{ name: "Blog", path: "/blog" }], blogSchemas(raw.blog)),
  contact: finish(raw.contact, [{ name: "Contact Us", path: "/contact" }], contactSchemas(raw.contact)),
  channelPartner: finish(raw.channelPartner, [{ name: "Channel Partner", path: "/channel-partner" }], channelPartnerSchemas(raw.channelPartner, CP_FAQS)),
  faq: finish(raw.faq, [{ name: "FAQ", path: "/faq" }], faqSchemas(raw.faq, FAQS)),
  terms: finish(raw.terms, [{ name: "Terms & Conditions", path: "/terms" }], legalSchemas("/terms", raw.terms)),
  privacy: finish(raw.privacy, [{ name: "Privacy Policy", path: "/privacy" }], legalSchemas("/privacy", raw.privacy)),
  notFound: {
    type: "website",
    title: `Page not found | ${BRAND}`,
    description: "The page you are looking for has moved or does not exist.",
    keywords: [],
    path: "/404",
    image: DEFAULT_IMAGE,
    noindex: true,
    breadcrumbs: null,
    jsonLd: [],
  },
};

/* Keeps descriptions within the ~160 character search snippet, cutting on a word boundary. */
const fit = (s, max = 158) => (s.length <= max ? s : s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…");

const clean = (s) => s.replace(/\s*·\s*/g, ", ");

export const projectMeta = (p) => {
  const loc = clean(p.loc);
  const raw = {
    title: `${p.name} - ${loc} | ${BRAND}`,
    description: fit(`${p.name} by Ananda Homes: ${p.status.toLowerCase()} ${p.type.toLowerCase()} on ${p.area} in ${loc}, Hyderabad. Enquire for a site visit.`),
    keywords: [
      ...BASE_KEYWORDS,
      p.name,
      `${p.name} ${p.loc.split(/[·,–-]/)[0].trim()}`,
      `apartments in ${p.loc.split(/[·,–-]/)[0].trim()}`,
      `${p.status.toLowerCase()} projects Hyderabad`,
    ],
    path: `/projects/${p.slug}`,
    image: p.img,
  };
  return finish(raw, [{ name: "Projects", path: "/projects" }, { name: p.name, path: raw.path }], projectSchemas(p, raw));
};

export const postMeta = (p) => {
  const raw = {
    type: "article",
    title: `${p.title} | ${BRAND}`.length <= 64 ? `${p.title} | ${BRAND}` : p.title,
    description: fit(p.excerpt.length < 120 ? `${p.excerpt} Market notes from Ananda Homes, Hyderabad.` : p.excerpt),
    keywords: [...BASE_KEYWORDS, "Manikonda real estate", "Hyderabad property", p.title],
    path: `/blog/${p.slug}`,
    image: p.img,
    published: p.iso,
  };
  return finish(raw, [{ name: "Blog", path: "/blog" }, { name: p.title, path: raw.path }], postSchemas(p, raw));
};
