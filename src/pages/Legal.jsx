import { Fragment } from "react";
import { Link } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import { PRIVACY, TERMS } from "../data/legal";
import { PAGE_META } from "../seo/meta";

function Block({ block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if (block.list) {
    return (
      <ul>
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      {block.parts.map((part, i) => {
        if (typeof part === "string") return part;
        if (part.to) {
          return (
            <Link key={i} to={part.to}>
              {part.label}
            </Link>
          );
        }
        return (
          <a key={i} href={part.href}>
            {part.label}
          </a>
        );
      })}
    </p>
  );
}

const PAGES = {
  terms: {
    title: "Terms & Conditions",
    intro: "The terms that apply when you use the Ananda Homes website.",
    items: TERMS,
    meta: PAGE_META.terms,
  },
  privacy: {
    title: "Privacy Policy",
    intro: "How Ananda Homes collects, uses and protects your information.",
    items: PRIVACY,
    effective: "09-06-2025",
    meta: PAGE_META.privacy,
  },
};

/** Terms & Conditions / Privacy Policy (`kind` = "terms" | "privacy"). */
export default function Legal({ kind }) {
  const page = PAGES[kind];
  return (
    <InnerPage section={null} meta={page.meta}>
      <PageHero plain title={page.title} sub={page.intro} />
      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_prose ap_reveal">
            {page.items.map((s, i) => (
              <Fragment key={s.heading}>
                <h2>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
              </Fragment>
            ))}
            {page.effective ? (
              <p>
                <strong>Effective date:</strong> {page.effective}
              </p>
            ) : null}
            <p>
              Questions? Write to <a href="mailto:info@anandahomes.co.in">info@anandahomes.co.in</a>.
            </p>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
