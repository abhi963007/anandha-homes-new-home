import { useEffect } from "react";
import { BRAND, LOCALE, SITE_URL, abs, imageUrl } from "./config";

/** Describes every <head> tag one page needs, as plain data (rendered to a string on the server, to DOM on the client). */
export function headTags(seo) {
  const url = abs(seo.path === "/" ? "/" : seo.path);
  const image = imageUrl(seo.image);
  const robots = seo.noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const tags = [
    { tag: "meta", attrs: { name: "description", content: seo.description } },
    seo.keywords && seo.keywords.length ? { tag: "meta", attrs: { name: "keywords", content: seo.keywords.join(", ") } } : null,
    { tag: "meta", attrs: { name: "robots", content: robots } },
    { tag: "meta", attrs: { name: "author", content: BRAND } },
    { tag: "meta", attrs: { name: "theme-color", content: "#0e0d0b" } },
    seo.noindex ? null : { tag: "link", attrs: { rel: "canonical", href: url } },
    seo.noindex ? null : { tag: "link", attrs: { rel: "alternate", hreflang: "en-IN", href: url } },
    seo.noindex ? null : { tag: "link", attrs: { rel: "alternate", hreflang: "x-default", href: url } },
    { tag: "meta", attrs: { property: "og:type", content: seo.type || "website" } },
    { tag: "meta", attrs: { property: "og:site_name", content: BRAND } },
    { tag: "meta", attrs: { property: "og:locale", content: LOCALE } },
    { tag: "meta", attrs: { property: "og:title", content: seo.title } },
    { tag: "meta", attrs: { property: "og:description", content: seo.description } },
    { tag: "meta", attrs: { property: "og:url", content: url } },
    { tag: "meta", attrs: { property: "og:image", content: image } },
    { tag: "meta", attrs: { property: "og:image:alt", content: seo.title } },
    seo.published ? { tag: "meta", attrs: { property: "article:published_time", content: seo.published } } : null,
    { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
    { tag: "meta", attrs: { name: "twitter:title", content: seo.title } },
    { tag: "meta", attrs: { name: "twitter:description", content: seo.description } },
    { tag: "meta", attrs: { name: "twitter:image", content: image } },
    seo.preloadImage
      ? { tag: "link", attrs: { rel: "preload", as: "image", href: "/images/" + seo.preloadImage, fetchpriority: "high" } }
      : null,
    seo.jsonLd && seo.jsonLd.length
      ? { tag: "script", attrs: { type: "application/ld+json" }, text: JSON.stringify(seo.jsonLd.length === 1 ? seo.jsonLd[0] : seo.jsonLd) }
      : null,
  ];
  return tags.filter(Boolean);
}

const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const escText = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Server side: the string injected into <head> of the prerendered page. */
export function headToString(seo) {
  const attrs = (a) => Object.entries(a).map(([k, v]) => ` ${k}="${escAttr(v)}"`).join("");
  const parts = [`<title data-seo>${escText(seo.title)}</title>`];
  headTags(seo).forEach((t) => {
    if (t.tag === "script") parts.push(`<script data-seo${attrs(t.attrs)}>${t.text.replace(/</g, "\\u003c")}</script>`);
    else parts.push(`<${t.tag} data-seo${attrs(t.attrs)} />`);
  });
  return parts.join("\n    ");
}

/** During server rendering the active page's SEO record is parked here for the prerender script. */
export const ssrState = { seo: null };

/** Keeps <title>, meta, canonical and JSON-LD in sync with the current route. */
export default function useSeo(seo) {
  if (typeof document === "undefined") ssrState.seo = seo;
  useEffect(() => {
    document.title = seo.title;
    document.head.querySelectorAll("[data-seo]").forEach((el) => {
      if (el.tagName !== "TITLE") el.remove();
    });
    headTags(seo).forEach((t) => {
      const el = document.createElement(t.tag);
      el.setAttribute("data-seo", "");
      Object.entries(t.attrs).forEach(([k, v]) => el.setAttribute(k, v));
      if (t.text) el.textContent = t.text;
      document.head.appendChild(el);
    });
  }, [seo.path]); // eslint-disable-line react-hooks/exhaustive-deps
}

export { SITE_URL };
