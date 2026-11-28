// Fonte única de URLs, títulos e descriptions de cada página.
// Usado pelo componente <Seo>, pelas rotas, pelo sitemap e pelos dados estruturados.

export const SITE_URL = "https://www.3penergia.com.br";
export const SITE_NAME = "3P Energia";
export const DEFAULT_OG_IMAGE = "/images/logo-3p-colorido.png";

export const PAGES = {
  home: {
    nome: "Home", // usado no BreadcrumbList
    path: "/",
    title: "3P Energia | Geração, Transmissão e Armazenamento de Energia",
    description:
      "Usinas solares, BESS, subestações e linhas de transmissão para empresas e concessionárias. Engenharia e implantação com sede em Salvador e atuação nacional.",
    priority: "1.0",
  },
  sobre: {
    nome: "Sobre", // usado no BreadcrumbList
    path: "/sobre/",
    title: "Sobre a 3P Energia | Engenharia de Energia desde 2016",
    description:
      "Conheça a trajetória da 3P Energia, da origem na Civil Construtora às obras de alta tensão e armazenamento de energia.",
    priority: "0.8",
  },
  solucoes: {
    nome: "Soluções", // usado no BreadcrumbList
    path: "/solucoes/",
    title: "Soluções em Energia: Solar, BESS, Subestações e Linhas | 3P Energia",
    description:
      "Usinas solares, O&M, armazenamento de energia (BESS), subestações, linhas de transmissão e redes de distribuição. Do projeto à energização.",
    priority: "0.9",
  },
  portfolio: {
    nome: "Portfólio", // usado no BreadcrumbList
    path: "/portfolio/",
    title: "Portfólio: Usinas Solares, BESS e Subestações | 3P Energia",
    description:
      "Usinas fotovoltaicas, sistemas BESS, subestações e linhas de distribuição implantados pela 3P Energia em diversos estados do Brasil.",
    priority: "0.8",
  },
  politicaEGestao: {
    nome: "Política e gestão", // usado no BreadcrumbList
    path: "/politica-e-gestao/",
    title: "Política de Qualidade, SSMA e ESG | 3P Energia",
    description:
      "Sistema de Gestão Integrada, política de saúde, segurança e meio ambiente e compromissos ESG da 3P Energia.",
    priority: "0.5",
  },
  perguntasFrequentes: {
    nome: "Perguntas frequentes", // usado no BreadcrumbList
    path: "/perguntas-frequentes/",
    title: "Perguntas Frequentes sobre Usinas Solares, BESS e Subestações | 3P Energia",
    description:
      "Respostas sobre modelos EPC, armazenamento de energia (BESS), obras de alta tensão e atuação da 3P Energia.",
    priority: "0.5",
  },
  contato: {
    nome: "Contato", // usado no BreadcrumbList
    path: "/contato/",
    title: "Fale com a 3P Energia | Salvador (BA)",
    description:
      "Solicite um diagnóstico técnico ou uma proposta para usinas solares, BESS, subestações, linhas e redes de distribuição.",
    priority: "0.7",
  },
  trabalheConosco: {
    nome: "Trabalhe conosco", // usado no BreadcrumbList
    path: "/trabalhe-conosco/",
    title: "Trabalhe na 3P Energia | Vagas em Engenharia e Obras de Energia",
    description:
      "Envie seu currículo para a 3P Energia. Oportunidades em engenharia, obras, operação e manutenção de ativos de energia.",
    priority: "0.4",
  },
};

// URLs antigas (HashRouter) -> URLs novas. Usado no redirect do #/ e no .htaccess.
export const LEGACY_REDIRECTS = {
  "/politicaegestao": PAGES.politicaEGestao.path,
  "/faq": PAGES.perguntasFrequentes.path,
};
