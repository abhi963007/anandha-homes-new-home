import { SITE } from "../data/site";
import { PROJECTS } from "../data/projects";
import { POSTS } from "../data/posts";
import { BRAND, LOGO, abs, imageUrl } from "./config";

/* ---- reusable entities ------------------------------------------------------------------------ */
const ORG_ID = abs("/#organization");
const SITE_ID = abs("/#website");

export const organization = () => ({
  "@context": "https://schema.org",
  "@type": ["RealEstateAgent", "Organization"],
  "@id": ORG_ID,
  name: BRAND,
  legalName: SITE.legalName,
  url: abs("/"),
  logo: { "@type": "ImageObject", url: imageUrl(LOGO), width: 176, height: 144 },
  image: imageUrl("ananda-legacey-hd-skyline.webp"),
  description:
    "Ananda Homes is a Hyderabad-based real estate developer established in 2007, with 20+ completed projects and 2,500+ happy customers, building luxury apartments and gated communities in Manikonda, Narsingi, Tellapur and Kokapet.",
  foundingDate: String(SITE.foundingYear),
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  areaServed: [
    { "@type": "City", name: "Hyderabad" },
    { "@type": "Place", name: "Manikonda" },
    { "@type": "Place", name: "Narsingi" },
    { "@type": "Place", name: "Tellapur" },
    { "@type": "Place", name: "Kokapet" },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: SITE.phone,
      email: SITE.email,
      areaServed: "IN",
      availableLanguage: ["English", "Telugu", "Hindi"],
    },
  ],
  sameAs: Object.values(SITE.social),
});

export const website = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  url: abs("/"),
  name: BRAND,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
});

export const breadcrumbs = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

const webPage = (type, { path, name, description, image, extra = {} }) => ({
  "@context": "https://schema.org",
  "@type": type,
  "@id": abs(path) + "#webpage",
  url: abs(path),
  name,
  description,
  inLanguage: "en-IN",
  isPartOf: { "@id": SITE_ID },
  about: { "@id": ORG_ID },
  ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: imageUrl(image) } } : {}),
  ...extra,
});

/* ---- project / place entities ------------------------------------------------------------------ */
const localityOf = (p) => p.loc.split(/[·,–-]/)[0].trim();

export const projectEntity = (p) => ({
  "@type": "ApartmentComplex",
  name: p.name,
  url: p.ext || abs(`/projects/${p.slug}`),
  image: imageUrl(p.img),
  description: p.desc ? p.desc[0] : `${p.name} by Ananda Homes — ${p.meta}.`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
    ...(p.where ? { streetAddress: p.where } : { streetAddress: p.loc }),
  },
  containedInPlace: { "@type": "Place", name: localityOf(p) },
  brand: { "@id": ORG_ID },
  builder: { "@id": ORG_ID },
});

export const homeSchemas = () => [
  organization(),
  website(),
  webPage("WebPage", {
    path: "/",
    name: "Ananda Homes — Luxury Gated Communities in Hyderabad",
    description:
      "Ananda Homes, established in 2007, is a Hyderabad-based real estate developer with 20+ completed projects and 2,500+ happy customers.",
    image: "6b034e661704d64c42206e64_concrete-canopy-at-dusk.webp",
  }),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Ananda Homes ongoing projects",
    itemListElement: PROJECTS.filter((p) => p.group === "ongoing").map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: projectEntity(p),
    })),
  },
];

export const aboutSchemas = (meta) => [
  organization(),
  webPage("AboutPage", { path: "/about", name: meta.title, description: meta.description, image: meta.image }),
];

export const projectsSchemas = (meta) => [
  webPage("CollectionPage", { path: "/projects", name: meta.title, description: meta.description, image: meta.image }),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Ananda Homes projects in Hyderabad",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: p.ext || abs(`/projects/${p.slug}`),
      name: p.name,
    })),
  },
];

export const projectSchemas = (p, meta) => [
  { "@context": "https://schema.org", ...projectEntity(p), "@id": abs(`/projects/${p.slug}`) + "#project" },
  webPage("WebPage", {
    path: `/projects/${p.slug}`,
    name: meta.title,
    description: meta.description,
    image: p.img,
    extra: { mainEntity: { "@id": abs(`/projects/${p.slug}`) + "#project" } },
  }),
];

export const blogSchemas = (meta) => [
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": abs("/blog") + "#blog",
    url: abs("/blog"),
    name: "Ananda Homes — Blog & Updates",
    description: meta.description,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
    blogPost: POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: abs(`/blog/${p.slug}`),
      datePublished: p.iso,
      image: imageUrl(p.img),
    })),
  },
];

export const postSchemas = (p, meta) => [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": abs(`/blog/${p.slug}`) + "#article",
    mainEntityOfPage: abs(`/blog/${p.slug}`),
    headline: p.title,
    description: meta.description,
    image: [imageUrl(p.img)],
    datePublished: p.iso,
    dateModified: p.iso,
    inLanguage: "en-IN",
    author: p.author ? { "@type": "Person", name: p.author } : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: { "@type": "Place", name: "Manikonda, Hyderabad" },
  },
];

export const contactSchemas = (meta) => [
  organization(),
  webPage("ContactPage", { path: "/contact", name: meta.title, description: meta.description, image: meta.image }),
];

export const channelPartnerSchemas = (meta, faqs) => [
  organization(),
  webPage("WebPage", {
    path: "/channel-partner",
    name: meta.title,
    description: meta.description,
    image: meta.image,
    extra: {
      mainEntity: {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    },
  }),
];

export const legalSchemas = (path, meta) => [
  webPage("WebPage", { path, name: meta.title, description: meta.description, image: meta.image }),
];

export const faqSchemas = (meta, faqs) => [
  webPage("FAQPage", {
    path: "/faq",
    name: meta.title,
    description: meta.description,
    image: meta.image,
    extra: {
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  }),
];
