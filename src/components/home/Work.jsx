import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** "20+ projects, one promise" section: statement in the centre, six tilted project photos scattered around it (client reference).
 * Desktop is a 1356 x 763 stage; each photo is mapped onto its reference quad with a matrix3d (m), w x h = unwarped size. */
const CARDS = [
  { src: "/images/ananda-sky49-towers.webp", alt: "The Sky 49 full tower elevation", name: "The Sky 49", loc: "Tellapur", w: 210, h: 222, mr: "-2deg", z: 1.5, zo: "50% 18%", m: "matrix3d(1.09368,0.10928,0,0.000267238,-0.030423,0.992215,0,-0.000109816,0,0,1,0,197,89,0,1)" },
  { src: "/images/ananda-legacey-2.webp", alt: "The Legacy towers in Manikonda, Hyderabad", name: "The Legacy Towers", loc: "Manikonda", w: 335, h: 186, mr: "1.5deg", m: "matrix3d(1.16365,0.217573,0,0.000446768,-0.0207154,1.04246,0,-5.43711e-05,0,0,1,0,48.2,334.9,0,1)" },
  { src: "/images/ananda-drizzle-entrance.webp", alt: "The Drizzle entrance", name: "The Drizzle", loc: "Alkapoor Township", w: 276, h: 164, mr: "-1.5deg", m: "matrix3d(1.16274,0.187293,0,0.000354197,-0.0199148,0.984613,0,-8.3656e-05,0,0,1,0,209.3,559.1,0,1)" },
  { src: "/images/ananda-legacey-hd-gate.webp", alt: "The Legacy entrance gateway at dusk", name: "The Legacy Entrance", loc: "Manikonda", w: 366, h: 193, mr: "2deg", m: "matrix3d(0.587187,-0.0958266,0,-0.000333182,-0.01337,0.9316,0,-3.45267e-06,0,0,1,0,873,122,0,1)" },
  { src: "/images/ananda-legacey-hd-evening.webp", alt: "The Legacy clubhouse and towers at dusk in Manikonda", name: "The Legacy Clubhouse", loc: "Manikonda", w: 281, h: 184, z: 1.1, zo: "62% 50%", mr: "-1.5deg", m: "matrix3d(0.419389,-0.208298,0,-0.000437114,-0.0808542,0.900852,0,-6.16266e-05,0,0,1,0,1033,343.7,0,1)" },
  { src: "/images/ananda-sky49-2.webp", alt: "The Sky 49 landscaped courtyard at night", name: "The Sky 49 Courtyard", loc: "Tellapur", w: 326, h: 173, mr: "1.8deg", m: "matrix3d(0.743746,-0.116865,0,-0.000207886,-0.166339,0.878157,0,-0.000123576,0,0,1,0,865.4,542.9,0,1)" },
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
    /* the desktop layout is a fixed 1356 x 763 stage (the client reference), scaled to fit the section */
    const fit = () => {
      const s = Math.min(el.clientWidth / 1356, el.clientHeight / 763);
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
    <div key={c.src} className={`wk6_card wk6_card--${i + 1}`} style={{ "--w": `${c.w}px`, "--h": `${c.h}px`, "--m": c.m, "--mr": c.mr, "--d": i, "--z": c.z || 1, "--zo": c.zo || "50% 50%" }}>
      <button type="button" className="wk6_q" onClick={() => setOpen(i)} aria-label={`View larger: ${c.name}, ${c.loc}`} aria-haspopup="dialog">
        <img src={c.src} loading="lazy" alt={c.alt} width="800" height="600" />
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
      <div className="wk6_row">{CARDS.map(card)}</div>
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
