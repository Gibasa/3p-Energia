import "./Servicos.css";
import { Link } from "react-router-dom";
import ServicosCards from "./ServicosCards";

function Servicos() {
  return (
    <section className="servicos">
      <h2>Nossos Serviços</h2>
      <div className="servicos-about">
        <ServicosCards />
        <Link to="/solucoes/" className="servicos-btn">
          Conheça todas as soluções
        </Link>
      </div>
    </section>
  );
}

export default Servicos;
