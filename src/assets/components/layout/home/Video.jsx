import YoutubeLite from "../YoutubeLite";
import "./Video.css";

// Bloco "3P em campo" (PDF). Mostra os vídeos de obra que já estavam no site;
// o vídeo institucional (com legendas PT/EN) entra aqui quando o link chegar.
const VIDEOS = [
  { id: "SeGRSjWz-FE", titulo: "UFV PE II" },
  { id: "MyfmW5xC7JI", titulo: "BESS Civil Towers" },
  // { id: "<ID do YouTube>", titulo: "Vídeo institucional da 3P Energia" },
];

function Video() {
  return (
    <section className="video-section">
      <div className="video-header">
        <h2>3P em campo</h2>
        <p>
          Obras, comissionamentos e operação de usinas, subestações e sistemas
          de armazenamento executados pela equipe da 3P.
        </p>
      </div>

      <div className="video-container">
        {VIDEOS.map((v) => (
          <div className="video-box" key={v.id}>
            <div className="video-info">
              <h3>{v.titulo}</h3>
            </div>
            <YoutubeLite id={v.id} titulo={v.titulo} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Video;
