import { Link } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import { PAGE_META } from "../seo/meta";

export default function NotFound() {
  return (
    <InnerPage section={null} meta={PAGE_META.notFound}>
      <PageHero plain title="Page not found" sub="The page you are looking for has moved or does not exist." />
      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_hero-actions">
            <Link to="/" className="ap_btn">
              Back to home <span aria-hidden="true">→</span>
            </Link>
            <Link to="/projects" className="ap_btn ap_btn--ghost">
              View projects
            </Link>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
