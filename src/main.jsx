import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/webflow.shared.css";
import App from "./App";

const root = document.getElementById("root");
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

/* Pages are prerendered at build time; hydrate them, or render from scratch (dev server / unknown URLs). */
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
