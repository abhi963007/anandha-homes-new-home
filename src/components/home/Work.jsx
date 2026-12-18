import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** "20+ projects, one promise" section: centred statement above a row of six arched project photos (client-approved style). */
/* [src, alt, left, top, width, height, title] on a 1368 x 769 desktop stage; every arch stands on the same baseline */
const ARCHES = [
  ["/images/ananda-sky49-towers.webp", "The Sky 49 ultra-luxury high-rise towers", 61, 471, 189, 245, "The Sky 49"],
  ["/images/ananda-legacey-2.webp", "The Legacy by Ananda Homes, tower elevation in Manikonda, Hyderabad", 266, 431, 199, 285, "The Legacy — Manikonda"],
  ["/images/ananda-drizzle-entrance.webp", "The Drizzle entrance in Narsingi", 482, 503, 185, 213, "The Drizzle — Narsingi"],
  ["/images/ananda-legacey-hd-gate.webp", "The Legacy luxury residences by Ananda Homes", 683, 427, 201, 289, "The Legacy — Entrance"],
  ["/images/ananda-legacey-hd-evening.webp", "The Legacy clubhouse and towers at dusk in Manikonda", 901, 476, 194, 240, "The Legacy — Clubhouse at dusk"],
  ["/images/ananda-sky49-2.webp", "The Sky 49 architectural elevation", 1111, 455, 195, 261, "The Sky 49 — Elevation"],
];

export default function Work() {
  const ref = useRef(null);
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-in");
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    /* the desktop layout is a fixed 1368 x 769 stage (the client reference), scaled to fit the section */
    const fit = () => {
      const s = Math.min(el.clientWidth / 1368, el.clientHeight / 769);
      el.style.setProperty("--wk6-s", String(s));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  const card = ([src, alt, x, y, w, h], i) => (
    <div
      key={src}
      className={`wk6_card wk6_card--${i + 1}`}
      style={{ "--x": `${x}px`, "--y": `${y}px`, "--w": `${w}px`, "--h": `${h}px`, "--d": i, "--wn": w, "--hn": h }}
    >
      <button type="button" className="wk6_q" onClick={() => setOpen(i)} aria-label={`View larger: ${ARCHES[i][6]}`} aria-haspopup="dialog">
        <img src={src} loading="lazy" alt={alt} width="800" height="600" />
      </button>
    </div>
  );

  return (
    <section id="work" ref={ref} aria-label="Selected work" className="wk6">
      <div className="wk6_stage">
      <div className="wk6_title">
        <h2 className="wk6_heading" aria-label="20+ projects one promise">
          <span className="wk6_hl" aria-hidden="true">20+</span>
          <span className="wk6_hl" aria-hidden="true">projects</span>
          <span className="wk6_hl" aria-hidden="true">one promise.</span>
        </h2>
        <span className="wk6_rule" aria-hidden="true" />
        <p className="wk6_sub">Luxury isn’t just lived — it’s felt.</p>
      </div>
      <div className="wk6_row">{ARCHES.map(card)}</div>
      </div>
      {open >= 0 && typeof document !== "undefined" && createPortal(<Lightbox index={open} onIndex={setOpen} />, document.body)}
    </section>
  );
}

/** Click-to-enlarge popup for the arch photos: Esc / backdrop / × to close, arrows or ← → to browse. */
function Lightbox({ index, onIndex }) {
  const closeRef = useRef(null);
  const total = ARCHES.length;
  const close = useCallback(() => onIndex(-1), [onIndex]);
  const go = useCallback((d) => onIndex((i) => (i + d + total) % total), [onIndex, total]);

  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    };
  }, [close, go]);

  const [src, alt, , , , , title] = ARCHES[index];
  return (
    <div className="wk6_lb" role="dialog" aria-modal="true" aria-label={title} onClick={close}>
      <button ref={closeRef} type="button" className="wk6_lb-x" onClick={close} aria-label="Close">×</button>
      <button type="button" className="wk6_lb-nav wk6_lb-nav--prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous project">‹</button>
      <button type="button" className="wk6_lb-nav wk6_lb-nav--next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next project">›</button>
      <figure className="wk6_lb-fig" onClick={(e) => e.stopPropagation()}>
        <img key={src} src={src} alt={alt} />
        <figcaption>
          <span className="wk6_lb-title">{title}</span>
          <span className="wk6_lb-count">{index + 1} / {total}</span>
        </figcaption>
      </figure>
    </div>
  );
}
