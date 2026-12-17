import "./Portfolio.css";
import { useState } from "react";
import Form from "../Form";
import PageHeader from "../PageHeader";
import YoutubeLite from "../YoutubeLite";
import Seo from "../../Seo";
import { dims, url } from "../../../../imagens";
import { ABERTURA, SEGMENTOS, USINAS, VIDEOS } from "./conteudo";

// Portfólio — estrutura do docx R10: abertura, "Projetos por segmento"
// (H3 segmentos, H4 obras), "Usinas solares pelo Brasil" (tabela já no HTML,
// só escondida até o clique), vídeos de obras e formulário do portfólio completo.
function Portfolio() {
  const [mostrarUsinas, setMostrarUsinas] = useState(false);

  return (
    <div className="portfolio">
      <Seo page="portfolio" />
      <PageHeader>Há mais de dez anos, a 3P implanta projetos de energia pelo Brasil</PageHeader>
      <div className="page-body portfolio-body">
        <p className="portfolio-abertura">{ABERTURA}</p>
        <div className="portfolio-acao">
          <a href="#portfolio-completo" className="portfolio-btn">
            Solicite nosso portfólio completo
          </a>
        </div>

        <section>
          <h2 className="portfolio-titulo">Projetos por segmento</h2>
          {SEGMENTOS.map((seg, s) => (
            <div className="segmento" key={seg.titulo}>
              <h3 className="segmento-titulo">{seg.titulo}</h3>
              <div className={`cases ${seg.projetos.length < 4 ? "cases-poucos" : ""}`}>
                {seg.projetos.map((p) => (
                  <article className={`case ${p.imagem ? "" : "case-sem-foto"}`} id={p.id} key={p.id}>
                    {p.imagem && (
                      <img
                        className="case-foto"
                        src={url(p.imagem)}
                        alt={p.alt}
                        {...dims(p.imagem)}
                        loading={s === 0 ? "eager" : "lazy"}
                      />
                    )}
                    <div className="case-ficha">
                      <h4>{p.nome}</h4>
                      <p>{p.ficha}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="usinas">
          <h2 className="portfolio-titulo">Usinas solares pelo Brasil</h2>
          <p className="usinas-intro">
            Além das usinas em solo, o portfólio inclui sistemas fotovoltaicos em coberturas de
            empreendimentos comerciais e hospitalares.
          </p>
          <button
            type="button"
            className="outros-btn"
            aria-expanded={mostrarUsinas}
            aria-controls="relacao-usinas"
            onClick={() => setMostrarUsinas((v) => !v)}
          >
            {mostrarUsinas ? "Ocultar a relação de usinas" : "Consulte a relação de usinas"}
          </button>

          <div id="relacao-usinas" hidden={!mostrarUsinas}>
            <table className="outros-tabela">
              <thead>
                <tr>
                  <th scope="col">Empreendimento</th>
                  <th scope="col">Local</th>
                  <th scope="col">Ano</th>
                  <th scope="col">Potência instalada</th>
                </tr>
              </thead>
              <tbody>
                {USINAS.map((u) => (
                  <tr key={u.nome}>
                    <th scope="row">
                      {u.nome}
                      {u.obs && <span className="usina-obs">{u.obs}</span>}
                    </th>
                    {/* campos sem dado confirmado ficam vazios (docx R10) */}
                    <td data-rotulo={u.local ? "Local" : undefined}>{u.local}</td>
                    <td data-rotulo={u.ano ? "Ano" : undefined}>{u.ano}</td>
                    <td data-rotulo={u.potencia ? "Potência instalada" : undefined}>{u.potencia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="videos-obras">
          <h2 className="portfolio-titulo">Obras da 3P em vídeo</h2>
          <div className="videos-lista">
            {VIDEOS.map((v) => (
              <div className="video-obra" key={v.id}>
                <h3>{v.titulo}</h3>
                <p>{v.legenda}</p>
                <YoutubeLite id={v.id} titulo={v.titulo} rotulo={v.botao} />
              </div>
            ))}
          </div>
        </section>
      </div>
      <Form />
    </div>
  );
}

export default Portfolio;
