import manifest from "./imagens-manifest.json";

// width/height reais de uma imagem de /public/images (gerados por
// scripts/otimizar-imagens.mjs). Uso: <img src={src} {...dims(src)} />
// Reservam o espaço da imagem antes de ela carregar (evita "pulos" no layout).
export function dims(src) {
  const m = manifest[src];
  return m ? { width: m.width, height: m.height } : {};
}
