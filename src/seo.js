// Fonte única de URLs, títulos e descriptions de cada página (docx R10).
// Usado pelo componente <Seo>, pelas rotas, pelo sitemap e pelos dados estruturados.

export const SITE_URL = "https://www.3penergia.com.br";
export const SITE_NAME = "3P Energia";
export const DEFAULT_OG_IMAGE = "/images/logo-3p-colorido.png";

export const PAGES = {
  home: {
    nome: "Início", // usado no BreadcrumbList
    path: "/",
    title: "Engenharia e infraestrutura de energia | 3P Energia",
    description:
      "A 3P Energia projeta e implanta usinas solares, sistemas de baterias, linhas e subestações. Com sede em Salvador, atende empresas e concessionárias em todo o Brasil.",
    priority: "1.0",
  },
  sobre: {
    nome: "Sobre a 3P",
    path: "/sobre/",
    title: "História da 3P Energia e atuação no Brasil",
    description:
      "Conheça a trajetória da 3P Energia desde 2016, dos projetos de geração solar à expansão nacional e à atuação em alta tensão e armazenamento em baterias.",
    priority: "0.8",
  },
  solucoes: {
    nome: "Soluções",
    path: "/solucoes/",
    title: "Usinas solares, BESS e obras de alta tensão | 3P Energia",
    description:
      "Serviços da 3P Energia para implantação e manutenção de usinas solares, armazenamento em baterias, construção de subestações, linhas e redes de distribuição.",
    priority: "0.9",
  },
  portfolio: {
    nome: "Portfólio",
    path: "/portfolio/",
    title: "Portfólio de obras de energia no Brasil | 3P Energia",
    description:
      "O portfólio da 3P Energia reúne fichas de usinas solares, sistemas de armazenamento e obras de alta tensão, com localização e dados técnicos dos projetos.",
    priority: "0.8",
  },
  politicaEGestao: {
    nome: "Política e gestão",
    path: "/politica-e-gestao/",
    title: "Política de HSE e gestão de pessoas | 3P Energia",
    description:
      "Conheça os compromissos da 3P Energia com saúde, segurança e meio ambiente e as diretrizes de capacitação e desenvolvimento dos profissionais da empresa.",
    priority: "0.5",
  },
  contato: {
    nome: "Contato",
    path: "/contato/",
    title: "Contato comercial e perguntas frequentes | 3P Energia",
    description:
      "Solicite uma proposta de energia solar, baterias ou infraestrutura elétrica e consulte respostas sobre projetos, contratação e conexão à rede.",
    priority: "0.7",
  },
};

// URLs antigas -> novas. Usado nas rotas (redirect no navegador), no
// redirect dos links #/ do index.html e espelhado no .htaccess (301).
export const LEGACY_REDIRECTS = {
  "/politicaegestao": "/politica-e-gestao/",
  "/faq": "/contato/#perguntas-frequentes",
  "/perguntas-frequentes": "/contato/#perguntas-frequentes",
  "/trabalhe-conosco": "/contato/#carreiras",
};
