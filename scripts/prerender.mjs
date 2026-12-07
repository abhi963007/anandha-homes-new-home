/* Post-build step: renders every route to static HTML (so crawlers and AI assistants read real content,
   not an empty app shell) and writes sitemap.xml, robots.txt and llms.txt. */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const mod = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const buildDate = new Date().toISOString().slice(0, 10);

function page(url, seoOverride) {
  const { html, seo } = mod.render(url);
  const record = seoOverride || seo;
  if (!record) throw new Error(`No SEO record registered for ${url}`);
  let out = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace("</head>", `    ${mod.headToString(record)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (!out.includes(html.slice(0, 40))) throw new Error(`Root placeholder not found for ${url}`);
  return out;
}

const routes = mod.allRoutes(buildDate);
for (const r of routes) {
  const file = r.path === "/" ? "index.html" : path.join(r.path.slice(1), "index.html");
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, page(r.path));
  console.log("prerendered", r.path);
}

/* 404 page (served by Vercel for unknown URLs, with a noindex tag) */
fs.writeFileSync(path.join(dist, "404.html"), page("/__not-found__", mod.PAGE_META.notFound));

fs.writeFileSync(path.join(dist, "sitemap.xml"), mod.buildSitemap(routes));
fs.writeFileSync(path.join(dist, "robots.txt"), mod.buildRobots());
fs.writeFileSync(path.join(dist, "llms.txt"), mod.buildLlms());
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`done: ${routes.length} pages + 404, sitemap.xml, robots.txt, llms.txt`);
