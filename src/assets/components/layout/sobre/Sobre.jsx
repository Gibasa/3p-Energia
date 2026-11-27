import Seo from "../../Seo";
import PageHeader from "../PageHeader";

// Esqueleto: o conteúdo (Quem somos, Nossa história, Como trabalhamos) entra na fase de conteúdo.
function Sobre() {
  return (
    <div className="sobre">
      <Seo page="sobre" />
      <PageHeader>Sobre a 3P Energia</PageHeader>
      <div className="page-body">
        <p>Conteúdo em produção.</p>
      </div>
    </div>
  );
}

export default Sobre;
