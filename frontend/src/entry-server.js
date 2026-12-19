// Entrada usada só no build (scripts/prerender.mjs) para gerar o HTML das páginas.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "./App";

export * from "./seo/siteSeo";

export const render = (path) =>
  renderToString(
    <StaticRouter location={path}>
      <AppContent />
    </StaticRouter>
  );
