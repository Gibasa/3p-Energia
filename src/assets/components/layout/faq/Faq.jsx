import "./Faq.css";
import FaqContent from "./FaqContent";
import PageHeader from "../PageHeader";
import Seo from "../../Seo";

function Faq() {
  return (
    <div className="faq">
      <Seo page="perguntasFrequentes" />
      {/* Mesmo cabeçalho das páginas novas: reserva o espaço do menu fixo */}
      <PageHeader>Perguntas Frequentes</PageHeader>
      <div className="page-body">
        <FaqContent />
      </div>
    </div>
  );
}

export default Faq;
