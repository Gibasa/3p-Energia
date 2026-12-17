// Conteúdo do Portfólio — textos do docx R10.
// Dados que aguardam confirmação: src/conteudo/aguardar.js.

import { confirmado } from "../../../../conteudo/aguardar";

export const ABERTURA =
  "Com experiência em obras de diferentes portes, a 3P Energia responde pelo projeto executivo, pela construção e pelo comissionamento de instalações elétricas em várias regiões do país. São mais de 150 MWp instalados em usinas solares, mais de 150 MVA em obras de subestações e mais de 1 MWh de capacidade de armazenamento em baterias.";

// "Projetos por segmento": segmentos (H3) e fichas (H4), cada ficha com id
// próprio para links diretos (/portfolio/#ufv-juazeiro). Sem foto: imagem null.
export const SEGMENTOS = [
  {
    titulo: "Geração solar",
    projetos: [
      {
        id: "ufv-juazeiro",
        nome: "UFV Juazeiro",
        ficha: "Energia solar. Juazeiro (BA), 2023 e 2024. Usina de 7.021 kWp, com 11.900 módulos, 25 inversores de 200 kW e rastreadores solares. Execução em EPC BOS.",
        imagem: "/images/portfolio/epc/ufv-juazeiro.webp",
        alt: "Fileiras de módulos solares da UFV Juazeiro, na Bahia",
      },
      {
        id: "ufv-pe-ii",
        nome: "UFV PE II",
        ficha: "Energia solar. Petrolina (PE), 2020. Usina de 3,4 MWp com 9.720 módulos, 25 inversores de 100 kW e rastreadores solares. Execução em EPC BOS.",
        imagem: "/images/portfolio/epc/ufv-pe-ii.webp",
        alt: "Vista aérea da UFV PE II, usina solar com rastreadores em Petrolina (PE)",
      },
      {
        id: "ufv-teofilandia",
        nome: "UFV Teofilândia",
        ficha: "Energia solar. Teofilândia (BA), 2024. Usina de 2.626,56 kWp com 4.864 módulos, dez inversores de 200 kW e rastreadores solares. Execução em EPC BOS.",
        imagem: "/images/portfolio/epc/ufv-teofilandia.webp",
        alt: "Vista aérea da UFV Teofilândia, usina solar com rastreadores em Teofilândia (BA)",
      },
      {
        id: "ufv-aterro-bandeirantes",
        nome: "UFV Aterro Bandeirantes",
        ficha: confirmado("potenciaAterro")
          ? "Energia solar. São Paulo (SP), 2026. Usina de 3,2 MWp com 4.480 módulos em estruturas fixas. Execução em EPC BOS."
          : "Energia solar. São Paulo (SP), 2026. Usina com 4.480 módulos em estruturas fixas. Execução em EPC BOS.",
        imagem: null,
      },
    ],
  },
  {
    titulo: "Alta tensão",
    projetos: [
      {
        id: "se-areia-branca",
        nome: "SE Areia Branca",
        ficha: "Subestação. Lauro de Freitas (BA), 2026. Capacidade de transformação de 50 MVA, tensão de entrada de 69 kV e área de 16 mil m².",
        imagem: null,
      },
      {
        id: "ld-irece",
        nome: confirmado("linhaIrece") ? "Linha de 69 kV em Irecê" : "Linha em Irecê",
        ficha: confirmado("linhaIrece")
          ? "Alta tensão. Irecê (BA), 2026. Linha aérea implantada com postes de concreto."
          : "Irecê (BA), 2026. Linha aérea implantada com postes de concreto.",
        imagem: null,
      },
    ],
  },
  {
    titulo: "Armazenamento de Energia em baterias",
    projetos: [
      {
        id: "bess-civil-towers",
        nome: "BESS Civil Towers",
        ficha: confirmado("potenciaBess")
          ? "Armazenamento de energia. Salvador (BA), 2025. Sistema Huawei LUNA2000-215 com capacidade de 215 kWh e potência de 108 kW. A cobertura solar do estacionamento conta com 60 módulos e inversor de 30 kW."
          : "Armazenamento de energia. Salvador (BA), 2025. Sistema Huawei LUNA2000-215 com capacidade de 215 kWh. A cobertura solar do estacionamento conta com 60 módulos e inversor de 30 kW.",
        imagem: null,
      },
      {
        id: "bess-alameda-vert",
        nome: "BESS Alameda Vert",
        ficha: confirmado("potenciaBess")
          ? "Armazenamento de energia. Salvador (BA), 2026. Sistema de baterias com capacidade de 215 kWh e potência de 108 kW, integrado a 34 módulos fotovoltaicos na cobertura do empreendimento."
          : "Armazenamento de energia. Salvador (BA), 2026. Sistema de baterias com capacidade de 215 kWh, integrado a 34 módulos fotovoltaicos na cobertura do empreendimento.",
        imagem: null,
      },
    ],
  },
];

