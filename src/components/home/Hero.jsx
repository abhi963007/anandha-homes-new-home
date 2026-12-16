import { useEffect } from "react";
import { Link } from "react-router-dom";
import gsap, { ScrollTrigger } from "../../lib/gsap";
import { BY_SLUG, projectHref } from "../../data/projects";

/* Scroll-scrubbed hero video (same technique as the Saanvi hero): the video never plays, its currentTime follows
   the scroll position through the ".home_hero-runway" spacer. The video shows three projects one after another; each
   one gets its own bottom-left card while it is on screen (timings below are seconds into the video). */
const VIDEO_DESKTOP = "/videos/ananda-hero-scrub.mp4";
const VIDEO_MOBILE = "/videos/ananda-hero-scrub-mobile.mp4";
const INTRO_DESKTOP = "/videos/ananda-hero-intro.mp4";
const INTRO_MOBILE = "/videos/ananda-hero-intro-mobile.mp4";
const MOBILE_QUERY = "(max-width: 767px)";
const TAIL_TRIM_SEC = 0.05;
const EASE_FACTOR = 0.12;
const SEEK_THRESHOLD_SEC = 0.02;
/* Video order: The Drizzle (lake) → The Legacy (five towers) → The Sky 49 (twin tower, the final shot).
   Both video files share this timeline. `in` / `out` = [start, end] seconds of the card's fade; the last card stays. */
const VIDEO_SPAN_SEC = 11.9167;
const HERO_CARDS = [
  { slug: "drizzle", in: [0.5, 1.0], out: [2.0, 2.5] },
  { slug: "legacey", in: [4.6, 5.1], out: [6.8, 7.3] },
  { slug: "sky49", in: [9.7, 10.3], out: null },
];
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const cardOpacity = (progress, c) => {
  const t = progress * VIDEO_SPAN_SEC;
  const fadeIn = clamp01((t - c.in[0]) / (c.in[1] - c.in[0]));
  const fadeOut = c.out ? clamp01((t - c.out[0]) / (c.out[1] - c.out[0])) : 0;
  return fadeIn * (1 - fadeOut);
};

