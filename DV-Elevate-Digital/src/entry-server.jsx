import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { SEOContext } from "./hooks/useSEO";
import App from "./App";
import { preloadPage, pageForPath } from "./pageLoader";
export async function render(path) {
  await preloadPage(pageForPath(path));
  const meta = {};
  const html = renderToString(
    <SEOContext.Provider value={meta}>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </SEOContext.Provider>,
  );
  return { html, meta };
}
