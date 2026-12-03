import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./studio.css";
import { preloadPage, pageForPath } from "./pageLoader.js";
import App from "./App.jsx";

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

await preloadPage(pageForPath(window.location.pathname));
const root = document.getElementById("root");
const canonical = document.querySelector('link[rel="canonical"]');
const normalisePath = (path) => path.replace(/\/$/, "") || "/";
const pageMatches =
  canonical &&
  normalisePath(new URL(canonical.href).pathname) ===
    normalisePath(window.location.pathname);
if (root.dataset.rendered && pageMatches && !window.location.search)
  hydrateRoot(root, app);
else createRoot(root).render(app);
