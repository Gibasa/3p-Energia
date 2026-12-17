import { Link } from "react-router-dom";
import { dims, url } from "../../../../imagens";
import "./ProjetosDestaque.css";

// "Conheça nossos projetos" (docx R10). Cada card leva à ficha do projeto
// no portfólio (âncora com o id do projeto). Sem foto ainda: card só com texto.
const PROJETOS = [
  {
    id: "ufv-juazeiro",
    nome: "UFV Juazeiro",
    texto: "Usina solar de 7.021 kWp em Juazeiro (BA), com 11.900 módulos instalados em estruturas que acompanham a posição do sol.",
    imagem: "/images/portfolio/epc/ufv-juazeiro.webp",
    alt: "Fileiras de módulos solares da UFV Juazeiro, na Bahia",
  },
  {
    id: "se-areia-branca",
    nome: "SE Areia Branca",
    texto: "Subestação de 69 kV e 50 MVA em Lauro de Freitas (BA). O projeto ocupa uma área de 16 mil m².",
    imagem: null,
  },
  {
    id: "bess-civil-towers",
    nome: "BESS Civil Towers",
    texto: "No edifício comercial em Salvador (BA), baterias com capacidade de 215 kWh armazenam energia gerada na cobertura do estacionamento.",
    imagem: null,
  },
  {
    id: "ufv-aterro-bandeirantes",
    nome: "UFV Aterro Bandeirantes",
    texto: "Usina solar com 4.480 módulos em estruturas fixas, implantada na área do Aterro Bandeirantes, em São Paulo (SP).",
    imagem: null,
  },
];

function ProjetosDestaque() {
  return (
    <section className="projetos-destaque">
      <h2>Conheça nossos projetos</h2>
      <div className="projetos-lista">
        {PROJETOS.map((p) => (
          <article className={`projeto ${p.imagem ? "" : "projeto-sem-foto"}`} key={p.nome}>
            <Link to={`/portfolio/#${p.id}`} className="projeto-link">
              {p.imagem && (
                <img className="projeto-foto" src={url(p.imagem)} alt={p.alt} {...dims(p.imagem)} loading="lazy" />
              )}
              <div className="projeto-texto">
                <h3>{p.nome}</h3>
                <p>{p.texto}</p>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <Link to="/portfolio/" className="projetos-btn">
        Veja mais projetos
      </Link>
    </section>
  );
}

export default ProjetosDestaque;
