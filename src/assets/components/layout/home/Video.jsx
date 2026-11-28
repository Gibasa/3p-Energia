import { Link } from "react-router-dom";
import YoutubeLite from "../YoutubeLite";
import "./Video.css";

function Video() {
  return (
    <div className="video-section">
      <div className="video-header">
        <h2>EPC</h2>
      </div>

      <div className="video-container">
        <div className="video-box">
          <div className="video-info">
            <h3>UFV PE II</h3>
            <p>EPC BOS</p>
            <p>3.400 kWp de Potência Instalada</p>
          </div>
          <YoutubeLite id="SeGRSjWz-FE" titulo="UFV PE II" />
        </div>
        <div className="video-box">
          <div className="video-info">
            <h3>SISTEMA BESS CT</h3>
            <p>215 kWh de Capacidade de Armazenamento</p>
          </div>
          <YoutubeLite id="MyfmW5xC7JI" titulo="Sistema BESS CT" />
        </div>
      </div>

      <div className="video-btn-container">
        <Link to="/portfolio/" className="video-btn">
          <p>Conheça nosso portfólio</p>
        </Link>
      </div>
    </div>
  );
}

export default Video;
