import { Link } from "react-router-dom";
import { url } from "../../../../imagens";
import "./Banner.css";

function Banner() {
  return (
    <div className="banner">
      <video muted autoPlay loop poster={url("/images/3P.2023.12 - FOTO HOME.png")} >
        {/* TODO: Substituir vídeo (ainda em produção) */}
        <source src={url("/images/banner-video.webm")} type="video/webm" />
        <source src={url("/images/banner-video.mp4")} type="video/mp4" />
      </video>
      <div className="banner-box">
        <h1>
          Geração, transmissão, distribuição <br />e armazenamento de energia
        </h1>
        {/* Subtítulo e botão: textos do PDF de ajustes */}
        <p className="banner-subtitulo">
          Engenharia, implantação e operação de ativos de energia para empresas,
          investidores e concessionárias.
        </p>
        <Link to="/contato/" className="btn-sm home-btn">
          <p>Solicite um diagnóstico técnico</p>
        </Link>
      </div>
    </div>
  );
}

export default Banner;
