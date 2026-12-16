import { useLayoutEffect, useRef } from "react";
import splashHtml from "../../assets/splash.html?raw";

/**
 * Brand splash shown on every full load / refresh of the home page (in-memory flag `window.__ahSplashDone`, which
 * is reset by a reload, so client-side navigation back to Home does not replay it).
 * The SVG intro is imperative (it rebuilds <text> glyphs and animates them frame by frame), so it is
 * mounted into a host element React never touches and removes itself when finished.
 */
export default function Splash() {
  const hostRef = useRef(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    const root = document.documentElement;
    const seen = window.__ahSplashDone === true;
    if (seen) {
      root.classList.remove("is-loading");
      root.classList.add("is-splash-skip");
    } else {
      root.classList.add("is-loading", "is-splash-playing");
    }
    window.__anandaSplashDone = false;

    /* Warm up everything the home page shows first (web fonts + hero poster) while the loader plays, so the page that
       appears when the loader fades is fully rendered: no font swap, no pop-in. */
    const warmUp = (() => {
      if (seen) return Promise.resolve();
      const jobs = ["400 20px Lora", "500 20px Lora", "italic 400 20px Lora", "500 20px Jost", "600 20px Jost"].map((f) =>
        document.fonts ? document.fonts.load(f).catch(() => {}) : Promise.resolve(),
      );
      jobs.push(
        new Promise((resolve) => {
          const img = new Image();
          img.onload = img.onerror = resolve;
          img.src = "/images/ananda-hero-intro-poster.webp";
        }),
      );
      jobs.push(document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve());
      return Promise.all(jobs);
    })();

    const stop = (() => {
      const root = document.documentElement;
      host.innerHTML = splashHtml;
      const splash = document.getElementById("splash");
      const skipped = window.__ahSplashDone === true;
      if (!splash || skipped) {
        if (splash) splash.remove();
        root.classList.remove("is-loading", "is-splash-playing");
        return undefined;
      }

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const $ = (id) => document.getElementById(id);
      const cl = (v) => Math.max(0, Math.min(1, v));
      const seg = (t, a, b) => cl((t - a) / (b - a));
      const out = (p) => 1 - (1 - p) ** 3;
      const io = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);
      const back = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2;
      let letters = [];
      let hm = [];
      let settled = false;
      let rafId = null;

      const finishSplash = (immediate) => {
        if (settled) return;
        settled = true;
        if (rafId) cancelAnimationFrame(rafId);
        window.clearTimeout(fallbackTimer);
        window.__ahSplashDone = true;

        const cleanupSplash = () => {
          if (splash && splash.parentNode) splash.remove();
          root.classList.remove("is-loading");
          document.body.style.overflow = "";
          if (typeof window.__anandaStartHeroText === "function") {
            window.__anandaStartHeroText();
          } else {
            root.classList.remove("is-splash-playing");
          }
          window.__anandaSplashDone = true;
        };

        if (immediate || reduced) {
          cleanupSplash();
        } else {
          splash.classList.add("is-fading");
          root.classList.remove("is-loading");
          document.body.style.overflow = "";
          if (typeof window.__anandaStartHeroText === "function") {
            window.setTimeout(() => window.__anandaStartHeroText(), 160);
          } else {
            root.classList.remove("is-splash-playing");
          }
          window.__anandaSplashDone = true;
          window.setTimeout(() => {
            if (splash && splash.parentNode) splash.remove();
          }, 560);
        }
      };

      const fallbackTimer = window.setTimeout(() => finishSplash(false), 8000);

      async function setup() {
        try {
          await Promise.race([
            Promise.all([
              document.fonts.load("600 20px AHJost"),
              document.fonts.load("500 20px AHJost"),
            ]),
            new Promise((r) => setTimeout(r, 1200)),
          ]);
        } catch (e) {}
        for (const [id, arr] of [
          ["name", letters],
          ["homes", hm],
        ]) {
          const t = $(id);
          if (!t) continue;
          const s = t.textContent;
          const pos = [...s].map((c, i) => [
            c,
            t.getStartPositionOfChar(i),
            id == "homes" ? 79 : i == 0 || i == s.length - 1 ? 200 : 156,
          ]);
          const g = document.createElementNS(t.namespaceURI, "g");
          for (const [c, p, f] of pos) {
            const e = document.createElementNS(t.namespaceURI, "text");
            e.textContent = c;
            e.setAttribute("x", p.x);
            e.setAttribute("y", p.y);
            e.setAttribute("font-size", f);
            e.setAttribute("font-weight", id == "homes" ? 500 : 600);
            g.appendChild(e);
            arr.push(e);
          }
          t.replaceWith(g);
        }
      }

      function render(t) {
        for (const [k, dir] of [
          ["g", -1],
          ["b", 1],
        ]) {
          const m = io(seg(t, 0.15, 1.35));
          const a = back(seg(t, 0.15, 1.35));
          const f = seg(t, 0.85, 1.45);
          const el = $("h" + k);
          const ln = $("o" + k);
          const tr = `translate(${dir * 190 * (1 - a)} ${110 * (1 - m)}) rotate(${dir * 32 * (1 - a)} ${440 + dir * 150} 10)`;
          if (el) {
            el.setAttribute("transform", tr);
            el.style.opacity = out(f);
          }
          if (ln) {
            ln.setAttribute("transform", tr);
            ln.style.strokeDashoffset = 1 - io(seg(t, 0.1, 1.05));
            ln.style.opacity = t < 0.1 ? 0 : 1 - seg(t, 1.35, 1.7);
          }
        }
        const s = seg(t, 1.28, 2.05);
        for (const id of ["r1", "r2"]) {
          const q = id == "r1" ? s : seg(t, 1.45, 2.25);
          const ring = $(id);
          if (ring) {
            ring.setAttribute("r", 8 + 150 * out(q));
            ring.style.opacity = q > 0 && q < 1 ? 0.8 * (1 - q) : 0;
          }
        }
        const lit = out(seg(t, 1.3, 2.2));
        if ($("glow")) {
          $("glow").style.opacity = lit * (0.85 + 0.15 * Math.sin(t * 2.6));
        }
        const bump = Math.sin(Math.PI * seg(t, 1.3, 1.75));
        if ($("roof")) {
          $("roof").setAttribute("transform", `translate(0 ${-9 * bump})`);
        }
        letters.forEach((e, i) => {
          const p = out(seg(t, 1.4 + i * 0.075, 1.95 + i * 0.075));
          e.style.opacity = p;
          e.setAttribute("transform", `translate(0 ${70 * (1 - p)})`);
        });
        hm.forEach((e, i) => {
          const p = out(seg(t, 2.05 + i * 0.04, 2.65 + i * 0.04));
          e.style.opacity = p;
          e.setAttribute(
            "transform",
            `translate(${(i - 2) * 34 * (1 - p)} 0)`,
          );
        });
        const l = io(seg(t, 2.35, 2.95));
        if ($("line")) {
          $("line").setAttribute("x", 440 - 440 * l);
          $("line").setAttribute("width", 880 * l);
        }
        const w = io(seg(t, 2.65, 3.35));
        if ($("wipe")) $("wipe").setAttribute("width", 880 * w);
        if ($("tag")) $("tag").style.opacity = out(seg(t, 2.65, 3.0));
        if ($("reg")) $("reg").style.opacity = seg(t, 2.5, 2.9);
        const sh = seg(t, 3.35, 4.25);
        if ($("shine")) $("shine").setAttribute("x", -300 + 1500 * io(sh));
        if ($("all")) $("all").style.opacity = 1 - io(seg(t, 4.65, 5.05));
      }

      setup().then(() => {
        if (settled) return;
        if (reduced) {
          render(4.4);
          splash.classList.remove("is-preparing");
          window.setTimeout(() => finishSplash(true), 900);
          return;
        }
        render(0);
        splash.classList.remove("is-preparing");
        let a;
        const step = (n) => {
          if (settled) return;
          a ??= n;
          const t = (n - a) / 1000;
          render(t);
          if (t < 4.75) {
            rafId = requestAnimationFrame(step);
          } else {
            /* hold the finished loader a moment longer if fonts / hero image are still arriving (max 2.5 s) */
            Promise.race([warmUp, new Promise((r) => window.setTimeout(r, 2500))]).then(() => finishSplash(false));
          }
        };
        rafId = requestAnimationFrame(step);
      });

      return () => {
        settled = true;
        window.clearTimeout(fallbackTimer);
        if (rafId) cancelAnimationFrame(rafId);
      };
    })();

    return () => {
      if (typeof stop === "function") stop();
      host.innerHTML = "";
      delete window.__anandaSplashDone;
      root.classList.remove("is-loading", "is-splash-playing", "is-splash-skip", "w-mod-ix3");
      document.body.style.overflow = "";
    };
  }, []);

  return <div ref={hostRef} />;
}
