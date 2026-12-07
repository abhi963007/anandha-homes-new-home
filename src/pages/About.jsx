import { Link } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import Cta from "../components/Cta";
import { PAGE_META } from "../seo/meta";

export default function About() {
  return (
    <InnerPage section="/about" meta={PAGE_META.about}>
      <PageHero
        title="About"
        sub="Crafting living excellence"
        img="ananda-legacey-hd-skyline.webp"
        alt="The Legacey skyline in Manikonda, Hyderabad"
        vslug="about"
      />
      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">
                Who we are
              </p>
              <h2 className="ap_h2">
                Seasoned engineers, evolving technology, enduring homes.
              </h2>
            </div>
            <p className="ap_lead">
              With more than 17 years of experience, Ananda Homes is committed to customer satisfaction, empowering its partners and delivering quality living across Hyderabad — from stand-alone residences in Alkapoor Township to premium gated high-rise communities.
            </p>
          </div>
          <div className="ap_metrics ap_reveal" role="list" aria-label="Key milestones">
            <div className="ap_metric" role="listitem">
              <span className="ap_metric-value">
                2,500+
              </span>
              <span className="ap_metric-label">
                Happy families
              </span>
            </div>
            <div className="ap_metric" role="listitem">
              <span className="ap_metric-value">
                20+
              </span>
              <span className="ap_metric-label">
                Completed projects
              </span>
            </div>
            <div className="ap_metric" role="listitem">
              <span className="ap_metric-value">
                18+
              </span>
              <span className="ap_metric-label">
                Years of legacy · Since 2007
              </span>
            </div>
            <div className="ap_metric" role="listitem">
              <span className="ap_metric-value">
                100%
              </span>
              <span className="ap_metric-label">
                TS-RERA compliant
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="ap_section ap_section--sand">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">
                What guides us
              </p>
              <h2 className="ap_h2">
                Vision, mission and the promise we keep.
              </h2>
            </div>
          </div>
          <div className="ap_cards">
            <article className="ap_card ap_reveal">
              <span className="ap_card-index">
                01 · Vision
              </span>
              <h3>
                Setting global standards
              </h3>
              <p>
                To set global standards in construction — creating state-of-the-art buildings and townships with the latest technology and the best industry practices.
              </p>
            </article>
            <article className="ap_card ap_reveal">
              <span className="ap_card-index">
                02 · Mission
              </span>
              <h3>
                Efficiency, professionalism, core values
              </h3>
              <p>
                To work with efficiency and professionalism, anchored in our core values, and to hold ourselves to benchmarks that rival the best in the industry.
              </p>
            </article>
            <article className="ap_card ap_reveal">
              <span className="ap_card-index">
                03 · Commitment
              </span>
              <h3>
                Excellence & enduring relationships
              </h3>
              <p>
                From design to execution, we stay customer-centric and invest in long-term relationships with our clients — long after the keys are handed over.
              </p>
            </article>
            <article className="ap_card ap_reveal">
              <span className="ap_card-index">
                04 · Experience
              </span>
              <h3>
                Elevating your home-buying journey
              </h3>
              <p>
                We study each customer's requirements closely so that our services and homes are tailored to the way you actually want to live.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">
                Featured community
              </p>
              <h2 className="ap_h2">
                The Drizzle — an address several notches higher.
              </h2>
            </div>
            <p className="ap_lead">
              A luxury high-rise community of lavish living, set beside a captive lake with open grounds for waterside park development.
            </p>
          </div>
          <dl className="ap_specs ap_reveal">
            <div className="ap_spec">
              <dt>
                Status
              </dt>
              <dd>
                Under construction
              </dd>
            </div>
            <div className="ap_spec">
              <dt>
                Area
              </dt>
              <dd>
                9.38 acres
              </dd>
            </div>
            <div className="ap_spec">
              <dt>
                Location
              </dt>
              <dd>
                Alkapoor Township Road No 30
              </dd>
            </div>
            <div className="ap_spec">
              <dt>
                Type
              </dt>
              <dd>
                Premium gated community
              </dd>
            </div>
          </dl>
          <div className="ap_hero-actions ap_reveal">
            <Link className="ap_btn" to="/projects/drizzle">
              Explore The Drizzle
              {" "}
              <span aria-hidden="true">
                →
              </span>
            </Link>
            {" "}
            <Link className="ap_btn ap_btn--ghost" to="/projects">
              All projects
            </Link>
          </div>
        </div>
      </section>
      <Cta
        title="Let's find the home that fits your life."
        text="Tell us what you are looking for — project, BHK type and budget — and our team will walk you through the options."
        secondary={["View projects", "/projects"]}
      />
    </InnerPage>
  );
}
