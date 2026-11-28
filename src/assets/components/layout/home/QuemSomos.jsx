import "./QuemSomos.css";
import { url } from "../../../../imagens";
import { Link } from "react-router-dom";
import { QUEM_SOMOS } from "../../../../conteudo/quemSomos";

function QuemSomos() {
  return (
    <div className="quem-somos" id="quemsomos">
      <img src={url("/images/quem-somos-3p.webp")} alt="3P Energia: Propósito, Performance e Preservação" width="1600" height="869" loading="lazy" />
      <div className="text">
        <h2>Quem Somos</h2>
        {/* Texto do PDF, o mesmo da página Sobre */}
        {QUEM_SOMOS.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <Link to="/sobre/" className="quem-somos-link">
          Conheça a trajetória da 3P
        </Link>
      </div>
    </div>
  );
}

export default QuemSomos;
