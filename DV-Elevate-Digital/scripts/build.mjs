import { build } from "vite";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { paths } from "../src/data/paths.js";
const base = "https://www.dvelevateddigital.online";
const escape = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const dist = resolve("dist");
await build();
const temp = await mkdtemp(resolve(".render-"));
try {
  await build({
    publicDir: false,
    build: {
      ssr: "src/entry-server.jsx",
      outDir: temp,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "render.mjs" } },
    },
  });
  const { render } = await import(pathToFileURL(join(temp, "render.mjs")));
  const template = await readFile(join(dist, "index.html"), "utf8");
  for (const path of [...paths, "/404"]) {
    const { html, meta } = await render(path);
    if (!meta.title || !meta.description || !html.includes("<h1"))
      throw Error(`Incomplete page: ${path}`);
    const img = base + (meta.image || "/images/brand/logo.png");
    let page = template
      .replace(
        /<title>.*?<\/title>/s,
        () => `<title>${escape(meta.title)}</title>`,
      )
      .replace(
        /(<link rel="canonical" href=")[^"]*/,
        () => `<link rel="canonical" href="${base + path}`,
      )
      .replace(
        '<div id="root"></div>',
        () => `<div id="root" data-rendered="true">${html}</div>`,
      );
    for (const [key, value] of Object.entries({
      description: meta.description,
      "og:title": meta.title,
      "og:description": meta.description,
      "og:url": base + path,
      "og:image": img,
    })) {
      page = page.replace(
        new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`),
        (_, prefix) => prefix + escape(value),
      );
    }
    if (path === "/404")
      page = page.replace(
        "</head>",
        '<meta name="robots" content="noindex"/></head>',
      );
    const dir = join(dist, path.slice(1));
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "index.html"), page);
    if (path === "/404") await writeFile(join(dist, "404.html"), page);
  }
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join("\n") +
    "\n</urlset>\n";
  await writeFile(join(dist, "sitemap.xml"), xml);
  console.log(`Pre-rendered ${paths.length} public routes and the 404 page.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
