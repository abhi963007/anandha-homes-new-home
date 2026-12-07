import { Fragment } from "react";
import { Link, useParams } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import Cta from "../components/Cta";
import { POSTS } from "../data/posts";
import { postMeta } from "../seo/meta";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const i = POSTS.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = POSTS[i];
  const older = POSTS[i + 1] || null;
  const newer = i > 0 ? POSTS[i - 1] : null;

  return (
    <InnerPage section="/blog" meta={postMeta(p)}>
      <PageHero small title={p.title} img={p.img} alt={p.alt} />
      <section className="ap_section">
        <div className="ap_container">
          <article className="ap_article ap_reveal">
            <p className="ap_post-date" style={{ textAlign: "center", marginBottom: "28px" }}>
              <time dateTime={p.iso}>{p.date}</time>
              {p.author ? ` · By ${p.author}` : ""}
            </p>
            {p.intro ? <p>{p.intro}</p> : null}
            {(p.sections || []).map((s) => (
              <Fragment key={s.heading}>
                <h2>{s.heading}</h2>
                <p>{s.text}</p>
              </Fragment>
            ))}
            {p.figures ? (
              <ul className="ap_figures">
                {p.figures.map((f) => (
                  <li key={f.label}>
                    <span>{f.label}</span>
                    <strong>{f.value}</strong>
                  </li>
                ))}
              </ul>
            ) : null}
            {p.closing ? <p>{p.closing}</p> : null}
            <p className="ap_note">
              Figures and projections are as published in the original Ananda Homes post and are indicative, not guarantees.
            </p>
          </article>
          <nav className="ap_pager" aria-label="More articles">
            {older ? (
              <Link to={`/blog/${older.slug}`}>
                <small>← Older</small>
                <span>{older.title}</span>
              </Link>
            ) : (
              <span></span>
            )}
            {newer ? (
              <Link to={`/blog/${newer.slug}`}>
                <small>Newer →</small>
                <span>{newer.title}</span>
              </Link>
            ) : (
              <span></span>
            )}
          </nav>
        </div>
      </section>
      <Cta
        title="Looking to buy in Manikonda?"
        text="Speak to our team about The Legacey, The Drizzle and our other communities."
        secondary={["View projects", "/projects"]}
      />
    </InnerPage>
  );
}
