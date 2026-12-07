import { Link, useParams } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import Cta from "../components/Cta";
import ProjectCard from "../components/ProjectCard";
import { BY_SLUG, PROJECTS } from "../data/projects";
import { projectMeta } from "../seo/meta";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = BY_SLUG[slug];
  if (!p || p.ext) return <NotFound />;

  const idx = PROJECTS.findIndex((q) => q.slug === slug);
  const related = [];
  for (let step = 1; step < PROJECTS.length && related.length < 3; step++) {
    const q = PROJECTS[(idx + step) % PROJECTS.length];
    if (q.slug !== slug) related.push(q);
  }
  const enquire = `/contact?project=${encodeURIComponent(p.name)}`;
  const liveUrl = `https://anandahomes.co.in/${p.live}/`;
  const mapQuery = encodeURIComponent(p.addr);

  return (
    <InnerPage section="/projects" meta={projectMeta(p)}>
      <PageHero
        detail
        title={p.name}
        sub={`${p.status} · ${p.loc}`}
        img={p.img}
        alt={p.alt}
        vslug={slug}
        actions={
          <div className="ap_hero-actions">
            <Link to={enquire} className="ap_btn ap_btn--light">
              Enquire about {p.name} <span aria-hidden="true">→</span>
            </Link>
            {p.official ? (
              <a href={p.official} className="ap_btn ap_btn--ghost-light" target="_blank" rel="noopener noreferrer">
                Official site ↗
              </a>
            ) : null}
          </div>
        }
      />

      <section className="ap_section">
        <div className="ap_container">
          <dl className="ap_specs ap_reveal">
            <div className="ap_spec">
              <dt>Status</dt>
              <dd>{p.status}</dd>
            </div>
            <div className="ap_spec">
              <dt>Area</dt>
              <dd>{p.area}</dd>
            </div>
            <div className="ap_spec">
              <dt>Location</dt>
              <dd>{p.where}</dd>
            </div>
            <div className="ap_spec">
              <dt>Type</dt>
              <dd>{p.type}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="ap_section ap_section--tight">
        <div className="ap_container ap_two">
          <div className="ap_reveal">
            <p className="ap_eyebrow">Overview</p>
            <h2 className="ap_h2">About {p.name}</h2>
            <div style={{ marginTop: "22px" }}>
              {p.desc.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <aside className="ap_card ap_reveal">
            <span className="ap_card-index">Floor plans &amp; amenities</span>
            <h3>See the full project sheet</h3>
            <p>Floor plans and the amenities sheet for {p.name} are published on the original project page.</p>
            <div className="ap_hero-actions">
              <a href={liveUrl} className="ap_btn ap_btn--ghost" target="_blank" rel="noopener noreferrer">
                View on anandahomes.co.in ↗
              </a>
            </div>
          </aside>
        </div>
      </section>

      {p.gallery ? (
        <section className="ap_section ap_section--tight">
          <div className="ap_container">
            <div className="ap_head ap_reveal">
              <div>
                <p className="ap_eyebrow">Gallery</p>
                <h2 className="ap_h2">Life beside the lake.</h2>
              </div>
            </div>
            <div className="ap_gallery ap_reveal">
              {p.gallery.map((g) => (
                <figure key={g.img}>
                  <img src={`/images/${g.img}`} alt={g.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="ap_section ap_section--tight">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">Location</p>
              <h2 className="ap_h2">Find {p.name}.</h2>
            </div>
          </div>
          <div className="ap_map ap_reveal">
            <iframe
              title={`Map of ${p.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${mapQuery}&t=m&z=14&output=embed&iwloc=near`}
            ></iframe>
          </div>
        </div>
      </section>

      <section className="ap_section ap_section--sand">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">More from Ananda Homes</p>
              <h2 className="ap_h2">Other communities you may like.</h2>
            </div>
          </div>
          <div className="ap_grid">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={r} />
            ))}
          </div>
        </div>
      </section>

      <Cta
        title={`Interested in ${p.name}?`}
        text="Share your details and our team will get back with availability, pricing and a site-visit slot."
        primary={["Enquire now", enquire]}
        secondary={["All projects", "/projects"]}
      />
    </InnerPage>
  );
}
