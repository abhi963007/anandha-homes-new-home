import { PROJECT_HIGHLIGHTS } from "../../data/projectHighlights";

/** Section 4: detailed highlight block for each ongoing project. Content lives in data/projectHighlights.js. */
export default function ProjectHighlights() {
  return (
    <section id="project-highlights" className="phl" aria-labelledby="phl-title">
      <div className="phl_header">
        <span className="news_eyebrow">Ongoing projects</span>
        <h2 id="phl-title" className="news_heading">
          Project Highlights
        </h2>
      </div>
      <div className="phl_list">
        {PROJECT_HIGHLIGHTS.map((p) => {
          const [main, ...small] = p.images;
          return (
            <article key={p.id} className="phl_item" aria-labelledby={`phl-${p.id}`}>
              <div className="phl_media">
                <img src={main.src} alt={main.alt} loading="lazy" className="phl_photo phl_photo--main" />
                {small.slice(0, 2).map((img) => (
                  <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="phl_photo" />
                ))}
              </div>
              <div className="phl_body">
                <p className="phl_meta">
                  {p.location} · {p.status}
                </p>
                <h3 id={`phl-${p.id}`} className="phl_name">
                  {p.name}
                </h3>
                <p className="phl_intro">{p.intro}</p>
                <dl className="phl_stats">
                  {p.stats.map((s) => (
                    <div key={s.label} className="phl_stat">
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="phl_points">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <a href={p.cta.url} target="_blank" rel="noopener noreferrer" className="phl_cta">
                  <span>{p.cta.label}</span> <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
