import { useEffect } from "react";
import gsap from "../../lib/gsap";

export default function Why() {
  useEffect(() => {
    /* pinned "Why choose us": scrolling cycles the single visible point (01 → 04) before the page moves on */
    const section = document.getElementById("studio");
    const scroller = section.querySelector(".why_scroll");
    const cards = Array.prototype.slice.call(section.querySelectorAll(".why_card"));
    const bars = section.querySelectorAll(".why_progress-bar");
    let queued = false;
    let raf = 0;
    function update() {
      queued = false;
      const rect = scroller.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / span));
      const active = Math.min(cards.length - 1, Math.floor(progress * cards.length));
      cards.forEach((c, n) => {
        c.classList.toggle("is-active", n === active);
        c.classList.toggle("is-past", n < active);
      });
      bars.forEach((bar, n) => bar.classList.toggle("is-on", n <= active));
    }
    function request() {
      if (!queued) {
        queued = true;
        raf = window.requestAnimationFrame(update);
      }
    }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    window.addEventListener("load", request);
    update();

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!document.querySelector(".why_section")) return;
      if (document.querySelector(".why_cloud-bridge")) {
        gsap.fromTo(
          ".why_cloud-bridge",
          { opacity: 0 },
          {
            opacity: 1,
            ease: "power1.out",
            scrollTrigger: { trigger: ".home_hero", start: "top+=12 top", end: "top+=180 top", scrub: 0.6 },
          },
        );
        gsap.fromTo(
          ".why_cloud-layer--back",
          { rotation: 0, scaleX: -1, scaleY: 1, yPercent: 0, xPercent: 0 },
          {
            rotation: 0,
            scaleX: -1.06,
            scaleY: 1.06,
            yPercent: -24,
            xPercent: -2.5,
            ease: "none",
            scrollTrigger: { trigger: ".why_section", start: "top bottom", end: "top 10%", scrub: 0.9 },
          },
        );
        gsap.to(".why_cloud-layer--front", {
          yPercent: -34,
          xPercent: 2.5,
          scale: 1.08,
          ease: "none",
          scrollTrigger: { trigger: ".why_section", start: "top bottom", end: "top 10%", scrub: 0.9 },
        });
      }

      const whyTl = gsap.timeline({
        scrollTrigger: { trigger: ".why_section", start: "top 86%", once: true },
      });
      const rise = { y: 0, opacity: 1, ease: "power3.out", force3D: true, clearProps: "transform" };
      whyTl
        .fromTo(".why_kicker", { y: 18, opacity: 0 }, { ...rise, duration: 0.55 }, 0)
        .fromTo(".why_intro", { y: 20, opacity: 0 }, { ...rise, duration: 0.55 }, 0.08)
        .fromTo(
          ".why_metric",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48, stagger: 0.06, ease: "power2.out", force3D: true, clearProps: "transform" },
          0.16,
        )
        .fromTo(".why_right", { y: 22, opacity: 0 }, { ...rise, duration: 0.55 }, 0.14);

      document.querySelectorAll(".why_metric-value").forEach((el) => {
        const raw = el.textContent.trim();
        const match = raw.match(/^([\d,]+)(.*)$/);
        if (!match) return;
        const target = parseInt(match[1].replace(/,/g, ""), 10);
        const suffix = match[2] || "";
        const useComma = match[1].includes(",");
        const counter = { val: 0 };
        whyTl.to(
          counter,
          {
            val: target,
            duration: 0.9,
            ease: "power2.out",
            onUpdate: () => {
              const n = Math.round(counter.val);
              el.textContent = (useComma ? n.toLocaleString("en-US") : n) + suffix;
            },
          },
          0.18,
        );
      });
    });

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      window.removeEventListener("load", request);
      window.cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <section id="studio" aria-label="Why choose us" className="why_section">
        <div aria-hidden="true" className="why_cloud-bridge">
          <img src="/images/6b034f3043e49cf0af0a8a65_mist-bone-back.webp" loading="lazy" alt="" className="why_cloud-layer why_cloud-layer--back" />
          <img src="/images/6b034f3009229c01aa1107a5_mist-bone-front.webp" loading="lazy" alt="" className="why_cloud-layer why_cloud-layer--front" />
          <div className="why_cloud-vignette">
          </div>
        </div>
        <div className="why_stage">
          <div className="why_container">
            <div className="why_scroll">
              <div className="why_sticky">
                <div className="why_head">
                  <div className="why_kicker">
                    <span className="why_tag label">
                      Est. 2007 · Hyderabad
                    </span>
                    <h2 className="why_title">
                      Why choose us
                    </h2>
                  </div>
                  <div className="why_intro">
                    <p className="why_heading">
                      <span className="why_heading-text">
                        Established in 2007, Ananda Homes pairs seasoned engineers with evolving technology to craft enduring residences across Hyderabad.
                      </span>
                    </p>
                    <p className="why_lead">
                      From clear TS-RERA titles to thoughtful spatial planning, every community is engineered for generations to come.
                    </p>
                  </div>
                </div>
                <div className="why_body">
                  <div className="why_metrics" role="list" aria-label="Key milestones">
                    <div className="why_metric" role="listitem">
                      <span className="why_metric-value">
                        2,500+
                      </span>
                      {" "}
                      <span className="why_metric-label">
                        Happy families
                      </span>
                    </div>
                    <div className="why_metric" role="listitem">
                      <span className="why_metric-value">
                        20+
                      </span>
                      {" "}
                      <span className="why_metric-label">
                        Completed projects
                      </span>
                    </div>
                    <div className="why_metric" role="listitem">
                      <span className="why_metric-value">
                        18+
                      </span>
                      {" "}
                      <span className="why_metric-label">
                        Years of Legacy · Since 2007
                      </span>
                    </div>
                    <div className="why_metric" role="listitem">
                      <span className="why_metric-value">
                        100%
                      </span>
                      {" "}
                      <span className="why_metric-label">
                        TS RERA Compliant
                      </span>
                    </div>
                  </div>
                  <div className="why_right">
                    <div className="why_pillars">
