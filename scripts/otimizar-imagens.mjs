// Converte as imagens usadas no site para WebP otimizado com nomes em slug.
// Uso: node scripts/otimizar-imagens.mjs
//
// - Fotos: largura máx. 1.600 px (1.200 px nos cards, que aparecem com no
//   máx. ~580 px de largura: nítidas até em tela retina), WebP com qualidade
//   85 (desce até 75 só se precisar para ficar em até 200 KB).
// - Gráficos/logos (com transparência ou texto): WebP sem perdas.
// - Gera src/imagens-manifest.json com largura/altura de cada arquivo
//   (usado para preencher width/height nas tags <img>).
// - Não apaga os originais.

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);
const IMG = path.resolve("public/images");
const MANIFEST = path.resolve("src/imagens-manifest.json");
const MAX_W = 1600;
const MAX_KB = 200;
const CARD_W = 1200;

// [origem, destino, tipo, largura máxima opcional]
const ARQUIVOS = [
  // Raiz
  // Pôster do banner fica como está: será substituído na Fase 4 (arquivos do marketing).
  // Logos do topo/rodapé são SVG (scripts/vetorizar-logos.mjs); o PNG abaixo é só para o og:image
  ["REDESIGN 3P ENERGIA COLORIDO.png", "logo-3p-colorido.png", "png", 1200], // og:image (redes sociais não leem WebP bem)
  ["FAVICON 3P.png", "favicon-3p.png", "png", 256],
  ["HOME QUEM SOMOS.png", "quem-somos-3p.webp", "graphic"],
  ["botao-comprido.png", "botao-comprido.webp", "graphic"],
  ["caixa-3p.png", "caixa-3p.webp", "graphic"],
  ["mapa do brasil.webp", "mapa-brasil.webp", "copy"], // já é WebP leve: só renomeia

  // Serviços
  ["servicos/FULL EPC-BOS-BOT.jpeg", "servicos/energia-solar.webp", "photo", CARD_W],
  ["servicos/BESS.webp", "servicos/bess-armazenamento-de-energia.webp", "photo", CARD_W],
  ["servicos/SERVIÇOS - SUBESTAÇÃO.webp", "servicos/subestacao.webp", "photo", CARD_W],
  ["servicos/O&M.jpg", "servicos/operacao-e-manutencao.webp", "photo", CARD_W],
  ["servicos/SERVIÇOS - LINHA DE TRANSMISSÃO.png", "servicos/linhas-de-transmissao.webp", "photo", CARD_W],
  // Provisória: não há foto de rede de distribuição (pedir ao marketing)
  ["servicos/ENGENHARIA DO PROPRIETARIO.jpeg", "servicos/redes-de-distribuicao.webp", "photo", CARD_W],

  // Portfólio EPC (nome = título do card)
  ["portfolio/epc/UFV PE II.png", "portfolio/epc/ufv-pe-ii.webp", "photo", CARD_W],
  ["portfolio/epc/Caatinga 1.jpg", "portfolio/epc/ufv-caatinga-i.webp", "photo", CARD_W],
  ["portfolio/epc/Caatinga II.jpg", "portfolio/epc/ufv-caatinga-ii.webp", "photo", CARD_W],
  ["portfolio/epc/UFV LEM (1).jpeg", "portfolio/epc/ufv-lem.webp", "photo", CARD_W],
  ["portfolio/epc/UFV CAMPESTRE.jpeg", "portfolio/epc/ufv-campestre.webp", "photo", CARD_W],
  ["portfolio/epc/UFV JOSÉ BONIFÁCIO.png", "portfolio/epc/ufv-jose-bonifacio.webp", "photo", CARD_W],
  ["portfolio/epc/UFV SANTA CRUZ DO SUL.jpg", "portfolio/epc/ufv-santa-cruz-do-sul.webp", "photo", CARD_W],
  ["portfolio/epc/UFV VENÂNCIO AIRES I.JPG", "portfolio/epc/ufv-venancio-aires-i.webp", "photo", CARD_W],
  ["portfolio/epc/UFV VENÂNCIO AIRES III.JPG", "portfolio/epc/ufv-venancio-aires-iii.webp", "photo", CARD_W],
  ["portfolio/epc/ALTO DO PARANÁ.jpeg", "portfolio/epc/ufv-alto-parana.webp", "photo", CARD_W],
  ["portfolio/epc/MONDAÍ.jpeg", "portfolio/epc/ufv-mondai.webp", "photo", CARD_W],
  ["portfolio/epc/GUAIBA (8).jpeg", "portfolio/epc/ufv-guaiba.webp", "photo", CARD_W],
  ["portfolio/epc/UFRB.jpeg", "portfolio/epc/ufv-ufrb-cruz-das-almas.webp", "photo", CARD_W],
  ["portfolio/epc/UFV JUAZEIRO.jpg", "portfolio/epc/ufv-juazeiro.webp", "photo", CARD_W],
  ["portfolio/epc/UFV HORIZONTE.jpg", "portfolio/epc/ufv-horizonte.webp", "photo", CARD_W],
  ["portfolio/epc/UFV FRANCISCO SANTOS.JPG", "portfolio/epc/ufv-francisco-santos.webp", "photo", CARD_W],
  ["portfolio/epc/UFV TEOFILANDIA.jpeg", "portfolio/epc/ufv-teofilandia.webp", "photo", CARD_W],
  ["portfolio/epc/SOBRADINHO.jpg", "portfolio/epc/ufv-sobradinho.webp", "photo", CARD_W],
  ["portfolio/epc/UFV Petrolina.jpg", "portfolio/epc/ufv-petrolina.webp", "photo", CARD_W],
  ["portfolio/epc/JAGUARIBE I E II.jpeg", "portfolio/epc/ufv-jaguaribe.webp", "photo", CARD_W],
  ["portfolio/epc/SURUBIM.jpeg", "portfolio/epc/ufv-surubim.webp", "photo", CARD_W],
  ["portfolio/epc/CARACARÁ.png", "portfolio/epc/ufv-caracara.webp", "photo", CARD_W],
  ["portfolio/epc/CAATINGA VI.jpeg", "portfolio/epc/ufv-caatinga-vi.webp", "photo", CARD_W],
  ["portfolio/epc/CAATINGA 7.jpeg", "portfolio/epc/ufv-caatinga-vii.webp", "photo", CARD_W],
  ["portfolio/epc/Lem.jpeg", "portfolio/epc/ufv-lem-2.webp", "photo", CARD_W],

  // Portfólio Varejo
  ["portfolio/diversos/p2.png", "portfolio/diversos/comerciais.webp", "photo", CARD_W],
  ["portfolio/diversos/p3.png", "portfolio/diversos/residencial.webp", "photo", CARD_W],
  ["portfolio/diversos/p4.png", "portfolio/diversos/colegios-e-escolas.webp", "photo", CARD_W],
  ["portfolio/diversos/p5.png", "portfolio/diversos/hospitais-e-clinicas.webp", "photo", CARD_W],
  ["portfolio/diversos/p7.png", "portfolio/diversos/condominios.webp", "photo", CARD_W],
  ["portfolio/diversos/p8.png", "portfolio/diversos/obras-sociais-irma-dulce.webp", "photo", CARD_W],
  ["portfolio/diversos/p10.png", "portfolio/diversos/industrial.webp", "photo", CARD_W],

  // Logos de clientes (nomes numéricos já são minúsculos e sem acento)
  ...Array.from({ length: 35 }, (_, i) => [`clientes/${i + 1}.png`, `clientes/${i + 1}.webp`, "graphic"]),
];

