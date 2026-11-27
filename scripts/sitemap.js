import fs from "node:fs";
import path from "node:path";
import { PAGES, SITE_URL } from "../src/seo.js";

// Gera dist/sitemap.xml a partir de src/seo.js ao final do build.
export function writeSitemap(outDir) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = Object.values(PAGES)
    .map(
      ({ path: p, priority }) =>
        `  <url>\n    <loc>${SITE_URL}${p}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(outDir, "sitemap.xml"), xml);
}
