import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";

/* Hero videos are optional: drop `public/videos/hero-<page>.mp4` (page = about, projects, blog, contact or a project slug)
   and the matching page picks it up on the next build. */
const heroVideos = fs.existsSync("public/videos")
  ? fs.readdirSync("public/videos").filter((f) => /^hero-.+\.mp4$/.test(f)).map((f) => f.slice(5, -4))
  : [];

export default defineConfig({
  plugins: [react()],
  define: {
    __HERO_VIDEOS__: JSON.stringify(heroVideos),
    /* canonical origin used in meta tags, JSON-LD, sitemap and llms.txt — set SITE_URL in Vercel if the domain differs */
    __SITE_URL__: JSON.stringify(process.env.SITE_URL || "https://anandahomes.co.in"),
  },
  ssr: { noExternal: ["gsap"] },
  build: { outDir: "dist", chunkSizeWarningLimit: 900 },
});
