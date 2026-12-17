import { useEffect, useRef } from "react";

/** "Twenty-plus projects" section: a large centred statement with three tilted project photos on each side. */
const LEFT = [
  ["/images/ananda-sky49-towers.webp", "The Sky 49 ultra-luxury high-rise towers"],
  ["/images/ananda-legacey-2.webp", "The Legacy by Ananda Homes, tower elevation in Manikonda, Hyderabad"],
  ["/images/ananda-drizzle-entrance.webp", "The Drizzle entrance in Narsingi"],
];
const RIGHT = [
  ["/images/ananda-legacey-hd-gate.webp", "The Legacy luxury residences by Ananda Homes"],
  ["/images/ananda-legacey-hd-evening.webp", "The Legacy clubhouse and towers at dusk in Manikonda"],
  ["/images/ananda-sky49-2.webp", "The Sky 49 architectural elevation"],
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
    /* the desktop layout is a fixed 1368 x 703 stage (the client reference), scaled to fit the section */
    const fit = () => {
      const s = Math.min(el.clientWidth / 1368, el.clientHeight / 703);
      el.style.setProperty("--wk6-s", String(s));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  const card = (side) => ([src, alt], i) => (
    <div key={src} className={`wk6_card wk6_card--${side}${i + 1}`}>
      <div className="wk6_q">
        <img src={src} loading="lazy" alt={alt} width="800" height="600" />
      </div>
    </div>
  );

  return (
    <section id="work" ref={ref} aria-label="Selected work" className="wk6">
      <div className="wk6_stage">
      <span className="wk6_arc wk6_arc--l" aria-hidden="true" />
      <span className="wk6_arc wk6_arc--r" aria-hidden="true" />
      <div className="wk6_title">
        <h2 className="wk6_heading" aria-label="20+ projects, one promise">
          <span className="wk6_hl" aria-hidden="true">20+</span>
          <span className="wk6_hl" aria-hidden="true">projects,</span>
          <span className="wk6_hl" aria-hidden="true">one promise.</span>
        </h2>
        <span className="wk6_rule" aria-hidden="true" />
        <p className="wk6_sub">Luxury isn’t just lived — it’s felt.</p>
      </div>
      {LEFT.map(card("l"))}
      {RIGHT.map(card("r"))}
      </div>
    </section>
  );
}
