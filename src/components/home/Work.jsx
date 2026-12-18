import { useEffect, useRef } from "react";

/** "20+ projects, one promise" section: centred statement above a row of six arched project photos (client-approved style). */
/* [src, alt, left, top, width, height] on a 1368 x 769 desktop stage; every arch stands on the same baseline */
const ARCHES = [
  ["/images/ananda-sky49-towers.webp", "The Sky 49 ultra-luxury high-rise towers", 61, 471, 189, 245],
  ["/images/ananda-legacey-2.webp", "The Legacy by Ananda Homes, tower elevation in Manikonda, Hyderabad", 266, 431, 199, 285],
  ["/images/ananda-drizzle-entrance.webp", "The Drizzle entrance in Narsingi", 482, 503, 185, 213],
  ["/images/ananda-legacey-hd-gate.webp", "The Legacy luxury residences by Ananda Homes", 683, 427, 201, 289],
  ["/images/ananda-legacey-hd-evening.webp", "The Legacy clubhouse and towers at dusk in Manikonda", 901, 476, 194, 240],
  ["/images/ananda-sky49-2.webp", "The Sky 49 architectural elevation", 1111, 455, 195, 261],
];

export default function Work() {
  const ref = useRef(null);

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
      <div className="wk6_q">
        <img src={src} loading="lazy" alt={alt} width="800" height="600" />
      </div>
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
    </section>
  );
}
