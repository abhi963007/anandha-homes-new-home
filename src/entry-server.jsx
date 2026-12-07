import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { ssrState } from "./seo/head";

/** Renders one route to HTML and returns it with the SEO record the page registered while rendering. */
export function render(url) {
  ssrState.seo = null;
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
  return { html, seo: ssrState.seo };
}

export { allRoutes, buildLlms, buildRobots, buildSitemap } from "./seo/files";
export { headToString } from "./seo/head";
export { PAGE_META } from "./seo/meta";