export default function Hero() {
  useEffect(() => {
    const hero = document.querySelector(".home_hero");
    const runway = document.querySelector(".home_hero-runway");
    const heroVideo = document.querySelector(".home_hero-video");
    const heroFallback = document.querySelector(".home_hero-fallback");
    const intro = document.querySelector(".home_hero-intro");
    const cards = Array.from(document.querySelectorAll(".home_hero-card"));
    const hint = document.querySelector(".home_hero-hint");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---- scroll-scrubbed video ---- */
    let disposed = false;
    let rafId = 0;
    let isFallback = false;
    let isInView = true;
    let hasMetadata = false;
    let duration = 0;
    let smoothedTime = 0;
    let lastNow = performance.now();
    let objectUrl = null;
    const abortController = new AbortController();
    let observer = null;

    const setCard = (card, opacity) => {
      if (!card) return;
      const o = clamp01(opacity);
      card.style.opacity = String(o);
      card.style.transform = `translate3d(0, ${((1 - o) * 36).toFixed(2)}px, 0)`;
      card.style.visibility = o > 0.01 ? "visible" : "hidden";
      card.style.pointerEvents = o > 0.5 ? "auto" : "none";
      card.inert = o <= 0.5;
    };
    const setHint = (opacity) => {
      if (!hint) return;
      const o = clamp01(opacity);
      hint.style.opacity = String(o);
      hint.style.visibility = o > 0.01 ? "visible" : "hidden";
    };

    const activateStaticFallback = () => {
      if (disposed || isFallback) return;
      isFallback = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (runway) runway.style.height = "0px";
      if (heroVideo) heroVideo.style.display = "none";
      if (heroFallback) heroFallback.style.display = "block";
      if (intro) intro.style.display = "none";
      /* static fallback shows the final shot (The Sky 49), so only its card is kept */
      cards.forEach((card, i) => {
        if (i !== cards.length - 1) {
          card.style.display = "none";
          card.inert = true;
          return;
        }
        card.style.opacity = "";
        card.style.transform = "none";
        card.style.visibility = "";
        card.style.pointerEvents = "";
        card.inert = false;
      });
      setHint(0);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const computeProgress = () => {
      if (!runway || !hero) return 0;
      const total = runway.offsetHeight;
      if (total <= 0) return 0;
      return clamp01((hero.offsetHeight - runway.getBoundingClientRect().top) / total);
    };

    const updateOverlays = (progress) => {
      setHint(1 - progress / 0.03);
      cards.forEach((card, i) => setCard(card, cardOpacity(progress, HERO_CARDS[i])));
    };

    const tick = (now) => {
      if (disposed || isFallback || !isInView) {
        rafId = 0;
        return;
      }
      const dt = Math.min(Math.max((now - lastNow) / 16.667, 0.25), 4);
      lastNow = now;
      const factor = 1 - Math.pow(1 - EASE_FACTOR, dt);
      const progress = computeProgress();
      const maxTime = duration > TAIL_TRIM_SEC ? duration - TAIL_TRIM_SEC : Math.max(0, duration);
      smoothedTime += (progress * maxTime - smoothedTime) * factor;
      if (
        hasMetadata &&
        !heroVideo.seeking &&
        heroVideo.readyState >= 1 &&
        Math.abs(heroVideo.currentTime - smoothedTime) > SEEK_THRESHOLD_SEC
      ) {
        heroVideo.currentTime = Math.min(Math.max(smoothedTime, 0), maxTime);
      }
      updateOverlays(progress);
      rafId = requestAnimationFrame(tick);
    };
    const startLoop = () => {
      if (disposed || isFallback || !isInView || rafId) return;
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    };
    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    const onLoadedMetadata = () => {
      if (disposed || isFallback) return;
      duration = Number.isFinite(heroVideo.duration) ? heroVideo.duration : 0;
      hasMetadata = duration > 0;
      if (hasMetadata) {
        const maxTime = duration > TAIL_TRIM_SEC ? duration - TAIL_TRIM_SEC : duration;
        smoothedTime = computeProgress() * maxTime;
        heroVideo.currentTime = smoothedTime;
      }
    };
    const onVideoError = () => activateStaticFallback();
    /* iOS only seeks a paused video reliably after it has been "unlocked" by a user gesture */
    const onFirstTouch = () => {
      if (disposed || isFallback) return;
      const p = heroVideo.play();
      if (p && typeof p.then === "function") p.then(() => !disposed && heroVideo.pause()).catch(() => {});
      else heroVideo.pause();
    };

    if (heroVideo && runway && hero) {
      if (reducedMotion) {
        activateStaticFallback();
      } else {
        heroVideo.addEventListener("loadedmetadata", onLoadedMetadata);
        heroVideo.addEventListener("error", onVideoError);
        window.addEventListener("touchstart", onFirstTouch, { once: true, passive: true });
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              isInView = entry.isIntersecting;
              if (isInView) startLoop();
              else stopLoop();
            }
          },
          { threshold: 0, rootMargin: "120px 0px" }
        );
        observer.observe(runway);
        observer.observe(hero);
        updateOverlays(computeProgress());
        startLoop();
        /* fetch the whole file first so seeking never waits on range requests */
        const videoUrl = window.matchMedia(MOBILE_QUERY).matches ? VIDEO_MOBILE : VIDEO_DESKTOP;
        fetch(videoUrl, { signal: abortController.signal })
          .then((res) => {
            if (!res.ok) throw new Error("HTTP " + res.status);
            return res.blob();
          })
          .then((blob) => {
            if (disposed || isFallback) return;
            objectUrl = URL.createObjectURL(blob);
            heroVideo.muted = true;
            heroVideo.src = objectUrl;
            heroVideo.load();
          })
          .catch((err) => {
            if (err && err.name === "AbortError") return;
            activateStaticFallback();
          });
      }
    }

    /* Intro loop: the moment the page loads, a muted looping clip of the same shot (fixed camera, only the fog
       rolls) plays on top of the scroll video. As soon as the visitor scrolls it fades out and the scroll video
       (same framing) continues underneath; back at the very top it fades in again. */
    let introTimer = 0;
    let introSrcSet = false;
    const setIntroActive = (active) => {
      if (!intro || isFallback) return;
      window.clearTimeout(introTimer);
      if (active) {
        intro.classList.remove("is-hidden");
        const p = intro.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } else {
        intro.classList.add("is-hidden");
        introTimer = window.setTimeout(() => intro.pause(), 800);
      }
    };
    let introActive = true;
    const onIntroScroll = () => {
      const want = window.scrollY < 6;
      if (want !== introActive) {
        introActive = want;
        setIntroActive(want);
      }
    };
    if (intro && !reducedMotion) {
      if (!introSrcSet) {
        introSrcSet = true;
        intro.muted = true;
        intro.src = window.matchMedia(MOBILE_QUERY).matches ? INTRO_MOBILE : INTRO_DESKTOP;
        intro.addEventListener("error", () => intro.classList.add("is-hidden"));
      }
      introActive = window.scrollY < 6;
      if (introActive) setIntroActive(true);
      else intro.classList.add("is-hidden");
      window.addEventListener("scroll", onIntroScroll, { passive: true });
    } else if (intro) {
      intro.style.display = "none";
    }

    /* Reveals the hero copy once the splash is done (or immediately when it is skipped). */
    let heroRevealed = false;
    window.__anandaStartHeroText = function () {
      if (heroRevealed) return;
      heroRevealed = true;
      document.documentElement.classList.remove("is-splash-playing");
      document.documentElement.classList.add("w-mod-ix3");
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    if (window.__anandaSplashDone || !document.getElementById("splash")) {
      window.__anandaStartHeroText();
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    /* Clean hero (client review): the logo, menu and nav links stay hidden while the hero video and its scroll
       runway are on screen; they appear once the next section (".home_over") has taken over the viewport. */
    const rootEl = document.documentElement;
    const over = document.querySelector(".home_over");
    const updateNavReveal = () => {
      if (!over) return;
      const heroDone = over.getBoundingClientRect().top <= 80;
      rootEl.classList.toggle("is-hero-clean", !heroDone);
    };
    updateNavReveal();
    window.addEventListener("scroll", updateNavReveal, { passive: true });
    window.addEventListener("resize", updateNavReveal);

    /* scroll-linked hero → next section transition */
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      /* When the scroll video arrives: re-enable <div className="home_hero-runway"> in Home.jsx and reveal
         ".home_hero-card" with a scrubbed ScrollTrigger (trigger ".home_hero-runway", start "top 40%", end "top 6%")
         so the card appears where the video ends. Until then the card is simply shown on load. */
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
      disposed = true;
      abortController.abort();
      stopLoop();
      if (observer) observer.disconnect();
      if (heroVideo) {
        heroVideo.removeEventListener("loadedmetadata", onLoadedMetadata);
        heroVideo.removeEventListener("error", onVideoError);
        heroVideo.removeAttribute("src");
        try {
          heroVideo.load();
        } catch (e) {}
      }
      window.removeEventListener("touchstart", onFirstTouch);
      window.removeEventListener("scroll", onIntroScroll);
      window.clearTimeout(introTimer);
      window.removeEventListener("scroll", updateNavReveal);
      window.removeEventListener("resize", updateNavReveal);
      rootEl.classList.remove("is-hero-clean");
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      ctx.revert();
      delete window.__anandaStartHeroText;
    };
  }, []);

  return (
    <>
      <section className="home_hero">
        <div className="home_hero-image">
          <video className="home_img home_hero-video" muted playsInline preload="auto" disablePictureInPicture poster="/images/ananda-hero-scrub-start.webp" aria-label="Ananda Homes luxury high-rise gated communities in Hyderabad rising above the clouds at sunrise">
          </video>
          <video className="home_img home_hero-intro" muted loop playsInline autoPlay preload="auto" disablePictureInPicture aria-hidden="true" tabIndex={-1} poster="/images/ananda-hero-intro-poster.webp">
          </video>
          <img className="home_img home_hero-fallback" src="/images/ananda-hero-scrub-end.webp" alt="Ananda Homes luxury high-rise towers in Hyderabad" />
          <div className="home_hero-shade">
          </div>
        </div>
        <div className="home_hero-veil">
        </div>
        <div className="home_hero-content">
          {/* Centre title, subtitle and buttons removed (client review). The h1 stays in the page, visually hidden, for SEO and screen readers. */}
          <h1 className="home_hero-sr">Ananda Homes — luxury apartments and gated communities in Hyderabad</h1>
          <div className="home_hero-cards">
            {HERO_CARDS.map(({ slug }) => {
              const p = BY_SLUG[slug];
              const href = projectHref(p);
              const external = /^https?:/.test(href);
              const viewProps = external ? { href, target: "_blank", rel: "noopener noreferrer" } : { to: href };
              const ViewTag = external ? "a" : Link;
              return (
                <div className="home_hero-card" key={slug}>
                  <div className="home_hero-card-text">
                    <p className="home_hero-card-eyebrow">
                      <span className="home_hero-card-dot" aria-hidden="true"></span>
                      Ongoing
                    </p>
                    <h2 className="home_hero-card-title">{p.name}</h2>
                    <p className="home_hero-card-loc">{p.loc}</p>
                  </div>
                  <div className="home_hero-card-actions">
                    <ViewTag {...viewProps} className="home_hero-card-btn is-primary">
                      View Project
                      <span className="home_hero-card-arrow" aria-hidden="true">→</span>
                    </ViewTag>
                    <Link to="/contact" className="home_hero-card-btn is-secondary">
                      Enquire Now
                    </Link>
                  </div>
                </div>
              );
            })}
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
