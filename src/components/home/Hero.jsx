import { useEffect } from "react";
import { Link } from "react-router-dom";
import gsap, { ScrollTrigger } from "../../lib/gsap";

export default function Hero() {
  useEffect(() => {
    const heroVideo = document.querySelector(".home_hero-video");
    if (heroVideo && heroVideo.readyState < 2) {
      try {
        heroVideo.load();
      } catch (e) {}
    }

    /* Reveals the hero copy once the splash is done (or immediately when it is skipped). */
    let heroRevealed = false;
    window.__anandaStartHeroText = function () {
      if (heroRevealed) return;
      heroRevealed = true;
      document.documentElement.classList.remove("is-splash-playing");
      document.documentElement.classList.add("w-mod-ix3");
      if (heroVideo && heroVideo.paused) {
        try {
          const p = heroVideo.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        } catch (e) {}
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
    };

    if (window.__anandaSplashDone || !document.getElementById("splash")) {
      window.__anandaStartHeroText();
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    /* scroll-linked hero → next section transition */
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      /* project card: appears bottom-left at the end of the hero runway (where the scroll video will finish) */
      if (document.querySelector(".home_hero-runway") && document.querySelector(".home_hero-card")) {
        gsap.fromTo(
          ".home_hero-card",
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            force3D: true,
            scrollTrigger: { trigger: ".home_hero-runway", start: "top 40%", end: "top 6%", scrub: 0.4, invalidateOnRefresh: true },
          },
        );
      }
      if (document.querySelector(".home_hero") && document.querySelector(".home_over")) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".home_over",
              start: "top bottom",
              end: "top top",
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          })
          .to(".home_hero-image", { scale: 1.06, ease: "none", force3D: true }, 0)
          .to(".home_hero-veil", { opacity: 0.62, ease: "none" }, 0)
          .to(".home_hero-content", { y: -44, opacity: 0, ease: "power1.in", force3D: true }, 0);
      }
    });

    return () => {
      ctx.revert();
      delete window.__anandaStartHeroText;
    };
  }, []);

  return (
    <>
      <section className="home_hero">
        <div className="home_hero-image">
          <video className="home_img home_hero-video" autoPlay muted loop playsInline preload="auto" poster="/images/ananda-hero-legacey-v2-poster.webp" aria-label="The Legacey by Ananda Homes, luxury high-rise gated community in Manikonda, Hyderabad">
            <source src="/videos/ananda-hero-legacey-v2.mp4" type="video/mp4" />
          </video>
          <div className="home_hero-shade">
          </div>
        </div>
        <div className="home_hero-veil">
        </div>
        <div className="home_hero-content">
          {/* Centre title, subtitle and buttons removed (client review). The h1 stays in the page, visually hidden, for SEO and screen readers. */}
          <h1 className="home_hero-sr">Ananda Homes — luxury apartments and gated communities in Hyderabad</h1>
          <div className="home_hero-card">
            <div className="home_hero-card-text">
              <p className="home_hero-card-eyebrow">
                <span className="home_hero-card-dot" aria-hidden="true"></span>
                Ongoing
              </p>
              <h2 className="home_hero-card-title">The Legacey</h2>
              <p className="home_hero-card-loc">Manikonda, Hyderabad</p>
            </div>
            <div className="home_hero-card-actions">
              <Link to="/projects/legacey" className="home_hero-card-btn is-primary">
                View Project
                <span className="home_hero-card-arrow" aria-hidden="true">→</span>
              </Link>
              <Link to="/contact" className="home_hero-card-btn is-secondary">
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className="home_fog-back">
          <img src="/images/6b034f3043e49cf0af0a8a65_mist-bone-back.webp" loading="lazy" width="1600" height="920" alt="" srcSet={" images/6b034f3043e49cf0af0a8a65_mist-bone-back-p-500.webp 500w, images/6b034f3043e49cf0af0a8a65_mist-bone-back-p-800.webp 800w, images/6b034f3043e49cf0af0a8a65_mist-bone-back-p-1080.webp 1080w, images/6b034f3043e49cf0af0a8a65_mist-bone-back.webp 1600w "} sizes="(max-width: 1600px) 100vw, 1600px" className="home_fog-img" />
          <div className="home_fog-fill">
          </div>
        </div>
        <div aria-hidden="true" className="home_fog-front">
          <img src="/images/6b034f3009229c01aa1107a5_mist-bone-front.webp" loading="lazy" width="1600" height="920" alt="" srcSet={" images/6b034f3009229c01aa1107a5_mist-bone-front-p-500.webp 500w, images/6b034f3009229c01aa1107a5_mist-bone-front-p-800.webp 800w, images/6b034f3009229c01aa1107a5_mist-bone-front-p-1080.webp 1080w, images/6b034f3009229c01aa1107a5_mist-bone-front.webp 1600w "} sizes="(max-width: 1600px) 100vw, 1600px" className="home_fog-img" />
          <div className="home_fog-fill">
          </div>
        </div>
      </section>
    </>
  );
}
