import { Link } from "react-router-dom";
import { url } from "../../../../imagens";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLeaf, faBolt, faLightbulb } from "@fortawesome/free-solid-svg-icons";

import "./Mapa.css";

function Mapa() {
  return (
    <div className="map-text" id="atuacao">
      <div className="text-map">

        <p className="destaque-potencia">
          <span className="destaque-icones" aria-hidden="true">
            <FontAwesomeIcon icon={faLeaf} />
            <FontAwesomeIcon icon={faBolt} />
            <FontAwesomeIcon icon={faLightbulb} />
          </span>
          <span className="destaque-mais">+</span>
          <span className="destaque-numero">125</span>
          <span className="destaque-unidade">MWp</span>
        </p>
        <p className="texto-destaque">
          de potência instalada, garantindo excelência na gestão e execução de obras em todo o país.
        </p>
        <Link to="/portfolio/" className="map-btn">
          <p>Conheça nosso portfólio</p>
        </Link>
      </div>
      <img src={url("/images/mapa-brasil.webp")} alt="Mapa do Brasil com os estados onde a 3P Energia tem obras" width="494" height="506" className="map-image" />
    </div>
  );
}

export default Mapa;
