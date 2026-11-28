import { Link } from "react-router-dom";
import { dims, url } from "../../../../imagens";
import "./ProjetosDestaque.css";

// Projetos em destaque (PDF): substituem os cards UFV PE II e Sistema BESS CT.
// Textos do PDF; cada card leva ao portfólio. Sem foto ainda: card só com texto.
const PROJETOS = [
  {
    nome: "UFV Juazeiro",
    categoria: "Energia solar",
    linha: "7.021 kWp em Juazeiro (BA), EPC BOS com tracker.",
    imagem: "/images/portfolio/epc/ufv-juazeiro.webp",
    alt: "Vista aérea da UFV Juazeiro, usina solar com tracker em Juazeiro (BA)",
  },
  {
    nome: "SE Areia Branca",
    categoria: "Subestação",
    linha: "69 kV e 50 MVA em Lauro de Freitas (BA).",
    imagem: null,
  },
  {
    nome: "BESS Civil Towers",
    categoria: "BESS",
    linha: "215 kWh em edifício comercial em Salvador (BA).",
    imagem: null,
  },
];

function ProjetosDestaque() {
  return (
    <section className="projetos-destaque">
      <h2>Projetos em destaque</h2>
      <div className="projetos-lista">
        {PROJETOS.map((p) => (
          <article className={`projeto ${p.imagem ? "" : "projeto-sem-foto"}`} key={p.nome}>
            <Link to="/portfolio/" className="projeto-link">
              {p.imagem && (
                <img className="projeto-foto" src={url(p.imagem)} alt={p.alt} {...dims(p.imagem)} loading="lazy" />
              )}
              <div className="projeto-texto">
                <span className="projeto-categoria">{p.categoria}</span>
                <h3>{p.nome}</h3>
                <p>{p.linha}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <Link to="/portfolio/" className="projetos-btn">
        Conheça nosso portfólio
      </Link>
    </section>
  );
}

export default ProjetosDestaque;
