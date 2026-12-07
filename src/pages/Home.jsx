import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Splash from "../components/home/Splash";
import Hero from "../components/home/Hero";
import Why from "../components/home/Why";
import Work from "../components/home/Work";
import News from "../components/home/News";
import { ProjectModalProvider } from "../components/home/ProjectModal";
import useScopedStyle from "../hooks/useScopedStyle";
import useSeo from "../seo/head";
import { PAGE_META } from "../seo/meta";
import splashCss from "../styles/home-splash.css?inline";
import overridesCss from "../styles/home-overrides.css?inline";
import whyCss from "../styles/home-why.css?inline";

const HOME_CSS = [splashCss, overridesCss, whyCss].join("\n");

export default function Home() {
  useScopedStyle(HOME_CSS, "home");
  useSeo(PAGE_META.home);

  return (
    <ProjectModalProvider>
      <Splash />
      <Navbar section="/" />
      <main id="top" className="home_main">
        <Hero />
        <div className="home_over">
          <Why />
          <span id="projects"></span>
          <Work />
          <News />
        </div>
      </main>
      <Footer />
    </ProjectModalProvider>
  );
}
