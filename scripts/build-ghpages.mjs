// Build da prévia no GitHub Pages (https://gibasa.github.io/3p-Energia/).
// É o mesmo build de produção da Locaweb; só muda a pasta base do site,
// porque no GitHub Pages ele fica em /3p-Energia/ e não na raiz do domínio.
// Uso: npm run build:ghpages (ou npm run deploy:ghpages para publicar)
import { execSync } from "node:child_process";

execSync("npx vite-react-ssg build", {
  stdio: "inherit",
  env: { ...process.env, VITE_BASE: "/3p-Energia/" },
});