// Diferença média entre original e convertido (PSNR em dB; acima de ~40 dB é
// visualmente idêntico, acima de ~35 dB a diferença é imperceptível em tela).
async function psnr(origPath, outBuf, w, h) {
  const flat = (input) =>
    sharp(input, { limitInputPixels: false })
      .resize(w, h, { fit: "fill" })
      .flatten({ background: "#ffffff" })
      .removeAlpha()
      .raw()
      .toBuffer();
  const [a, b] = await Promise.all([flat(origPath), flat(outBuf)]);
  let se = 0;
  for (let i = 0; i < a.length; i++) se += (a[i] - b[i]) ** 2;
  const mse = se / a.length;
  return mse === 0 ? Infinity : 10 * Math.log10((255 * 255) / mse);
}

async function converter([src, dest, tipo, maxW = MAX_W]) {
  const origem = path.join(IMG, src);
  const destino = path.join(IMG, dest);
  const meta = await sharp(origem, { limitInputPixels: false }).metadata();
  const base = () =>
    sharp(origem, { limitInputPixels: false }).resize({ width: maxW, withoutEnlargement: true });

  let buf;
  let modo;
  if (tipo === "copy") {
    buf = fs.readFileSync(origem);
    modo = "cópia";
  } else if (tipo === "png") {
    buf = await base().png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
    modo = "png";
  } else if (tipo === "graphic") {
    buf = await base().webp({ lossless: true, effort: 6 }).toBuffer();
    modo = "sem perdas";
    if (buf.length > MAX_KB * 1024) {
      buf = await base().webp({ quality: 90, alphaQuality: 100, effort: 6 }).toBuffer();
      modo = "q90";
    }
  } else {
    for (const q of [85, 82, 78, 75]) {
      buf = await base().webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer();
      modo = `q${q}`;
      if (buf.length <= MAX_KB * 1024) break;
    }
  }

  const out = await sharp(buf).metadata();
  const db = await psnr(origem, buf, out.width, out.height);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, buf);

  return {
    dest,
    width: out.width,
    height: out.height,
    linha: [
      `${(fs.statSync(origem).size / 1024).toFixed(0).padStart(6)} KB → ${(buf.length / 1024).toFixed(0).padStart(4)} KB`,
      `${meta.width}x${meta.height} → ${out.width}x${out.height}`.padEnd(28),
      modo.padEnd(10),
      `${db === Infinity ? "∞" : db.toFixed(1)} dB`.padEnd(9),
      buf.length > MAX_KB * 1024 ? "ACIMA DE 200 KB " : "",
      dest,
    ].join("  "),
  };
}

const manifesto = {};
let antes = 0;
let depois = 0;
for (const item of ARQUIVOS) {
  const r = await converter(item);
  console.log(r.linha);
  manifesto["/images/" + r.dest] = { width: r.width, height: r.height };
  antes += fs.statSync(path.join(IMG, item[0])).size;
  depois += fs.statSync(path.join(IMG, r.dest)).size;
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifesto, null, 2) + "\n");
console.log(`\nTotal: ${(antes / 1e6).toFixed(1)} MB → ${(depois / 1e6).toFixed(1)} MB (${ARQUIVOS.length} arquivos)`);
