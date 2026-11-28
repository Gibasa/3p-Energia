// Conteúdo da página Soluções — textos do PDF "Ajustes do site 3P Energia".
// Itens [AGUARDAR] do PDF são controlados em src/conteudo/aguardar.js.

import { confirmado } from "../../../../conteudo/aguardar";

export const ABERTURA =
  "A 3P Energia atua em seis frentes, do projeto executivo ao comissionamento e à operação. Em todas, a obra é conduzida por equipe própria, com modelagem BIM, controle de custos e sistema de gestão da qualidade.";

export const SECOES = [
  {
    id: "energia-solar",
    titulo: "Energia solar",
    curto: "energia solar",
    servicoFormulario: "Energia solar",
    texto:
      "Projeto e implantação de usinas solares fotovoltaicas para empresas, investidores e geradores de energia, em solo (tracker ou fixa), telhado e carport.",
    topicos: [
      { texto: "Execução em EPC BOS ou EPC Full Turnkey" },
      { texto: "Sistemas On Grid, Off Grid e Zero Grid" },
      { texto: "Mais de 150 MWp instalados", aguardar: "mwpInstalados" },
    ],
    imagem: "/images/servicos/energia-solar.webp",
    alt: "Vista aérea de usina solar fotovoltaica em solo",
  },
  {
    id: "om",
    titulo: "Operação e manutenção (O&M)",
    curto: "O&M",
    servicoFormulario: "O&M de usinas solares",
    texto:
      "Acompanhamento de usinas fotovoltaicas para preservar geração e disponibilidade ao longo da vida útil.",
    topicos: [
      { texto: "Centro de operação com monitoramento remoto" },
      { texto: "Manutenção preventiva e corretiva" },
      { texto: "Relatórios técnicos, indicadores e performance" },
    ],
    imagem: "/images/servicos/operacao-e-manutencao.webp",
    alt: "Técnicos com equipamento de segurança inspecionando módulos solares",
  },
  {
    id: "bess",
    titulo: "BESS: armazenamento de energia",
    curto: "BESS",
    servicoFormulario: "BESS",
    texto:
      "Sistemas de baterias que deslocam o consumo para fora do horário de ponta, quando a tarifa é mais cara, e mantêm cargas críticas em caso de falta de energia.",
    topicos: [
      { texto: "Gestão de custo por posto tarifário" },
      { texto: "Redução de picos de demanda e expansão de capacidade" },
      { texto: "Backup de energia" },
      { texto: "Projetos: BESS Civil Towers e BESS Alameda Vert, em Salvador" },
    ],
    imagem: "/images/servicos/bess-armazenamento-de-energia.webp",
    alt: "Gabinete de baterias BESS instalado pela 3P Energia",
    // a placa "BESS" fica à direita da foto: manter no corte
    foco: "100% center",
  },
  {
    id: "subestacoes",
    titulo: "Subestações",
    curto: "subestações",
    servicoFormulario: "Subestações",
    texto: confirmado("tensoesSubestacoes")
      ? // Texto do PDF (com o dado [AGUARDAR])
        "Construção, ampliação e retrofit de subestações em 69 kV, 138 kV e 230 kV, do projeto à energização."
      : // Mesmo texto, sem as tensões, até a confirmação
        "Construção, ampliação e retrofit de subestações, do projeto à energização.",
    topicos: [
      { texto: "Projetos, modelagem BIM, obras civis e montagem eletromecânica" },
      { texto: "Testes, comissionamento e energização" },
      { texto: "Projeto: SE Areia Branca, 69 kV e 50 MVA, em Lauro de Freitas (BA)" },
    ],
    imagem: "/images/servicos/subestacao.webp",
    alt: "Subestação de alta tensão com torres e linhas de transmissão",
  },
  {
    id: "linhas-de-transmissao",
    titulo: "Linhas de transmissão",
    curto: "linhas de transmissão",
    servicoFormulario: "Linhas de transmissão",
    texto: "Engenharia e implantação de linhas de transmissão aéreas e subterrâneas.",
    topicos: [
      { texto: "Fundações, inclusive em rocha, e montagem de torres e postes" },
      { texto: "Lançamento de cabos com apoio de drone" },
      { texto: "Testes, comissionamento e energização" },
      { texto: "Projeto: LD Irecê, 69 kV (BA)" },
    ],
    imagem: "/images/servicos/linhas-de-transmissao.webp",
    alt: "Torres de linha de transmissão ao pôr do sol",
  },
  {
    id: "redes-de-distribuicao",
    titulo: "Redes de distribuição",
    curto: "redes de distribuição",
    servicoFormulario: "Redes de distribuição",
    texto:
      "Projeto e implantação de redes de distribuição aéreas e subterrâneas e infraestrutura de conexão para usinas.",
    topicos: [
      { texto: "Montagem de estruturas, cabos e equipamentos" },
      { texto: "Comissionamento e integração com a concessionária" },
      {
        texto:
          "Cooperada Coelba: obras na rede da concessionária com aprovação e conformidade técnica, de 13,8 kV a 138 kV",
      },
    ],
    // Foto provisória: trocar por uma foto de rede de distribuição
    imagem: "/images/servicos/redes-de-distribuicao.webp",
    alt: "Equipe de engenharia da 3P Energia reunida em campo",
  },
];
