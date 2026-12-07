import { Fragment } from "react";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import Cta from "../components/Cta";
import { FAQS } from "../data/faq";
import { PAGE_META } from "../seo/meta";

/** Answer-first FAQ (also published as FAQPage structured data for search and AI assistants). */
export default function Faq() {
  return (
    <InnerPage section={null} meta={PAGE_META.faq}>
      <PageHero plain title="FAQ" sub="Answers about Ananda Homes, our projects and how to visit" />
      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_prose ap_reveal">
            {FAQS.map((f) => (
              <Fragment key={f.q}>
                <h2>{f.q}</h2>
                <p>{f.a}</p>
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <Cta
        title="Still have a question?"
        text="Our team is happy to help with project details, availability and site visits."
        secondary={["View projects", "/projects"]}
      />
    </InnerPage>
  );
}
