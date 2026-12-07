import { Link } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import Cta from "../components/Cta";
import { POSTS } from "../data/posts";
import { PAGE_META } from "../seo/meta";

export default function Blog() {
  return (
    <InnerPage section="/blog" meta={PAGE_META.blog}>
      <PageHero
        title="Blogs"
        sub="Notes on Manikonda & Hyderabad living"
        img="ananda-legacey-hd-evening.webp"
        alt="The Legacey community at dusk"
        vslug="blog"
      />
      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_posts">
            {POSTS.map((p) => (
              <Link key={p.slug} className="ap_post ap_reveal" to={`/blog/${p.slug}`}>
                <figure className="ap_pcard-media">
                  <img src={`/images/${p.img}`} alt={p.alt} loading="lazy" />
                </figure>
                <div className="ap_post-body">
                  <p className="ap_post-date">
                    <time dateTime={p.iso}>{p.date}</time>
                  </p>
                  <h2 className="ap_post-title">{p.title}</h2>
                  <p className="ap_post-excerpt">{p.excerpt}</p>
                  <span className="ap_pcard-cta">Read article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Cta
        title="Have a question about the market?"
        text="Our advisors can walk you through current prices, rentals and project availability."
        secondary={["View projects", "/projects"]}
      />
    </InnerPage>
  );
}
