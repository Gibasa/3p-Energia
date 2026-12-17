// Estrutura de navegação e dados de contato (docx R10, "Navegação, rodapé
// e revisão editorial" e página Contato).

export const SOLUCOES = [
  { id: "energia-solar", label: "Energia Solar" },
  { id: "om", label: "O&M" },
  { id: "bess", label: "BESS | Armazenamento de Energia" },
  { id: "subestacoes", label: "Subestação de Energia" },
  { id: "linhas-de-transmissao", label: "Linha de Transmissão" },
  { id: "redes-de-distribuicao", label: "Rede de Distribuição" },
];

export const MENU = [
  { to: "/", label: "Início" },
  { to: "/sobre/", label: "Sobre a 3P" },
  { to: "/solucoes/", label: "Soluções", children: SOLUCOES.map((s) => ({ to: `/solucoes/#${s.id}`, label: s.label })) },
  { to: "/portfolio/", label: "Portfólio" },
  { to: "/contato/", label: "Contato" },
];

export const FOOTER_LINKS = [
  { to: "/politica-e-gestao/", label: "Política e gestão" },
  { to: "/contato/#perguntas-frequentes", label: "Perguntas frequentes" },
  { to: "/contato/#carreiras", label: "Carreiras" },
];

export const CONTATO = {
  telefone: "(71) 3241-5211",
  telefoneHref: "tel:+557132415211",
  email: "contato@3penergia.com",
  endereco:
    "Edifício Civil Towers, Torre Nimbus, 14º andar. Rua Arthur de Azevêdo Machado, 1225, Costa Azul, Salvador (BA). CEP 41760-000.",
  // Mapa já usado no site (OpenStreetMap)
  mapa: "https://www.openstreetmap.org/#map=19/-12.98920/-38.44890",
};

// Carreiras (docx R10): candidaturas pelo Microsoft Forms e vagas no LinkedIn
export const CARREIRAS = {
  formulario:
    "https://forms.cloud.microsoft/pages/responsepage.aspx?id=HzSQs4kvMkifpzRLE9ztt3wTCD_2tkVCv7o2zPW_d6NUMU9IVlpERlMzUVdHM1VCMVg0MVRPOEFURy4u&route=shorturl",
  linkedin: "https://www.linkedin.com/company/3p-energia/",
};

// Redes sociais, na ordem do docx R10
export const SOCIAIS = [
  { nome: "LinkedIn", href: "https://www.linkedin.com/company/3p-energia/", label: "LinkedIn da 3P Energia" },
  { nome: "Instagram", href: "https://www.instagram.com/3p.energia/", label: "Instagram da 3P Energia" },
  { nome: "Facebook", href: "https://www.facebook.com/3penergiasolar/", label: "Facebook da 3P Energia" },
];
