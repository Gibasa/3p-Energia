import manifest from "./imagens-manifest.json";

// width/height reais de uma imagem de /public/images (gerados por
// scripts/otimizar-imagens.mjs). Uso: <img src={url(src)} {...dims(src)} />
// Reservam o espaço da imagem antes de ela carregar (evita "pulos" no layout).
export function dims(src) {
  const m = manifest[src];
  return m ? { width: m.width, height: m.height } : {};
}

// Endereço de um arquivo de /public considerando a pasta base do build.
// No build normal (Locaweb) a base é "/" e nada muda; na prévia do GitHub
// Pages o site fica em /3p-Energia/ e o prefixo é adicionado.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (caminho) => BASE + caminho;
