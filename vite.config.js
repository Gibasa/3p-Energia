import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { writeSitemap } from "./scripts/sitemap.js";
import { LEGACY_REDIRECTS } from "./src/seo.js";

export default defineConfig({
  plugins: [react()],
  base: "/",
  ssgOptions: {
    entry: "src/main.jsx",
    // /portfolio/ -> dist/portfolio/index.html (servido direto pelo Apache)
    dirStyle: "nested",
    script: "async",
    // URLs antigas não viram páginas: o .htaccess faz o 301
    includedRoutes: (paths) =>
      paths.filter((p) => !(("/" + p.replace(/^\//, "")) in LEGACY_REDIRECTS)),
    onFinished: (dir) => writeSitemap(dir),
  },
});
