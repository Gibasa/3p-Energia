import "./Portfolio.css";
import { useState } from "react";
import Form from "../Form";
import PageHeader from "../PageHeader";
import Seo from "../../Seo";
import { dims, url } from "../../../../imagens";
import { ABERTURA, CASES, OUTROS } from "./conteudo";

const VAZIO = "—"; // dado [AGUARDAR] ainda não informado

// Portfólio — estrutura do PDF: texto de abertura, cases em destaque
// (foto + ficha, com etiqueta de categoria) e "Ver outros cases" (lista
// simples, já no HTML e só escondida até o clique).
function Portfolio() {
  const [mostrarOutros, setMostrarOutros] = useState(false);

  return (
    <div className="portfolio">
      <Seo page="portfolio" />
      <PageHeader>Portfólio de obras em geração, armazenamento e alta tensão</PageHeader>
      <div className="page-body portfolio-body">
        <p className="portfolio-abertura">{ABERTURA}</p>

        <section>
          <h2 className="portfolio-titulo">Cases em destaque</h2>
          <div className="cases">
            {CASES.map((c, i) => (
              <article className={`case ${c.imagem ? "" : "case-sem-foto"}`} key={c.nome}>
                {c.imagem && (
                  <img
                    className="case-foto"
                    src={url(c.imagem)}
                    alt={c.alt}
                    {...dims(c.imagem)}
                    loading={i < 3 ? "eager" : "lazy"}
                  />
                )}
                <div className="case-ficha">
                  <span className="case-categoria">{c.categoria}</span>
                  <h3>{c.nome}</h3>
                  <p className="case-local">{c.local}</p>
                  <ul>
                    {c.dados.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="outros">
          <button
            type="button"
            className="outros-btn"
            aria-expanded={mostrarOutros}
            aria-controls="outros-cases"
            onClick={() => setMostrarOutros((v) => !v)}
          >
            {mostrarOutros ? "Ocultar outros cases" : "Ver outros cases"}
          </button>

          <div id="outros-cases" hidden={!mostrarOutros}>
            <h2 className="portfolio-titulo">Outros cases</h2>
            <table className="outros-tabela">
              <thead>
                <tr>
                  <th scope="col">Usina</th>
                  <th scope="col">Local</th>
                  <th scope="col">Ano</th>
                  <th scope="col">Potência</th>
                </tr>
              </thead>
              <tbody>
                {OUTROS.map((o) => (
                  <tr key={o.usina}>
                    <th scope="row">{o.usina}</th>
                    <td data-rotulo="Local">{o.local ?? VAZIO}</td>
                    <td data-rotulo="Ano">{o.ano ?? VAZIO}</td>
                    <td data-rotulo="Potência">{o.potencia ?? VAZIO}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <Form />
    </div>
  );
}

export default Portfolio;
