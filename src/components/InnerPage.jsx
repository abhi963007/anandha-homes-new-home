import { Children, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import useScopedStyle from "../hooks/useScopedStyle";
import usePageClasses from "../hooks/usePageClasses";
import useSeo from "../seo/head";
import Breadcrumbs from "./Breadcrumbs";
import pagesCss from "../styles/ananda-pages.css?inline";

/** Fade-in of `.ap_reveal` blocks as they scroll into view. */
function useReveal(key) {
  useEffect(() => {
    const reveals = document.querySelectorAll(".ap_reveal");
    if (!("IntersectionObserver" in window) || !reveals.length) {
      reveals.forEach((el) => el.classList.add("is-in"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

/**
 * Chrome shared by every inner page: navigation, <main>, footer, page-scoped CSS, html classes and meta tags.
 * `section` is the top-level route used to highlight the current menu entry.
 */
export default function InnerPage({ section, meta, children }) {
  const { pathname } = useLocation();
  useScopedStyle(pagesCss, "pages");
  usePageClasses("ap-page ap-js");
  useSeo(meta);
  useReveal(pathname);
  /* the breadcrumb trail sits right under the hero (always the first block of a page) */
  const [hero, ...rest] = Children.toArray(children);
  return (
    <>
      <Navbar section={section} />
      <main className="ap_main">
        {hero}
        <Breadcrumbs items={meta.breadcrumbs} />
        {rest}
      </main>
      <Footer />
    </>
  );
}
