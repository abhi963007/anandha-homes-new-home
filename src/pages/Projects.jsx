import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import Cta from "../components/Cta";
import ProjectCard from "../components/ProjectCard";
import { COMPLETED, ONGOING } from "../data/projects";
import { PAGE_META } from "../seo/meta";

const FILTERS = [
  ["all", "All projects"],
  ["ongoing", "Ongoing"],
  ["completed", "Completed & ready to move"],
];

export default function Projects() {
  const { hash } = useLocation();
  const fromHash = hash.replace("#", "");
  const [group, setGroup] = useState("all"); /* synced from the URL hash right after mount (keeps SSR and client markup identical) */

  /* menu links such as /projects#completed re-select the matching filter */
  useEffect(() => {
    setGroup(fromHash === "ongoing" || fromHash === "completed" ? fromHash : "all");
  }, [fromHash]);

  /* cards revealed by a filter change fade in immediately */
  useEffect(() => {
    document.querySelectorAll(".ap_pcard[data-group]:not([hidden])").forEach((c) => c.classList.add("is-in"));
  }, [group]);

  const select = (g) => {
    setGroup(g);
    window.history.replaceState(null, "", g === "all" ? window.location.pathname : "#" + g);
  };
  const show = (g) => group === "all" || group === g;

  return (
    <InnerPage section="/projects" meta={PAGE_META.projects}>
      <PageHero
        title="Projects"
        sub="Communities across Hyderabad"
        img="ananda-drizzle-lake-dusk.webp"
        alt="The Drizzle lake at dusk in Alkapoor Township"
        vslug="projects"
      />
      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_filters" role="group" aria-label="Filter projects">
            {FILTERS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={"ap_filter" + (group === key ? " is-active" : "")}
                data-filter={key}
                aria-pressed={group === key}
                onClick={() => select(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="ap_group-title" id="ongoing" data-group-title="ongoing" hidden={!show("ongoing")}>
            <h2>Ongoing projects</h2>
            <span>{ONGOING.length} communities</span>
          </div>
          <div className="ap_grid" data-group-grid="ongoing" hidden={!show("ongoing")}>
            {ONGOING.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>

          <div className="ap_group-title" id="completed" data-group-title="completed" hidden={!show("completed")}>
            <h2>Completed &amp; ready to move</h2>
            <span>{COMPLETED.length} communities</span>
          </div>
          <div className="ap_grid" data-group-grid="completed" hidden={!show("completed")}>
            {COMPLETED.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
      <Cta
        title="Can't decide? Visit with us."
        text="Schedule a site visit and our advisors will answer your questions on floor plans, amenities, pricing and home loans."
        primary={["Schedule a visit", "/contact"]}
      />
    </InnerPage>
  );
}
