// Conteúdo da página Soluções — textos do docx R10.
// Dados que aguardam confirmação são controlados em src/conteudo/aguardar.js.

import { confirmado } from "../../../../conteudo/aguardar";

export const ABERTURA =
  "Uma solução completa em energia considera como o empreendimento gera, recebe e utiliza eletricidade. Na implantação de uma usina, por exemplo, o projeto fotovoltaico precisa prever a conexão à rede. Para uma indústria em expansão, o aumento da demanda pode exigir uma nova subestação ou um sistema de baterias. A análise técnica define quais serviços fazem sentido em cada caso.";

// Tópicos podem ter um trecho com link (`link: { trecho, to }`).
export const SECOES = [
  {
    id: "energia-solar",
    titulo: "Energia Solar",
    servicoFormulario: "Energia solar",
    paragrafos: [
      "Em uma usina solar fotovoltaica, a área disponível e o perfil de consumo influenciam a potência e a disposição dos módulos. Telhados e coberturas de estacionamentos permitem aproveitar áreas já construídas. Em solo, as estruturas podem ser fixas ou acompanhar a posição do sol.",
      "Na geração solar, a empresa já executou 59 projetos de usinas e mais de 1.700 instalações no varejo.",
    ],
    topicos: [
      { texto: "Projetos fotovoltaicos nos modelos Rooftop, Solo e Carport." },
      {
        texto: "Execução em formato EPC completo: BOS ou Full Turnkey.",
        // docx: vincular à primeira resposta das perguntas frequentes
        link: { trecho: "BOS ou Full Turnkey", to: "/contato/#perguntas-frequentes" },
      },
      { texto: "Geração On Grid, Off Grid e Zero Grid." },
    ],
    botao: "Solicite uma proposta para energia solar",
    imagem: "/images/servicos/energia-solar.webp",
    alt: "Vista aérea de usina solar fotovoltaica em solo",
  },
  {
    id: "om",
    titulo: "O&M | Operação e Manutenção",
    servicoFormulario: "Operação e manutenção de usinas solares",
    paragrafos: [
      "O monitoramento remoto compara a geração de cada usina fotovoltaica com o desempenho esperado. Uma queda na produção, por exemplo, pode indicar a necessidade de inspecionar um inversor. A equipe de O&M acompanha as intervenções e registra os resultados para orientar a manutenção.",
    ],
    topicos: [
      { texto: "Centro de operação com monitoramento remoto das UFVs." },
      { texto: "Manutenção preventiva e corretiva." },
      { texto: "Relatórios técnicos, indicadores e performance." },
    ],
    botao: "Solicite uma proposta de O&M",
    imagem: "/images/servicos/operacao-e-manutencao.webp",
    alt: "Técnicos com equipamento de segurança inspecionando módulos solares",
  },
  {
    id: "bess",
    titulo: "BESS | Armazenamento de Energia",
    servicoFormulario: "Armazenamento em baterias (BESS)",
    paragrafos: [
      "Os sistemas de armazenamento de energia em baterias (BESS) permitem programar o uso da energia solar ou da rede para os horários de maior custo. A análise das faturas e da curva de carga indica o potencial de economia e de redução dos picos de demanda.",
      "Quando há necessidade de backup, o projeto identifica os equipamentos prioritários e a autonomia desejada. Em Salvador, o Civil Towers e o Alameda Vert combinam armazenamento em baterias e geração fotovoltaica.",
    ],
    topicos: [
      { texto: "Otimização do consumo energético." },
      { texto: "Expansão da capacidade de energia." },
      { texto: "Backup de energia." },
      { texto: "Gestão de custo por período tarifário." },
    ],
    botao: "Solicite um estudo de viabilidade para BESS",
    imagem: "/images/servicos/bess-armazenamento-de-energia.webp",
    alt: "Gabinete de baterias BESS instalado pela 3P Energia",
    // a placa "BESS" fica à direita da foto: manter no corte
    foco: "100% center",
  },
  {
    id: "subestacoes",
    titulo: "Subestação de Energia",
    servicoFormulario: "Subestações",
    paragrafos: [
      "A construção ou ampliação de uma subestação pode viabilizar a conexão de uma usina à rede ou atender ao aumento da demanda de uma indústria. Em instalações existentes, o retrofit permite modernizar equipamentos e adequar a infraestrutura às novas condições de operação.",
    ],
    topicos: [
      {
        texto: confirmado("tensoesSubestacoes")
          ? "Construção, ampliação e retrofit em 69 kV, 138 kV e 230 kV."
          : "Construção, ampliação e retrofit.", // tensões aguardando confirmação técnica
      },
      { texto: "Projetos, obras civis e montagem eletromecânica." },
      { texto: "Testes, comissionamento e energização." },
    ],
    botao: "Solicite uma proposta para subestação",
    imagem: "/images/servicos/subestacao.webp",
    alt: "Subestação de alta tensão com torres e linhas de transmissão",
  },
  {
    id: "linhas-de-transmissao",
    titulo: "Linha de Transmissão",
    servicoFormulario: "Linhas de transmissão",
    paragrafos: [
      "Linhas de transmissão transportam energia em alta tensão entre pontos do sistema elétrico. O traçado, o relevo e as condições de acesso influenciam o projeto e a logística da obra. Nos trechos aéreos, o planejamento inclui as fundações, a montagem das estruturas e o lançamento dos cabos, com apoio de drones quando indicado.",
    ],
    topicos: [
      { texto: "Engenharia e implantação de linhas de transmissão aéreas e subterrâneas." },
      { texto: "Montagem eletromecânica de torres, cabos e equipamentos." },
      { texto: "Testes, comissionamento e energização." },
    ],
    botao: "Fale sobre seu projeto de transmissão",
    imagem: "/images/servicos/linhas-de-transmissao.webp",
    alt: "Torres de linha de transmissão ao pôr do sol",
  },
  {
    id: "redes-de-distribuicao",
    titulo: "Rede de Distribuição",
    servicoFormulario: "Redes de distribuição",
    paragrafos: [
      "A implantação de redes de distribuição permite conectar usinas e empreendimentos comerciais e industriais ao sistema da concessionária. A definição do ponto de conexão orienta o dimensionamento dos cabos, das estruturas e dos equipamentos da rede.",
      "Como cooperada da Neoenergia Coelba, a 3P Energia executa obras na rede da distribuidora de acordo com o projeto aprovado.",
    ],
    topicos: [
      { texto: "Projeto e implantação de redes de distribuição aéreas e subterrâneas." },
      { texto: "Montagem de estruturas, cabos e equipamentos." },
      { texto: "Comissionamento e integração com concessionárias." },
    ],
    botao: "Solicite uma avaliação de conexão",
    // Foto provisória: trocar por uma foto de rede de distribuição
    imagem: "/images/servicos/redes-de-distribuicao.webp",
    alt: "Equipe de engenharia da 3P Energia reunida em campo",
  },
];
