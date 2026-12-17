import "./QuemSomos.css";
import { Link } from "react-router-dom";

// "Sobre a 3P Energia" da Home (docx R10).
function QuemSomos() {
  return (
    <section className="sobre-home" id="sobre">
      <h2>Sobre a 3P Energia</h2>
      <p>
        Com experiência em engenharia e construção, a 3P Energia desenvolve projetos para empresas que
        precisam ampliar a oferta de energia, reduzir custos ou manter equipamentos essenciais em
        operação. Há mais de dez anos no setor elétrico, a empresa acompanha a implantação dos
        empreendimentos desde os estudos iniciais até o comissionamento. A sede fica em Salvador (BA).
      </p>
      <Link to="/sobre/" className="sobre-home-btn">
        Conheça a história da 3P
      </Link>
    </section>
  );
}

export default QuemSomos;
