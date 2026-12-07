import { Link } from "react-router-dom";
import { projectHref } from "../data/projects";

export default function ProjectCard({ project: p }) {
  const external = Boolean(p.ext);
  const badge = "ap_badge" + (p.group === "ongoing" ? " ap_badge--live" : "");
  const inner = (
    <>
      <figure className="ap_pcard-media">
        <img src={`/images/${p.img}`} alt={p.alt} loading="lazy" />
        <span className={badge}>{p.status}</span>
      </figure>
      <div className="ap_pcard-body">
        <p className="ap_pcard-loc">{p.loc}</p>
        <h3 className="ap_pcard-title">{p.name}</h3>
        <p className="ap_pcard-meta">{p.meta}</p>
        <span className="ap_pcard-cta">{external ? "Visit project site ↗" : "View details →"}</span>
      </div>
    </>
  );
  return external ? (
    <a className="ap_pcard ap_reveal" data-group={p.group} href={projectHref(p)} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link className="ap_pcard ap_reveal" data-group={p.group} to={projectHref(p)}>
      {inner}
    </Link>
  );
}
