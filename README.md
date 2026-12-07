# Ananda Homes website

React + Vite single-page app, prerendered to static HTML at build time and deployed on Vercel (push to `main` = auto-deploy).

## Stack
- **React 19** + **react-router-dom** (routes in `src/App.jsx`)
- **GSAP** (ScrollTrigger etc.) for the original scroll animations
- **Vite** build, then `scripts/prerender.mjs` renders every route to real HTML (SEO / AI crawlers)
- The original Webflow stylesheet is kept untouched in `src/styles/webflow.shared.css`

## Structure
```
src/
  components/     Navbar, Footer, PageHero, Cta, Breadcrumbs, InnerPage, ProjectCard
    home/         Splash, Hero, Why, Work, News, ProjectModal (home sections + their GSAP code)
  pages/          Home, About, Projects, ProjectDetail, Blog, BlogPost, Contact, Faq, Legal, NotFound
  data/           projects, posts, news, legal, faq, site (edit content here)
  seo/            per-page titles/descriptions/keywords, JSON-LD, head tags, sitemap/robots/llms.txt
  hooks/ lib/     scoped CSS, html classes, GSAP setup
  styles/         webflow.shared.css (global) + per-page CSS injected only on its own pages
public/           images, videos, favicon (served as-is)
```

## Commands
```
npm install
npm run dev       # dev server
npm run build     # client build + SSR build + prerender -> dist/
npm run preview   # serve dist/
```

## Content & SEO
- Add/edit projects in `src/data/projects.js`, blog posts in `src/data/posts.js`; pages, sitemap, `llms.txt` and structured data update automatically.
- SEO records (title, description, keywords) are in `src/seo/meta.js`.
- Set the `SITE_URL` environment variable in Vercel if the public domain is not `https://anandahomes.co.in`.
- Hero videos: drop `public/videos/hero-<about|projects|blog|contact|project-slug>.mp4` and rebuild.
