import { Link } from "react-router-dom";

/** Closing call-to-action band shared by the inner pages. */
export default function Cta({ title, text, primary = ["Contact our team", "/contact"], secondary }) {
  return (
    <section className="ap_section ap_section--tight">
      <div className="ap_container ap_reveal">
        <div className="ap_cta">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="ap_cta-actions">
            <Link to={primary[1]} className="ap_btn ap_btn--light">
              {primary[0]} <span aria-hidden="true">→</span>
            </Link>
            {secondary ? (
              <Link to={secondary[1]} className="ap_btn ap_btn--ghost-light">
                {secondary[0]}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
