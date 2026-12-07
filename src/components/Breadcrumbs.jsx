import { Link } from "react-router-dom";

/** Visible breadcrumb trail (mirrors the BreadcrumbList JSON-LD of the page). */
export default function Breadcrumbs({ items }) {
  if (!items || items.length < 2) return null;
  return (
    <nav className="ap_crumbbar" aria-label="Breadcrumb">
      <ol className="ap_crumbs ap_crumbs--page">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return last ? (
            <li key={it.path} aria-current="page">
              {it.name}
            </li>
          ) : (
            <li key={it.path}>
              <Link to={it.path}>{it.name}</Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
