import "./PoliticaEGestao.css";
import { Link } from "react-router-dom";
import PageHeader from "../PageHeader";
import Seo from "../../Seo";

// Documentos da 3P (docx R10): os botões aparecem quando os arquivos forem
// colocados em public/documentos/ e o caminho for preenchido aqui.
const DOCUMENTOS = {
  // PDF assinado da Política de HSE e Sustentabilidade, revisão R01 (13/10/2026)
  politicaHse: null, // ex.: "/documentos/politica-de-hse-r01.pdf"
  // Programa de Gestão de Pessoas
  gestaoPessoas: null, // ex.: "/documentos/programa-de-gestao-de-pessoas.pdf"
};

const PROGRAMA = [
  {
    titulo: "Desenvolvimento e capacitação",
    texto: "A empresa identifica as necessidades de treinamento de acordo com as atividades de cada profissional. A capacitação inclui a troca de conhecimentos entre setores.",
  },
  {
    titulo: "Integração e comunicação",
    texto: "Escritório e campo compartilham as prioridades de cada serviço e as responsabilidades de cada equipe. O programa incentiva a cooperação e o respeito nas relações de trabalho.",
  },
  {
    titulo: "Acompanhamento e desempenho",
    texto: "O acompanhamento das atividades considera o cumprimento das responsabilidades, as dificuldades encontradas e os ajustes necessários na organização do trabalho.",
  },
  {
    titulo: "Valorização e melhoria contínua",
    texto: "Os colaboradores são incentivados a propor melhorias. O programa prevê o reconhecimento de iniciativas que contribuam para o trabalho das equipes e valoriza a cooperação, o comprometimento e o senso de responsabilidade.",
  },
];

// Página Política e gestão — conteúdo do docx R10 (substitui a versão anterior).
function PoliticaEGestao() {
  return (
    <div className="peg">
      <Seo page="politicaEGestao" />
      <PageHeader>Política e gestão</PageHeader>
      <div className="page-body peg-body">
        <p className="peg-intro">
          A Política de HSE e o Programa de Gestão de Pessoas orientam o trabalho nos escritórios e nas
          obras da 3P Energia.
        </p>

        <section className="peg-secao">
          <h2>Política de HSE</h2>
          <p>
            A política de saúde, segurança e meio ambiente da 3P Energia estabelece compromissos para
            proteger a vida, prevenir acidentes e reduzir os impactos ambientais de suas atividades.
            Colaboradores, parceiros e prestadores de serviços participam desse trabalho.
          </p>
          <p>
            Entre os compromissos estão prevenir a poluição, reduzir o consumo de água, energia e materiais
            e dar destino adequado aos resíduos, priorizando a redução, a reutilização e a reciclagem. A
            direção responde pela disponibilização dos recursos necessários e pelo acompanhamento da
            política por meio de objetivos, metas e indicadores.
          </p>
          {DOCUMENTOS.politicaHse && (
            <a href={DOCUMENTOS.politicaHse} className="peg-btn" target="_blank" rel="noopener noreferrer">
              Leia a Política de HSE (PDF)
            </a>
          )}
        </section>

        <section className="peg-secao">
          <h2>Inspeção e rastreabilidade dos serviços</h2>
          <p>
            As fichas de verificação registram o serviço inspecionado, os resultados e as correções
            necessárias. Com esse histórico, a equipe confere se a execução atende às especificações do
            projeto.
          </p>
        </section>

        <section className="peg-secao">
          <h2>Programa de Gestão de Pessoas</h2>
          <p>
            O programa orienta o desenvolvimento profissional e a organização do trabalho na 3P Energia.
            Suas diretrizes se aplicam aos setores da empresa e às equipes de campo.
          </p>
          <ul className="peg-programa">
            {PROGRAMA.map((item) => (
              <li key={item.titulo}>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </li>
            ))}
          </ul>
          <div className="peg-acoes">
            {DOCUMENTOS.gestaoPessoas && (
              <a href={DOCUMENTOS.gestaoPessoas} className="peg-btn" target="_blank" rel="noopener noreferrer">
                Consulte o Programa de Gestão de Pessoas
              </a>
            )}
            <Link to="/sobre/" className="peg-btn peg-btn-claro">
              Conheça a 3P Energia
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default PoliticaEGestao;
