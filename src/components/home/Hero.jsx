import { useEffect } from "react";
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
      const eyebrow = document.querySelector(".home_hero-eyebrow");
      const lines = document.querySelectorAll(".home_hero-line");
      const desc = document.querySelector(".home_hero-desc");
      const links = document.querySelector(".home_hero-links");
      if (eyebrow) {
        gsap.fromTo(eyebrow, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", overwrite: true });
      }
      if (lines.length) {
        gsap.fromTo(
          lines,
          { opacity: 0, y: "100%" },
          { opacity: 1, y: "0%", duration: 0.9, stagger: 0.1, delay: 0.08, ease: "power3.out", overwrite: true },
        );
      }
      if (desc) {
        gsap.fromTo(desc, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.75, delay: 0.25, ease: "power3.out", overwrite: true });
      }
      if (links) {
        gsap.fromTo(links, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.35, ease: "power3.out", overwrite: true });
      }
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
          <div className="home_hero-inner">
            <p className="label home_hero-eyebrow">
              Hyderabad Real Estate • Est. 2007
            </p>
            <h1 className="home_hero-title">
              <span className="home_line-mask">
                <span className="home_hero-line">
                  <svg className="brand-lockup" viewBox="0 0 880 268" role="img" aria-label="Ananda Homes — luxury apartments and gated communities in Hyderabad">
                    <text x="30" y="170" fontWeight="600" textLength="798" lengthAdjust="spacing">
                      <tspan fontSize="200">
                        A
                      </tspan>
                      <tspan fontSize="156">
                        NAND
                      </tspan>
                      <tspan fontSize="200">
                        A
                      </tspan>
                    </text>
                    <text x="278" y="255" fontSize="79" fontWeight="500" textLength="302" lengthAdjust="spacing">
                      HOMES
                    </text>
                  </svg>
                </span>
              </span>
            </h1>
            <p className="home_hero-desc">
              Because Just a House wasn’t an option. Experience modern high-rise gated living at The Legacey in Manikonda and The Sky 49 in Osman Nagar.
            </p>
            <div className="home_hero-links">
              <a data-wf--button--variant="primary" href="#projects" className="button">
                <div className="button_text">
                  Explore projects
                </div>
              </a>
              <a data-wf--button--variant="primary" href="#" className="button">
                <div className="button_text">
                  Download brochure
                </div>
              </a>
              <a data-wf--button--variant="primary" href="#" className="button">
                <div className="button_text">
                  Book a site visit
                </div>
              </a>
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
