import { useRef, useState } from "react";
import { TESTIMONIALS } from "../../data/testimonials";

/** One video card. The player loads only after a click, so the page stays fast. */
function VideoCard({ item }) {
  const [playing, setPlaying] = useState(false);
  const ready = Boolean(item.youtube || item.video);
  const poster = item.poster || (item.youtube ? `https://i.ytimg.com/vi/${item.youtube}/hqdefault.jpg` : "");
  const title = item.name ? `${item.name}, ${item.project}` : item.project;

  return (
    <li className="tst_card">
      <div className="tst_frame">
        {playing && item.youtube && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`}
            title={`Client testimonial: ${title}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        )}
        {playing && item.video && <video src={item.video} poster={poster} controls autoPlay playsInline />}
        {!playing && (
          <>
            {poster && <img src={poster} alt="" loading="lazy" />}
            {ready ? (
              <button type="button" className="tst_play" onClick={() => setPlaying(true)} aria-label={`Play testimonial: ${title}`}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5z" />
                </svg>
              </button>
            ) : (
              <span className="tst_soon">Video coming soon</span>
            )}
          </>
        )}
      </div>
      <p className="tst_name">{item.name || item.project}</p>
      {item.name && <p className="tst_project">{item.project}</p>}
    </li>
  );
}

/** Section 5: client testimonial videos. Content lives in data/testimonials.js. */
export default function Testimonials() {
  const trackRef = useRef(null);
  const move = (dir) => {
    const track = trackRef.current;
    const card = track.querySelector(".tst_card");
    track.scrollBy({ left: dir * (card.getBoundingClientRect().width + 28), behavior: "smooth" });
  };

  return (
    <section id="testimonials" className="tst" aria-labelledby="tst-title">
      <div className="tst_inner">
        <div className="tst_header">
          <span className="news_eyebrow">Client stories</span>
          <h2 id="tst-title" className="news_heading tst_title">
            <span className="home_hero-sr">Client Testimonials: </span>
            Hear from the families who chose Ananda Homes.
          </h2>
        </div>
        <ul className="tst_track" ref={trackRef}>
          {TESTIMONIALS.map((item) => (
            <VideoCard key={item.id || item.youtube || item.video} item={item} />
          ))}
        </ul>
        {TESTIMONIALS.length > 3 && (
          <div className="tst_controls">
            <button type="button" className="news_arrow" aria-label="Previous testimonials" onClick={() => move(-1)}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" className="news_arrow" aria-label="Next testimonials" onClick={() => move(1)}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
