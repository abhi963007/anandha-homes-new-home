import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Splash from "../components/home/Splash";
import Hero from "../components/home/Hero";
import Why from "../components/home/Why";
import Work from "../components/home/Work";
import ProjectHighlights from "../components/home/ProjectHighlights";
import Testimonials from "../components/home/Testimonials";
import News from "../components/home/News";
import { ProjectModalProvider } from "../components/home/ProjectModal";
import { initInteractions } from "../lib/ix";
import { HOME_INTERACTIONS } from "../data/ix";
import useScopedStyle from "../hooks/useScopedStyle";
import useSeo from "../seo/head";
import { PAGE_META } from "../seo/meta";
import splashCss from "../styles/home-splash.css?inline";
import overridesCss from "../styles/home-overrides.css?inline";
import whyCss from "../styles/home-why.css?inline";
import projectsCss from "../styles/home-projects.css?inline";

const HOME_CSS = [splashCss, overridesCss, whyCss, projectsCss].join("\n");

export default function Home() {
  useScopedStyle(HOME_CSS, "home");
  useSeo(PAGE_META.home);

  /* Webflow-authored scroll/load interactions of the home page (scattered photos, hero fog, captions…).
     Registered after the sections have mounted, like the Webflow runtime did once the page was ready. */
  useEffect(() => {
    let stop = () => {};
    const timer = window.setTimeout(() => {
      stop = initInteractions(HOME_INTERACTIONS);
    }, 0);
    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, []);

  return (
    <ProjectModalProvider>
      <Splash />
      <Navbar section="/" />
      <main id="top" className="home_main">
        <Hero />
        {/* Scroll runway that drives the hero scroll video */}
        <div className="home_hero-runway" aria-hidden="true"></div>
        <div className="home_over">
          <Why />
          <span id="projects"></span>
          <Work />
          <ProjectHighlights />
          <Testimonials />
          <News />
        </div>
      </main>
      <Footer />
    </ProjectModalProvider>
  );
}
