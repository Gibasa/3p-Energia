import { useState } from "react";
import "./YoutubeLite.css";

// Vídeo do YouTube com miniatura que vira player ao clicar (item 12 do PDF).
// Até o clique, só a imagem da miniatura é carregada (o player do YouTube pesa ~1 MB).
// `rotulo`: texto visível do botão (ex.: "Assista ao vídeo da UFV PE II").
function YoutubeLite({ id, titulo, rotulo, height = 315 }) {
  const [ativo, setAtivo] = useState(false);

  return (
    <div className="yt-lite" style={{ height }}>
      {ativo ? (
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1`}
          title={`Vídeo: ${titulo}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      ) : (
        <button type="button" className="yt-lite-btn" onClick={() => setAtivo(true)} aria-label={rotulo ? undefined : `Reproduzir vídeo: ${titulo}`}>
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            width="480"
            height="360"
            loading="lazy"
          />
          <svg className="yt-lite-play" viewBox="0 0 68 48" aria-hidden="true">
            <path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#f00" />
            <path d="M45 24 27 14v20z" fill="#fff" />
          </svg>
          {rotulo && <span className="yt-lite-rotulo">{rotulo}</span>}
        </button>
      )}
    </div>
  );
}

export default YoutubeLite;
