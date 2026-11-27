// Estrutura de navegação do site (menu principal, submenu de Soluções e rodapé).

export const SOLUCOES = [
  { id: "energia-solar", label: "Energia solar" },
  { id: "om", label: "Operação e manutenção (O&M)" },
  { id: "bess", label: "BESS: armazenamento de energia" },
  { id: "subestacoes", label: "Subestações" },
  { id: "linhas-de-transmissao", label: "Linhas de transmissão" },
  { id: "redes-de-distribuicao", label: "Redes de distribuição" },
];

export const MENU = [
  { to: "/", label: "Home" },
  { to: "/sobre/", label: "Sobre" },
  { to: "/solucoes/", label: "Soluções", children: SOLUCOES.map((s) => ({ to: `/solucoes/#${s.id}`, label: s.label })) },
  { to: "/portfolio/", label: "Portfólio" },
  { to: "/contato/", label: "Contato" },
];

export const FOOTER_LINKS = [
  { to: "/politica-e-gestao/", label: "Política e gestão" },
  { to: "/perguntas-frequentes/", label: "Perguntas frequentes" },
  { to: "/trabalhe-conosco/", label: "Trabalhe conosco" },
];

export const CONTATO = {
  telefone: "+55 (71) 3241-5211",
  telefoneHref: "tel:+557132415211",
  email: "contato@3penergia.com",
  endereco: [
    "Edifício Civil Towers, Torre Nimbus - 14º andar",
    "Rua Arthur de Azevêdo Machado, 1225 - Costa Azul",
    "Salvador - BA, 41760-000",
  ],
};
