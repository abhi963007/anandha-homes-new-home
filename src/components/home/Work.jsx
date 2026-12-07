import { useEffect } from "react";
import gsap from "../../lib/gsap";

const WORK_PROJECTS = [
  {
    name: "The Legacey",
    meta: "Manikonda, Hyderabad / 18.1 Acres / G+22",
    url: "https://thelegacey.com/",
    cta: "Visit The Legacey",
  },
  {
    name: "The Drizzle",
    meta: "Alkapoor Township · Manikonda / 9.38 Acres / Lakeside Living",
    url: "https://thedrizzle.in/",
    cta: "Visit The Drizzle",
  },
  {
    name: "The Sky 49",
    meta: "Osman Nagar, Tellapur / G+49 Floors / 3 & 4 BHK",
    url: "https://thesky49tellapur.com/",
    cta: "Visit The Sky 49",
  },
];

export default function Work() {
  /* pinned stack of project photos that wipe over each other while scrolling */
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const workAfter = document.querySelector(".home_work-after");
      const workCaption = document.querySelector(".home_work-caption");
      const drizzleLayer = document.querySelector(".home_work-layer--drizzle");
      const skyLayer = document.querySelector(".home_work-layer--sky49");
      if (!(workAfter && workCaption && drizzleLayer && skyLayer)) return;

      const baseVideo = document.querySelector(".home_work-base-video");
      const drizzleImg = drizzleLayer.querySelector("img");
      const skyImg = skyLayer.querySelector("img");
      const workName = workCaption.querySelector(".home_work-name");
      const workMeta = workCaption.querySelector(".home_work-meta");
      const workCta = workCaption.querySelector(".home_work-cta");
      const workCtaText = workCta ? workCta.querySelector("span") : null;

      let workActiveIdx = 0;
      const setWorkCaption = (idx, animate = true) => {
        if (idx === workActiveIdx) return;
        workActiveIdx = idx;
        const proj = WORK_PROJECTS[idx];
        if (!proj) return;
        if (workName) workName.textContent = proj.name;
        if (workMeta) workMeta.textContent = proj.meta;
        if (workCta) workCta.href = proj.url;
        if (workCtaText) workCtaText.textContent = proj.cta;
        if (animate) {
          gsap.fromTo(workCaption, { y: 12 }, { y: 0, duration: 0.34, ease: "power2.out", overwrite: "auto" });
        }
      };

      const workStackTl = gsap.timeline({
        scrollTrigger: {
          trigger: workAfter,
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const targetIdx = p < 0.18 ? 0 : p < 0.68 ? 1 : 2;
            setWorkCaption(targetIdx, p > 0.02);
          },
        },
      });

      workStackTl.fromTo(
        drizzleLayer,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.38, ease: "none" },
        0,
      );
      if (drizzleImg) {
        workStackTl.fromTo(drizzleImg, { scale: 1.08 }, { scale: 1, duration: 0.42, ease: "power1.out" }, 0);
      }
      if (baseVideo) {
        workStackTl.to(baseVideo, { filter: "brightness(0.75)", duration: 0.38, ease: "none" }, 0);
      }
      workStackTl.fromTo(
        skyLayer,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.38, ease: "none" },
        0.5,
      );
      if (skyImg) {
        workStackTl.fromTo(skyImg, { scale: 1.08 }, { scale: 1, duration: 0.42, ease: "power1.out" }, 0.5);
      }
      if (drizzleImg) {
        workStackTl.to(drizzleImg, { filter: "brightness(0.75)", duration: 0.38, ease: "none" }, 0.5);
      }
      workStackTl.to({}, { duration: 0.12 }, 0.88);
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="work" aria-label="Selected work" className="home_work-section">
        <div className="home_work" aria-hidden="true">
        </div>
        <div className="home_work-after" aria-hidden="true">
        </div>
        <div className="home_work-stick">
          <div className="home_work-title">
            <h2 className="home_work-heading">
              Twenty-plus projects, one promise
            </h2>
            <p className="home_work-sub">
              Luxury isn’t just lived — it’s felt.
            </p>
          </div>
          <div data-x="-.40" data-r="-7" data-y="-.20" data-wf-target={"[[[\"6b034c4a9157c78bef93d055\",\"710471b5-2de7-e119-38e7-c4d36c24b97b\"],[]]]"} className="home_card-side home_card-pos-1">
            <img src="/images/ananda-sky49-towers.webp" loading="lazy" alt="The Sky 49 ultra-luxury high-rise towers" className="home_img" />
          </div>
          <div data-x=".31" data-r="5" data-y="-.29" data-wf-target={"[[[\"6b034c4a9157c78bef93d055\",\"710471b5-2de7-e119-38e7-c4d36c24b97e\"],[]]]"} className="home_card-side home_card-pos-2">
            <img src="/images/ananda-legacey-hd-gate.webp" loading="lazy" alt="The Legacey luxury residences by Ananda Homes" className="home_img" />
          </div>
          <div data-x=".36" data-r="8" data-y=".05" data-wf-target={"[[[\"6b034c4a9157c78bef93d055\",\"710471b5-2de7-e119-38e7-c4d36c24b981\"],[]]]"} className="home_card-side home_card-pos-3">
            <img src="/images/ananda-legacey-hd-skyline.webp" loading="lazy" alt="The Legacey residential community in Manikonda" className="home_img" />
          </div>
          <div data-x="-.42" data-r="6" data-y=".27" data-wf-target={"[[[\"6b034c4a9157c78bef93d055\",\"710471b5-2de7-e119-38e7-c4d36c24b984\"],[]]]"} className="home_card-side home_card-pos-4">
            <img src="/images/ananda-drizzle-entrance.webp" loading="lazy" alt="The Drizzle entrance in Narsingi" className="home_img" />
          </div>
          <div data-x=".20" data-r="-5" data-y=".32" data-wf-target={"[[[\"6b034c4a9157c78bef93d055\",\"710471b5-2de7-e119-38e7-c4d36c24b987\"],[]]]"} className="home_card-side home_card-pos-5">
            <img src="/images/ananda-sky49-2.webp" loading="lazy" alt="The Sky 49 architectural elevation" className="home_img" />
          </div>
          <div className="home_card-main">
            <video className="home_img home_work-base-video" autoPlay muted loop playsInline preload="metadata" poster="/images/ananda-legacey-3.webp" aria-label="Drone flying between modern Ananda Homes buildings">
              <source src="/videos/ananda-drone.mp4" type="video/mp4" />
            </video>
            <div className="home_work-layer home_work-layer--drizzle" aria-hidden="true">
              <img src="/images/ananda-drizzle-lake-day.webp" loading="lazy" alt="" className="home_img" style={{ objectPosition: "50% 45%" }} />
            </div>
            <div className="home_work-layer home_work-layer--sky49" aria-hidden="true">
              <img src="/images/ananda-sky49-5.webp" loading="lazy" alt="" className="home_img" style={{ objectPosition: "50% 25%" }} />
            </div>
            <div aria-hidden="true" className="home_card-shade">
            </div>
          </div>
          <div className="home_work-caption">
            <div>
              <p className="label">
                Featured project
              </p>
              <h3 className="home_work-name">
                The Legacey
              </h3>
            </div>
            <div className="home_work-actions">
              <p className="label home_work-meta">
                Manikonda, Hyderabad / 18.1 Acres / G+22
              </p>
              <a href="https://thelegacey.com/" target="_blank" rel="noopener noreferrer" className="home_work-cta">
                <span>
                  Visit The Legacey
                </span>
                {" "}
                <span aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
