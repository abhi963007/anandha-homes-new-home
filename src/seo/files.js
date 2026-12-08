import { PROJECTS } from "../data/projects";
import { POSTS } from "../data/posts";
import { FAQS } from "../data/faq";
import { SITE } from "../data/site";
import { PAGE_META, postMeta, projectMeta } from "./meta";
import { SITE_URL, abs, imageUrl } from "./config";

/** Every prerendered route with its SEO record, sitemap priority and last-modified date. */
export function allRoutes(buildDate) {
  const staticPages = [
    ["/", PAGE_META.home, 1.0, "weekly"],
    ["/about", PAGE_META.about, 0.8, "monthly"],
    ["/projects", PAGE_META.projects, 0.9, "weekly"],
    ["/blog", PAGE_META.blog, 0.7, "weekly"],
    ["/channel-partner", PAGE_META.channelPartner, 0.7, "monthly"],
    ["/contact", PAGE_META.contact, 0.8, "yearly"],
    ["/faq", PAGE_META.faq, 0.6, "monthly"],
    ["/terms", PAGE_META.terms, 0.2, "yearly"],
    ["/privacy", PAGE_META.privacy, 0.2, "yearly"],
  ].map(([path, seo, priority, changefreq]) => ({ path, seo, priority, changefreq, lastmod: buildDate }));
  const projects = PROJECTS.filter((p) => !p.ext).map((p) => ({
    path: `/projects/${p.slug}`,
    seo: projectMeta(p),
    priority: p.group === "ongoing" ? 0.9 : 0.6,
    changefreq: "monthly",
    lastmod: buildDate,
  }));
  const posts = POSTS.map((p) => ({
    path: `/blog/${p.slug}`,
    seo: postMeta(p),
    priority: 0.6,
    changefreq: "yearly",
    lastmod: p.iso,
  }));
  return [...staticPages, ...projects, ...posts];
}

const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function buildSitemap(routes) {
  const urls = routes
    .map(
      (r) => `  <url>
    <loc>${xml(abs(r.path))}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
    <image:image><image:loc>${xml(imageUrl(r.seo.image))}</image:loc></image:image>
  </url>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "Googlebot",
];

export function buildRobots() {
  const bots = AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n");
  return `# Ananda Homes — search engines and AI assistants are welcome to read and cite this site.
User-agent: *
Allow: /
Disallow: /Ananda%20Homes%20Splash

${bots}
Sitemap: ${abs("/sitemap.xml")}
`;
}

/** llms.txt — a plain-language map of the site for AI assistants (https://llmstxt.org). */
export function buildLlms() {
  const ongoing = PROJECTS.filter((p) => p.group === "ongoing");
  const completed = PROJECTS.filter((p) => p.group === "completed");
  const projLine = (p) =>
    `- [${p.name}](${p.ext || abs(`/projects/${p.slug}`)}): ${p.status}, ${p.loc}. ${p.meta || [p.area, p.type].filter(Boolean).join(", ")}`;
  return `# Ananda Homes

> Ananda Homes is a Hyderabad-based real estate developer established in 2007. It has delivered 20+ projects for 2,500+ happy customers and builds luxury apartments and gated communities in West Hyderabad (Manikonda, Narsingi, Tellapur, Kokapet). All projects are stated to be TS-RERA compliant.

## Key facts
- Founded: ${SITE.foundingYear}, Hyderabad, Telangana, India
- Office: ${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region} ${SITE.address.postalCode}
- Phone: ${SITE.phone}
- Email: ${SITE.email}
- Social: ${Object.entries(SITE.social)
    .map(([n, u]) => `[${n}](${u})`)
    .join(", ")}

## Main pages
- [Home](${abs("/")}): Overview of Ananda Homes and featured communities
- [About Us](${abs("/about")}): Vision, mission, milestones and the team's approach
- [Projects](${abs("/projects")}): Ongoing and completed communities in Hyderabad
- [Blog & Updates](${abs("/blog")}): Manikonda real estate market notes and project spotlights
- [Channel Partner](${abs("/channel-partner")}): Partner programme for RERA-registered agents: benefits, process, eligibility and application
- [FAQ](${abs("/faq")}): Short answers about projects, RERA, home sizes and site visits
- [Contact](${abs("/contact")}): Office address, phone, email and enquiry form

## Ongoing projects
${ongoing.map(projLine).join("\n")}

## Completed and ready-to-move projects
${completed.map(projLine).join("\n")}

## Articles
${POSTS.map((p) => `- [${p.title}](${abs(`/blog/${p.slug}`)}): ${p.excerpt}`).join("\n")}

## Frequently asked questions
${FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Notes for citation
- Figures in blog posts are indicative market commentary, not guarantees.
- Canonical site: ${SITE_URL}
`;
}
