import { confirmado } from "./aguardar";

// Texto "Quem somos" do PDF de ajustes. Usado na página Sobre e, na
// fase de conteúdo da home, também na seção "Quem somos" da home.
const PARAGRAFO_1 = confirmado("mwpInstalados")
  ? // Texto do PDF (com o dado [AGUARDAR])
    "Fundada em 2016 a partir da Civil Construtora, a 3P Energia projeta, implanta e opera ativos de energia para o mercado comercial e industrial, investidores e concessionárias. São mais de 150 MWp instalados em usinas fotovoltaicas, além de sistemas de armazenamento de energia (BESS), subestações e linhas de distribuição em diferentes estados do Brasil."
  : // Mesmo texto, sem o número, até a confirmação
    "Fundada em 2016 a partir da Civil Construtora, a 3P Energia projeta, implanta e opera ativos de energia para o mercado comercial e industrial, investidores e concessionárias, com usinas fotovoltaicas, sistemas de armazenamento de energia (BESS), subestações e linhas de distribuição em diferentes estados do Brasil.";

export const QUEM_SOMOS = [
  PARAGRAFO_1,
  "A atuação vai do projeto executivo ao comissionamento e à operação: engenharia, construção civil, montagem eletromecânica, documentação técnica e manutenção, com equipe própria e sistema de gestão da qualidade.",
  "Para o cliente, isso significa custo e prazo sob controle, conformidade técnica e regulatória e um ativo que entrega a performance prevista ao longo da vida útil.",
];
