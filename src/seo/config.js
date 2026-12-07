/* Site-wide SEO constants. SITE_URL is injected at build time (env SITE_URL, defaults to the live domain). */
/* global __SITE_URL__ */
export const SITE_URL = (typeof __SITE_URL__ !== "undefined" ? __SITE_URL__ : "https://anandahomes.co.in").replace(/\/$/, "");
export const BRAND = "Ananda Homes";
export const LOCALE = "en_IN";
export const DEFAULT_IMAGE = "6b034e661704d64c42206e64_concrete-canopy-at-dusk.webp";
export const LOGO = "ananda-logo-dark.webp";

export const abs = (path) => SITE_URL + (path.startsWith("/") ? path : "/" + path);
export const imageUrl = (file) => abs("/images/" + file);
