import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** "Legacy of Projects" section: statement above a coverflow row of six project cards (client-approved style).
 * Stage coordinates (1558 x 735): cx/cy = card centre, w/h = size, ry = tilt toward the centre card, z = stacking. */
const CARDS = [
  { src: "/images/ananda-sky49-towers.webp", alt: "The Sky 49 full tower elevation", name: "The Sky 49", loc: "Tellapur", cx: 214, cy: 516, w: 200, h: 288, ry: 14, z: 1 },
  { src: "/images/ananda-legacey-2.webp", alt: "The Legacy towers in Manikonda, Hyderabad", name: "The Legacy Towers", loc: "Manikonda", cx: 407, cy: 515, w: 200, h: 292, ry: 14, z: 2 },
  { src: "/images/ananda-drizzle-entrance.webp", alt: "The Drizzle entrance", name: "The Drizzle", loc: "Alkapoor Township", cx: 601, cy: 512, w: 204, h: 306, ry: 14, z: 3 },
  { src: "/images/ananda-legacey-hd-gate.webp", alt: "The Legacy entrance gateway at dusk", name: "The Legacy Entrance", loc: "Manikonda", cx: 849, cy: 503, w: 295, h: 365, ry: 0, z: 6 },
  { src: "/images/ananda-legacey-hd-evening.webp", alt: "The Legacy clubhouse and towers at dusk in Manikonda", name: "The Legacy Clubhouse", loc: "Manikonda", cx: 1118, cy: 513, w: 224, h: 322, ry: -12, z: 3 },
  { src: "/images/ananda-sky49-2.webp", alt: "The Sky 49 landscaped courtyard at night", name: "The Sky 49 Courtyard", loc: "Tellapur", cx: 1326, cy: 516, w: 198, h: 296, ry: -14, z: 2 },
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
    /* the desktop layout is a fixed 1558 x 735 stage (the client reference), scaled to fit the section */
    const fit = () => {
      const s = Math.min(el.clientWidth / 1558, el.clientHeight / 735);
      el.style.setProperty("--wk6-s", String(s));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  const card = (c, i) => (
    <div
      key={c.src}
      className={`wk6_card wk6_card--${i + 1}${c.ry === 0 ? " is-hero" : ""}`}
      style={{ "--x": `${c.cx - c.w / 2}px`, "--y": `${c.cy - c.h / 2}px`, "--w": `${c.w}px`, "--h": `${c.h}px`, "--ry": `${c.ry}deg`, "--z": c.z, "--d": i, "--wn": c.w, "--hn": c.h }}
    >
      <button type="button" className="wk6_q" onClick={() => setOpen(i)} aria-label={`View larger: ${c.name}, ${c.loc}`} aria-haspopup="dialog">
        <img src={c.src} loading="lazy" alt={c.alt} width="800" height="600" />
        <span className="wk6_cap">
          <span className="wk6_name">{c.name}</span>
          <span className="wk6_loc">{c.loc}</span>
          <span className="wk6_dash" aria-hidden="true" />
        </span>
      </button>
    </div>
  );

  return (
    <section id="work" ref={ref} aria-label="Selected work" className="wk6">
      <div className="wk6_stage">
      <div className="wk6_title">
        <p className="wk6_eyebrow"><span className="wk6_eline" aria-hidden="true" />The Ananda Homes<span className="wk6_eline" aria-hidden="true" /></p>
        <h2 className="wk6_heading">Legacy of Projects</h2>
        <p className="wk6_sub">20+ Landmark Developments. A Proven Promise of Quality, Trust and Timely Delivery.</p>
      </div>
      <div className="wk6_row">{CARDS.map(card)}</div>
      <span className="wk6_floor" aria-hidden="true" />
      </div>
      {open >= 0 && typeof document !== "undefined" && createPortal(<Lightbox index={open} onIndex={setOpen} />, document.body)}
    </section>
  );
}

/** Click-to-enlarge popup for the arch photos: Esc / backdrop / × to close, arrows or ← → to browse. */
function Lightbox({ index, onIndex }) {
  const closeRef = useRef(null);
  const total = CARDS.length;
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

  const { src, alt, name, loc } = CARDS[index];
  const title = `${name} — ${loc}`;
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