// "Usinas solares pelo Brasil": tabela; campo sem dado confirmado = null (fica vazio).
export const USINAS = [
  { nome: "UFV Brasília", local: "Brasília (DF)", ano: "2024", potencia: "3.419,10 kWp" },
  { nome: "UFV Jaguaribe I e II", local: "Jaguaribe (CE)", ano: "2024", potencia: confirmado("potenciaJaguaribe") ? "6.804,00 kWp" : null },
  { nome: "UFV Caatinga I", local: "Beberibe (CE)", ano: "2023", potencia: "3.366,18 kWp" },
  { nome: "UFV Caatinga II", local: "Cascavel (CE)", ano: "2023", potencia: "3.319,92 kWp" },
  { nome: "UFV Mondaí I", local: "Mondaí (SC)", ano: "2023", potencia: "1.404,20 kWp" },
  { nome: "UFV José Bonifácio I", local: "José Bonifácio (SP)", ano: "2022", potencia: "1.474,20 kWp" },
  { nome: "UFV Santa Cruz do Sul", local: "Santa Cruz do Sul (RS)", ano: "2022", potencia: "1.416,10 kWp" },
  { nome: "UFV Alto Paraná", local: "Alto Paraná (PR)", ano: "2022", potencia: "1.404,20 kWp" },
  { nome: "Sistema solar Otima BRT", local: "Salvador (BA)", ano: null, potencia: null, obs: "Instalação em cobertura" },
  { nome: "Sistema solar Hospital da Mulher", local: "Recife (PE)", ano: null, potencia: null, obs: "Instalação em cobertura" },
  // Usinas que já estavam no site: potência atual; local e ano a conferir (LEM uma única vez)
  { nome: "UFV Sobradinho", local: null, ano: null, potencia: "3.939,8 kWp" },
  { nome: "UFV Petrolina", local: null, ano: null, potencia: "3.306,00 kWp" },
  { nome: "UFV Surubim", local: null, ano: null, potencia: "3.335,00 kWp" },
  { nome: "UFV Caracará", local: null, ano: null, potencia: "3.301,20 kWp" },
  { nome: "UFV Caatinga VI", local: null, ano: null, potencia: "3.219,00 kWp" },
  { nome: "UFV Caatinga VII", local: null, ano: null, potencia: "3.220,00 kWp" },
  { nome: "UFV LEM", local: null, ano: null, potencia: "2.999 kWp" },
  { nome: "UFV Campestre I e II", local: null, ano: null, potencia: "2.751 kWp" },
  { nome: "UFV Horizonte", local: null, ano: null, potencia: "2.702,70 kWp" },
  { nome: "UFV Francisco Santos I e II", local: null, ano: null, potencia: "2.644,8 kWp" },
  { nome: "UFV Venâncio Aires I", local: null, ano: null, potencia: "1.416,10 kWp" },
  { nome: "UFV Venâncio Aires III", local: null, ano: null, potencia: "1.416,10 kWp" },
  { nome: "UFV Guaíba I", local: null, ano: null, potencia: "840 kWp" },
  { nome: "UFV UFRB Cruz das Almas", local: null, ano: null, potencia: "486,72 kWp" },
];

// "Obras da 3P em vídeo"
export const VIDEOS = [
  {
    id: "SeGRSjWz-FE",
    titulo: "UFV PE II",
    legenda: "Usina de geração remota de 3,4 MWp em Petrolina (PE).",
    botao: "Assista ao vídeo da UFV PE II",
  },
  {
    id: "MyfmW5xC7JI",
    titulo: "BESS Civil Towers",
    legenda: "Armazenamento em baterias integrado à cobertura solar do estacionamento, em Salvador (BA).",
    botao: "Assista ao vídeo do BESS Civil Towers",
  },
];
