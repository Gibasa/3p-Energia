import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { writeSitemap } from "./scripts/sitemap.js";
import { LEGACY_REDIRECTS } from "./src/seo.js";

export default defineConfig({
  plugins: [react()],
  // Build normal (Locaweb): "/". Prévia no GitHub Pages: "/3p-Energia/",
  // definido por scripts/build-ghpages.mjs.
  base: process.env.VITE_BASE || "/",
  ssgOptions: {
    entry: "src/main.jsx",
    // /portfolio/ -> dist/portfolio/index.html (servido direto pelo Apache)
    dirStyle: "nested",
    // Não usar script "async": o JS rodaria antes do <script> inline do fim da
    // página que define __VITE_REACT_SSG_HASH__ e o site quebraria ao buscar
    // static-loader-data-manifest-undefined.json.
    // URLs antigas não viram páginas: o .htaccess faz o 301
    includedRoutes: (paths) =>
      paths.filter((p) => !(("/" + p.replace(/^\//, "")) in LEGACY_REDIRECTS)),
    onFinished: (dir) => writeSitemap(dir),
  },
});
