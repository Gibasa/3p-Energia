import { Link } from "react-router-dom";
import Seo from "../../Seo";
import PageHeader from "../PageHeader";
import LinhaDoTempo from "./LinhaDoTempo";
import "./Sobre.css";

// Página Sobre — textos do docx R10.
function Sobre() {
  return (
    <div className="sobre">
      <Seo page="sobre" />
      <PageHeader>Trajetória da 3P Energia</PageHeader>
      <div className="page-body sobre-body">
        <p className="sobre-intro">
          Fundada em 2016, a 3P Energia trouxe para o setor elétrico a experiência da Civil Construtora em
          engenharia e construção. Os primeiros projetos fotovoltaicos abriram caminho para a implantação
          de usinas em diferentes estados. Hoje, linhas, subestações e sistemas de armazenamento em
          baterias também fazem parte dessa trajetória.
        </p>

        <section className="sobre-secao sobre-proposito">
          <h2>O propósito da 3P Energia</h2>
          <p className="sobre-destaque">
            Impulsionar a transição energética, gerando valor para as pessoas, os negócios e o planeta.
          </p>
        </section>

        <LinhaDoTempo />

        <section className="sobre-secao">
          <h2>Planejamento e execução</h2>
          <p>
            O controle de prazos e custos começa no orçamento. As condições de acesso à obra, o volume de
            serviços e os prazos de fornecimento dos equipamentos orientam a programação das equipes. Em
            campo, a medição dos serviços permite acompanhar o avanço da obra e ajustar o cronograma.
          </p>
          <p>
            Antes de iniciar uma atividade, os profissionais discutem os riscos e as medidas de prevenção.
            Ao longo da obra, as inspeções documentam a execução dos serviços e as correções necessárias
            para atender às especificações do projeto.
          </p>
          <div className="sobre-acao">
            <Link to="/portfolio/" className="sobre-btn">
              Conheça as obras da 3P
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Sobre;
