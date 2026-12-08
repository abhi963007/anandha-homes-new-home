import gsap, { ScrollTrigger } from "./gsap";

/* Webflow ease table (index -> GSAP ease) */
const EASES = [
  "none", "power1.in", "power1.out", "power1.inOut", "power2.in", "power2.out", "power2.inOut", "power3.in", "power3.out",
  "power3.inOut", "power4.in", "power4.out", "power4.inOut", "back.in", "back.out", "back.inOut", "bounce.in", "bounce.out",
  "bounce.inOut", "circ.in", "circ.out", "circ.inOut", "elastic.in", "elastic.out", "elastic.inOut", "expo.in", "expo.out",
  "expo.inOut", "sine.in", "sine.out", "sine.inOut",
];

/* Webflow breakpoints -> media queries */
const BREAKPOINTS = {
  main: "(min-width: 992px)",
  medium: "(max-width: 991px) and (min-width: 768px)",
  small: "(max-width: 767px) and (min-width: 479px)",
  tiny: "(max-width: 478px)",
};

const value = (v) => (typeof v === "string" && /^-?[\d.]+%$/.test(v) && true ? parseFloat(v) / 100 : v);
const cssProp = (key, v) => (key === "opacity" ? value(v) : v);

function resolveTargets(specs) {
  const out = [];
  specs.forEach((t) => {
    const sel = t.kind === "inst" ? `[data-wf-target*="${t.value}"]` : "." + t.value;
    document.querySelectorAll(sel).forEach((el) => out.push(el));
  });
  return out;
}

function buildTimeline(def, vars = {}) {
  const tl = gsap.timeline(vars);
  def.actions.forEach((a) => {
    const targets = resolveTargets(a.targets);
    if (!targets.length) return;
    const from = {};
    const to = {};
    Object.entries(a.props).forEach(([key, pair]) => {
      if (pair[0] !== null && pair[0] !== undefined) from[key] = cssProp(key, pair[0]);
      to[key] = cssProp(key, pair[1]);
    });
    const tween = { ...to, duration: a.timing.duration, ease: EASES[a.timing.ease] || "none" };
    if (a.timing.stagger) tween.stagger = { each: a.timing.stagger.each };
    if (Object.keys(from).length) tl.fromTo(targets, from, tween, a.timing.position);
    else tl.to(targets, tween, a.timing.position);
  });
  if (def.duration && tl.duration() < def.duration) tl.set({}, {}, def.duration);
  return tl;
}

/**
 * Replays Webflow IX3 interactions (load animations and scroll-scrubbed timelines) with GSAP.
 * Honours each interaction's reduced-motion and breakpoint rules. Returns a cleanup function.
 */
export function initInteractions(defs) {
  const mm = gsap.matchMedia();
  const ctxs = defs.map((def) => {
    const rm = def.conditions.find((c) => c.type === "prefers-reduced-motion");
    const bp = def.conditions.find((c) => c.type === "breakpoint");
    const skipped = new Set(bp ? bp.breakpoints : []);
    const allowed = Object.keys(BREAKPOINTS).filter((k) => !skipped.has(k));
    const build = () => {
      if (def.trigger.type === "load") {
        buildTimeline(def);
      } else {
        const t = def.trigger;
        const triggerEl = document.querySelector("." + t.target);
        if (!triggerEl) return;
        const tl = buildTimeline(def, { paused: true });
        ScrollTrigger.create({
          animation: tl,
          trigger: triggerEl,
          start: t.start,
          end: t.end,
          scrub: t.scrub,
          invalidateOnRefresh: true,
        });
      }
    };
    if (!allowed.length) return null;
    const motion = "(prefers-reduced-motion: no-preference)";
    mm.add(allowed.map((k) => `${BREAKPOINTS[k]} and ${motion}`).join(", "), build);
    if (rm && rm.behavior === "skip-to-end") {
      mm.add(allowed.map((k) => `${BREAKPOINTS[k]} and (prefers-reduced-motion: reduce)`).join(", "), () => {
        buildTimeline(def).progress(1);
      });
    }
    return def.id;
  });
  void ctxs;
  return () => mm.revert();
}
