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
        {/* Subtítulo e botões: docx R10 */}
        <p className="banner-subtitulo">
          Projetos e obras de energia para empresas, investidores e concessionárias em todo o Brasil.
        </p>
        <div className="banner-botoes">
          <Link to="/solucoes/" className="banner-btn banner-btn-claro">
            Conheça as nossas soluções
          </Link>
          <Link to="/contato/" className="banner-btn">
            Solicite uma proposta
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Banner;