<article className="why_card is-active" tabIndex="0" data-step="0">
                  <svg className="why_card-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <path pathLength="1" d="M8 56h48" />
                    <path pathLength="1" d="M14 56V16h24v40" />
                    <path pathLength="1" d="M38 28h12v28" />
                    <path pathLength="1" d="M20 24h4M28 24h4M20 34h4M28 34h4M20 44h4M28 44h4" />
                  </svg>
                  <div className="why_card-head">
                    <span className="why_card-index">
                      01
                    </span>
                    {" "}
                    <span className="why_card-badge label">
                      Quality
                    </span>
                  </div>
                  <h3 className="why_card-title">
                    Engineering-Led Quality
                  </h3>
                  <p className="why_card-desc">
                    Led by seasoned civil engineers using modern construction methods for lasting structural integrity.
                  </p>
                </article>
<article className="why_card" tabIndex="0" data-step="1">
                  <svg className="why_card-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <path pathLength="1" d="M32 6l20 8v16c0 14-9 23-20 28C21 53 12 44 12 30V14z" />
                    <path pathLength="1" d="M22 31l7 7 14-15" />
                  </svg>
                  <div className="why_card-head">
                    <span className="why_card-index">
                      02
                    </span>
                    {" "}
                    <span className="why_card-badge label">
                      Trust
                    </span>
                  </div>
                  <h3 className="why_card-title">
                    RERA-Backed Transparency
                  </h3>
                  <p className="why_card-desc">
                    Clear legal titles, honest pricing, and dependable handover timelines you can plan around.
                  </p>
                </article>
<article className="why_card" tabIndex="0" data-step="2">
                  <svg className="why_card-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <path pathLength="1" d="M32 58S14 40 14 25a18 18 0 0136 0c0 15-18 33-18 33z" />
                    <path pathLength="1" d="M32 18a7 7 0 100 14 7 7 0 000-14z" />
                  </svg>
                  <div className="why_card-head">
                    <span className="why_card-index">
                      03
                    </span>
                    {" "}
                    <span className="why_card-badge label">
                      Location
                    </span>
                  </div>
                  <h3 className="why_card-title">
                    Prime Growth Corridors
                  </h3>
                  <p className="why_card-desc">
                    Thoughtfully chosen addresses across Manikonda, Osman Nagar, and Kokapet with strong connectivity.
                  </p>
                </article>
<article className="why_card" tabIndex="0" data-step="3">
                  <svg className="why_card-icon" viewBox="0 0 64 64" aria-hidden="true">
                    <path pathLength="1" d="M8 30L32 10l24 20" />
                    <path pathLength="1" d="M14 26v30h36V26" />
                    <path pathLength="1" d="M26 56V40h12v16" />
                  </svg>
                  <div className="why_card-head">
                    <span className="why_card-index">
                      04
                    </span>
                    {" "}
                    <span className="why_card-badge label">
                      Living
                    </span>
                  </div>
                  <h3 className="why_card-title">
                    Built for Everyday Living
                  </h3>
                  <p className="why_card-desc">
                    Generous natural light, cross-ventilation, Vastu-aligned layouts, and vibrant community clubhouses.
                  </p>
                </article>
                    </div>
                    <div className="why_progress" aria-hidden="true">
                      <span className="why_progress-bar is-on"></span>
                      <span className="why_progress-bar"></span>
                      <span className="why_progress-bar"></span>
                      <span className="why_progress-bar"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
