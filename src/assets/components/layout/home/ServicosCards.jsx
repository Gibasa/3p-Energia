import "./ServicosCards.css";
import { Link } from "react-router-dom";

// Texto completo visível no card (sem modal), com link para a seção na página Soluções.
// O conteúdo dos cards será trocado na fase de conteúdo.
const servicos = [
  {
    titulo: "Energia Solar",
    imagem: "/images/servicos/FULL EPC-BOS-BOT.jpeg",
    alt: "Vista aérea de usina solar fotovoltaica em solo",
    link: "/solucoes/#energia-solar",
    itens: [
      "Projetos fotovoltaicos em telhado, carport, solo com estrutura fixa ou tracker e flutuante.",
      "Implantação em modelo EPC com fornecimento e execução, nas modalidades BOS ou turnkey completo.",
      "Soluções conectadas à rede, autônomas e com controle de exportação, conforme a necessidade operacional.",
    ],
  },
  {
    titulo: "BESS (Armazenamento de Energia)",
    imagem: "/images/servicos/BESS.webp",
    alt: "Gabinete de baterias BESS instalado pela 3P Energia",
    link: "/solucoes/#bess",
    itens: [
      "Projeto de sistemas BESS para load shifting, peak shaving, backup de energia e qualidade de energia.",
      "Instalação e integração elétrica com adequação à infraestrutura existente e requisitos de operação.",
      "Monitoramento e gestão de performance para controle, disponibilidade e otimização do uso do sistema.",
    ],
  },
  {
    titulo: "Alta Tensão",
    imagem: "/images/servicos/SERVIÇOS - SUBESTAÇÃO.webp",
    alt: "Subestação de alta tensão com torres e linhas de transmissão",
    link: "/solucoes/#subestacoes",
    itens: [
      "Engenharia e construção de subestações e linhas de transmissão e distribuição, com escopo completo de implantação.",
      "Projetos em BIM, montagem eletromecânica, testes e comissionamento, com documentação técnica e critérios de aceitação.",
      "Integração com concessionárias e atendimento a grandes consumidores, com foco em conformidade, segurança operacional e confiabilidade.",
    ],
  },
  {
    titulo: "Mercado Livre de Energia",
    imagem: "/images/servicos/MERCADO LIVRE DE ENERGIA.jpg",
    alt: "Reunião de negócios sobre contratação de energia",
    link: "/solucoes/",
    itens: [
      "Assessoria para migração ao Ambiente de Contratação Livre, do diagnóstico à operação.",
      "Análise de viabilidade, suporte regulatório e definição da estratégia de contratação.",
      "Conexão com comercializadoras e gestão do processo para previsibilidade de custos e redução de risco.",
    ],
  },
  {
    titulo: "O&M (Operação e Manutenção)",
    imagem: "/images/servicos/O&M.jpg",
    alt: "Técnicos com equipamento de segurança inspecionando módulos solares",
    link: "/solucoes/#om",
    itens: [
      "Operação com monitoramento remoto e gestão de performance dos ativos.",
      "Manutenções preventiva e corretiva com rastreabilidade e prontidão de atendimento.",
      "Relatórios técnicos, indicadores e planos de melhoria para maximizar disponibilidade e performance.",
    ],
  },
  {
    titulo: "Eletromobilidade",
    imagem: "/images/servicos/ELETROMOBILIDADE.jpg",
    alt: "Carro elétrico sendo carregado em estação de recarga",
    link: "/solucoes/",
    itens: [
      "Infraestrutura para carregamento de veículos elétricos, do projeto à implantação.",
      "Soluções integradas com geração própria e gestão de demanda, reduzindo impacto na operação.",
      "Dimensionamento para expansão planejada, conforme crescimento de frota e uso.",
    ],
  },
];

function ServicosCards() {
  return (
    <div className="servicos-cards">
      {servicos.map((servico) => (
        <article className="card" key={servico.titulo}>
          <div className="card-image">
            <img src={servico.imagem} alt={servico.alt} loading="lazy" />
            <div className="card-title">
              <h3>{servico.titulo}</h3>
            </div>
          </div>
          <div className="card-content">
            <ul>
              {servico.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link to={servico.link} className="card-link">
              Ver solução: {servico.titulo}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ServicosCards;
