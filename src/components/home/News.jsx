import { useCallback, useEffect, useRef } from "react";
import { NEWS } from "../../data/news";
import { useProjectModal } from "./ProjectModal";

/** Horizontal scroller of news cards; each card opens the shared pop-up. */
export default function News() {
  const { openDetail } = useProjectModal();
  const trackRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const barRef = useRef(null);
  const controlsRef = useRef(null);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    const card = track.querySelector(".news_card");
    if (!card) return track.clientWidth;
    const cs = getComputedStyle(track);
    const gap = parseFloat(cs.columnGap || cs.gap) || 32;
    return card.getBoundingClientRect().width + gap;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const prevBtn = prevRef.current;
    const nextBtn = nextRef.current;
    const progressBar = barRef.current;
    if (controlsRef.current) controlsRef.current.hidden = NEWS.length <= 3;

    const syncArrows = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      prevBtn.disabled = track.scrollLeft <= 2;
      nextBtn.disabled = track.scrollLeft >= maxScroll - 2;
      const base = track.scrollWidth > 0 ? Math.min(1, track.clientWidth / track.scrollWidth) : 1;
      const ratio = maxScroll > 0 ? track.scrollLeft / maxScroll : 1;
      const scale = base + (1 - base) * Math.max(0, Math.min(1, ratio));
      progressBar.style.transform = `scaleX(${scale.toFixed(4)})`;
    };
    const onKey = (e) => {
      if (e.target !== track) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        track.scrollBy({ left: -getStep(), behavior: "smooth" });
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        track.scrollBy({ left: getStep(), behavior: "smooth" });
      }
    };
    track.addEventListener("keydown", onKey);
    track.addEventListener("scroll", syncArrows, { passive: true });
    window.addEventListener("resize", syncArrows, { passive: true });
    syncArrows();
    return () => {
      track.removeEventListener("keydown", onKey);
      track.removeEventListener("scroll", syncArrows);
      window.removeEventListener("resize", syncArrows);
    };
  }, [getStep]);

  const open = (item, el) =>
    openDetail(
      {
        imgSrc: item.image,
        imgAlt: item.imageAlt,
        badge: item.detail.badge || "News Update",
        title: item.detail.title,
        loc: item.detail.meta,
        desc: item.detail.desc,
        specs: item.detail.specs,
        url: "",
      },
      el,
    );

  return (
    <div className="homek_wrap">
      <section id="news" aria-label="Blogs and Updates News Corner" className="news_section">
        <div className="news_inner">
          <div className="news_header">
            <span className="news_eyebrow">News Corner</span>
            <h2 className="news_heading">Blogs &amp; Updates</h2>
            <p className="news_sub">
              Construction milestones, Hyderabad property expos, land acquisitions, and the latest stories from Ananda Homes.
            </p>
          </div>
          <div className="news_track" role="list" tabIndex={0} aria-label="Ananda Homes news and blog articles" ref={trackRef}>
            {NEWS.map((item) => (
              <article
                key={item.title}
                className="news_card"
                role="listitem"
                tabIndex={0}
                aria-label={item.ariaLabel}
                onClick={(e) => open(item, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open(item, e.currentTarget);
                  }
                }}
              >
                <div className="news_card-media">
                  <img src={item.imageBg} loading="lazy" alt="" aria-hidden="true" className="news_card-img-bg" />
                  {item.latest && (
                    <>
                      <span className="news_latest-tag">
                        <span className="news_latest-dot" aria-hidden="true"></span> <span>Latest</span>
                      </span>{" "}
                    </>
                  )}
                  <img src={item.image} loading="lazy" alt={item.imageAlt} className="news_card-img" />
                </div>
                <div className="news_card-body">
                  <div className="news_card-meta">
                    <span>{item.category}</span> <span className="news_card-date">{item.date}</span>
                  </div>
                  <h3 className="news_card-title">{item.title}</h3>
                  <p className="news_card-excerpt">{item.excerpt}</p>
                  <span className="news_card-cta">
                    <span className="news_card-cta-label">{item.cta}</span>{" "}
                    <span className="news_card-cta-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div className="news_controls" ref={controlsRef}>
            <button
              type="button"
              className="news_arrow news_arrow--prev"
              aria-label="Previous news stories"
              ref={prevRef}
              disabled
              onClick={() => trackRef.current.scrollBy({ left: -getStep(), behavior: "smooth" })}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <div className="news_progress" aria-hidden="true">
              <span className="news_progress-bar" ref={barRef}></span>
            </div>
            <button
              type="button"
              className="news_arrow news_arrow--next"
              aria-label="Next news stories"
              ref={nextRef}
              onClick={() => trackRef.current.scrollBy({ left: getStep(), behavior: "smooth" })}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
