// Conteúdo do Portfólio — textos e dados do PDF "Ajustes do site 3P Energia".
// Itens [AGUARDAR]: ver src/conteudo/aguardar.js. Dado ainda não informado = null ("—").

import { confirmado } from "../../../../conteudo/aguardar";

export const ABERTURA =
  "Desde 2016, a 3P Energia implanta projetos de energia para empresas, investidores e concessionárias em diferentes regiões do Brasil. O portfólio reúne usinas solares fotovoltaicas, sistemas de armazenamento de energia (BESS) e obras de alta tensão, como subestações e linhas de distribuição. Em cada empreendimento, a 3P atua do projeto executivo à construção civil, montagem eletromecânica e comissionamento.";

// Cases em destaque (foto + ficha). Sem foto ainda: imagem = null (card só com a ficha).
export const CASES = [
  {
    nome: "UFV Juazeiro",
    categoria: "Energia solar",
    local: "Juazeiro (BA), 2023/2024",
    dados: ["EPC BOS", "7.021 kWp", "11.900 módulos", "25 inversores de 200 kW", "tracker"],
    imagem: "/images/portfolio/epc/ufv-juazeiro.webp",
    alt: "Vista aérea da UFV Juazeiro, usina solar com tracker em Juazeiro (BA)",
  },
  {
    nome: "SE Areia Branca",
    categoria: "Subestação",
    local: "Lauro de Freitas (BA), 2026",
    dados: ["69 kV / 13,8-11,9 kV", "50 MVA", "16.000 m²", "em execução"],
    imagem: null,
  },
  {
    nome: "BESS + Carport Civil Towers",
    categoria: "BESS",
    local: "Salvador (BA), 2025",
    // PDF: não usar "108 kWp Potência Instalada" (108 kW é a potência da bateria). Potência do FV [AGUARDAR].
    dados: ["215 kWh / 108 kW", "Huawei LUNA2000-215", "60 módulos FV", "inversor 30 kW"],
    imagem: null,
  },
  {
    nome: "BESS + Rooftop Alameda Vert",
    categoria: "BESS",
    local: "Salvador (BA), 2026",
    dados: ["215 kWh / 108 kW", "Huawei LUNA2000-215", "34 módulos FV", "inversor 24 kW"],
    imagem: null,
  },
  {
    nome: "LD Irecê",
    categoria: "Linha de transmissão",
    local: "Irecê (BA), 2026",
    dados: ["69 kV", "postes de concreto"],
    imagem: null,
  },
  {
    nome: "UFV PE II",
    categoria: "Energia solar",
    local: "Petrolina (PE), 2020",
    dados: ["EPC BOS", "3.400 kWp", "9.720 módulos", "25 inversores de 100 kW", "tracker"],
    imagem: "/images/portfolio/epc/ufv-pe-ii.webp",
    alt: "Vista aérea da UFV PE II, usina solar com tracker em Petrolina (PE)",
  },
  {
    nome: "UFV Teofilândia",
    categoria: "Energia solar",
    local: "Teofilândia (BA), 2024",
    dados: ["EPC BOS", "2.626,56 kWp", "4.864 módulos", "10 inversores de 200 kW", "tracker"],
    imagem: "/images/portfolio/epc/ufv-teofilandia.webp",
    alt: "Vista aérea da UFV Teofilândia, usina solar com tracker em Teofilândia (BA)",
  },
  {
    nome: "UFV Aterro Bandeirantes",
    categoria: "Energia solar",
    local: "São Paulo (SP), 2026",
    dados: ["EPC BOS", "3,2 MWp", "4.480 módulos", "estrutura fixa", "em execução"],
    imagem: null,
  },
];

// "Ver outros cases": lista simples (PDF), já no HTML.
export const OUTROS = [
  { usina: "UFV Brasília", local: "Brasília (DF)", ano: "2024", potencia: "3.419,10 kWp" },
  {
    usina: "UFV Jaguaribe I e II",
    local: "Jaguaribe (CE)",
    ano: "2024",
    potencia: confirmado("potenciaJaguaribe") ? "6.804,00 kWp" : null,
  },
  { usina: "UFV Caatinga I", local: "Beberibe (CE)", ano: "2023", potencia: "3.366,18 kWp" },
  { usina: "UFV Caatinga II", local: "Cascavel (CE)", ano: "2023", potencia: "3.319,92 kWp" },
  { usina: "UFV Mondaí I", local: "Mondaí (SC)", ano: "2023", potencia: "1.404,20 kWp" },
  { usina: "UFV José Bonifácio I", local: "José Bonifácio (SP)", ano: "2022", potencia: "1.474,20 kWp" },
  { usina: "UFV Santa Cruz do Sul", local: "Santa Cruz do Sul (RS)", ano: "2022", potencia: "1.416,10 kWp" },
  { usina: "UFV Alto Paraná", local: "Alto Paraná (PR)", ano: "2022", potencia: "1.404,20 kWp" },
  { usina: "Otima BRT (rooftop)", local: "Salvador (BA)", ano: null, potencia: null },
  { usina: "Hospital da Mulher (rooftop)", local: "Recife (PE)", ano: null, potencia: null },
  // Usinas que já estavam no site: potência atual; local e ano [AGUARDAR]
  { usina: "UFV Sobradinho", local: null, ano: null, potencia: "3.939,8 kWp" },
  { usina: "UFV Petrolina", local: null, ano: null, potencia: "3.306,00 kWp" },
  { usina: "UFV Surubim", local: null, ano: null, potencia: "3.335,00 kWp" },
  { usina: "UFV Caracará", local: null, ano: null, potencia: "3.301,20 kWp" },
  { usina: "UFV Caatinga VI", local: null, ano: null, potencia: "3.219,00 kWp" },
  { usina: "UFV Caatinga VII", local: null, ano: null, potencia: "3.220,00 kWp" },
  // Duplicado removido: ficou o LEM de 2.999 kWp (o de 3.335 kWp repetia os dados de Surubim)
  { usina: "UFV LEM", local: null, ano: null, potencia: "2.999 kWp" },
  { usina: "UFV Campestre I e II", local: null, ano: null, potencia: "2.751 kWp" },
  { usina: "UFV Horizonte", local: null, ano: null, potencia: "2.702,70 kWp" },
  { usina: "UFV Francisco Santos I e II", local: null, ano: null, potencia: "2.644,8 kWp" },
  { usina: "UFV Venâncio Aires I", local: null, ano: null, potencia: "1.416,10 kWp" },
  { usina: "UFV Venâncio Aires III", local: null, ano: null, potencia: "1.416,10 kWp" },
  { usina: "UFV Guaíba I", local: null, ano: null, potencia: "840 kWp" },
  { usina: "UFV UFRB Cruz das Almas", local: null, ano: null, potencia: "486,72 kWp" },
];
