/* eslint-disable no-undef */
const HERO_VIDEOS = typeof __HERO_VIDEOS__ !== "undefined" ? __HERO_VIDEOS__ : [];

/** Brand lockup style: Jost caps, first letter of each word larger (like the ANANDA wordmark). */
export function TitleLockup({ text }) {
  const words = text.toUpperCase().split(" ").filter(Boolean);
  return words.map((w, i) => (
    <span key={i}>
      <span className="ap_cap">{w[0]}</span>
      {w.slice(1)}
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}

/** Full-screen hero used by every inner page. `plain` = no photo (legal pages), `detail` = project page. */
export default function PageHero({ title, sub, img, alt, vslug, small, plain, detail, actions }) {
  const hasVideo = vslug && HERO_VIDEOS.includes(vslug);
  const cls = "ap_hero" + (plain ? " ap_hero--plain" : "") + (detail ? " ap_hero--detail" : "");
  return (
    <section className={cls}>
      {!plain && (
        <figure className="ap_hero-media">
          <img src={`/images/${img}`} alt={alt} fetchPriority="high" />
          {hasVideo && (
            <video className="ap_hero-video" autoPlay muted loop playsInline preload="metadata" poster={`/images/${img}`}>
              <source src={`/videos/hero-${vslug}.mp4`} type="video/mp4" />
            </video>
          )}
        </figure>
      )}
      <div className="ap_hero-inner">
        <h1 className={"ap_title" + (small ? " ap_title--sm" : title.length <= 9 ? " ap_title--short" : title.length <= 16 ? " ap_title--mid" : "")}>
          <TitleLockup text={title} />
        </h1>
        {sub ? <p className="ap_hero-sub">{sub}</p> : null}
        {actions}
      </div>
    </section>
  );
}
