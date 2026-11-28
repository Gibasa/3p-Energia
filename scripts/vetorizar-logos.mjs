// Vetoriza os logos PNG da 3P em SVG (uma camada por cor, traçada com potrace).
// Uso: node scripts/vetorizar-logos.mjs <pasta-de-saida>
//
// Cada pixel opaco é atribuído à cor mais próxima da paleta do logo; cada cor
// vira uma máscara preto/branco que o potrace transforma em <path>.

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import potrace from "potrace";

sharp.cache(false);
const SAIDA = path.resolve(process.argv[2] || "public/images");
const LARGURA = 6000; // resolução usada no traçado (o original tem ~15.000 px)

const LOGOS = [
  {
    origem: "public/images/3p logo branco e laranja.png",
    destino: "logo-3p-branco.svg",
    cores: ["#ffffff", "#bc7a1a"],
  },
  {
    origem: "public/images/REDESIGN 3P ENERGIA COLORIDO.png",
    destino: "logo-3p-colorido.svg",
    cores: ["#077161", "#bc7a1a"],
  },
];

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function tracar(png) {
  return new Promise((resolve, reject) => {
    const p = new potrace.Potrace({ turdSize: 4, optTolerance: 0.2, alphaMax: 1, threshold: 128 });
    p.loadImage(png, (err) => (err ? reject(err) : resolve(p)));
  });
}

for (const logo of LOGOS) {
  const { data, info } = await sharp(logo.origem, { limitInputPixels: false })
    .resize({ width: LARGURA })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const paleta = logo.cores.map(rgb);

  const paths = [];
  for (let c = 0; c < paleta.length; c++) {
    // Máscara: preto onde o pixel pertence a esta cor, branco no resto
    const mask = Buffer.alloc(width * height, 255);
    for (let i = 0; i < width * height; i++) {
      const a = data[i * 4 + 3];
      if (a < 128) continue;
      const px = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
      let melhor = 0;
      let dist = Infinity;
      paleta.forEach((cor, k) => {
        const d = (cor[0] - px[0]) ** 2 + (cor[1] - px[1]) ** 2 + (cor[2] - px[2]) ** 2;
        if (d < dist) [dist, melhor] = [d, k];
      });
      if (melhor === c) mask[i] = 0;
    }
    const png = await sharp(mask, { raw: { width, height, channels: 1 } }).png().toBuffer();
    const p = await tracar(png);
    paths.push(p.getPathTag(logo.cores[c]));
  }

  // width/height dão ao SVG um tamanho natural (como o PNG tinha); sem eles,
  // um <img> com CSS width/height "auto" fica com 0x0.
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="3P Energia">\n` +
    paths.join("\n") +
    `\n</svg>\n`;
  fs.mkdirSync(SAIDA, { recursive: true });
  fs.writeFileSync(path.join(SAIDA, logo.destino), svg);
  console.log(`${logo.destino}: ${(svg.length / 1024).toFixed(0)} KB, viewBox ${width}x${height}`);
}
