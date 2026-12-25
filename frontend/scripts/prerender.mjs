// Roda depois do `vite build`: gera o HTML pronto de cada página (título,
// canonical, dados estruturados e conteúdo), o 404.html, o sitemap.xml e o
// llms.txt. Assim Google, redes sociais e buscadores com IA leem o site sem
// precisar executar JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const buildDir = path.join(root, "build");
const ssrDir = path.join(root, ".ssr");

const site = await import(pathToFileURL(path.join(ssrDir, "entry-server.mjs")).href);
const template = await readFile(path.join(buildDir, "index.html"), "utf8");
const HEAD = "<!--seo-head-->";
const BODY = '<div id="root"></div>';
if (!template.includes(HEAD) || !template.includes(BODY)) {
  throw new Error("index.html sem os marcadores usados pelo prerender");
}

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const headFor = (route, { noindex: forceNoindex = false } = {}) => {
  const seo = site.getSeo(route);
  const noindex = forceNoindex || seo.noindex;
  const meta = (attribute, name, content) =>
    `<meta data-prerender ${attribute}="${name}" content="${escapeHtml(content)}">`;
  return [
    `<title data-prerender>${escapeHtml(seo.title)}</title>`,
    meta("name", "description", seo.description),
    meta("name", "robots", noindex ? "noindex, follow" : "index, follow, max-image-preview:large"),
    !forceNoindex && `<link data-prerender rel="canonical" href="${seo.canonical}">`,
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
    meta("property", "og:url", seo.canonical),
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", site.BUSINESS.name),
    meta("property", "og:locale", "pt_BR"),
    meta("property", "og:image", site.OG_IMAGE),
    meta("property", "og:image:alt", site.OG_IMAGE_ALT),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:type", "image/jpeg"),
    meta("name", "twitter:card", "summary_large_image"),
    !noindex &&
      `<script type="application/ld+json">${JSON.stringify(site.getJsonLd(route)).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
};

const page = (head, body) =>
  template.replace(HEAD, () => head).replace(BODY, () => `<div id="root">${body}</div>`);

for (const route of site.PRERENDER_PATHS) {
  const body = site.render(route);
  if (!body.includes("<h1")) throw new Error(`Página ${route} gerada sem <h1>`);
  const file = path.join(buildDir, route === "/" ? "index.html" : `${route.slice(1)}.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, page(headFor(route), body));
}

await writeFile(path.join(buildDir, "404.html"), page(headFor("/", { noindex: true }), ""));
await writeFile(path.join(buildDir, "sitemap.xml"), site.getSitemapXml());
await writeFile(path.join(buildDir, "llms.txt"), site.getLlmsTxt());
await rm(ssrDir, { recursive: true, force: true });

console.log(`Prerender: ${site.PRERENDER_PATHS.length} páginas, 404.html, sitemap.xml e llms.txt`);
