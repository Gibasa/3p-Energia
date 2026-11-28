import Seo from "../../Seo";
import PageHeader from "../PageHeader";
import { QUEM_SOMOS } from "../../../../conteudo/quemSomos";
import "./Sobre.css";

// Página Sobre — textos do PDF "Ajustes do site 3P Energia" (parte 2).
const HISTORIA = [
  { ano: "2016", texto: "A 3P Energia nasce dentro da Civil Construtora, com a fundação da Civil Eco." },
  { ano: "2018", texto: "Entrada dos sócios Grupo Civil, Igaratá Participações e Barcino Esteve." },
  { ano: "2019", texto: "Projeto Bônus Solar, em parceria com a Neoenergia, com 700 instalações em um ano." },
  { ano: "2020", texto: "Primeira usina remota, UFV PE II, com 3,4 MWp em Petrolina (PE)." },
  { ano: "2024", texto: "Mais de 100 MWp instalados em projetos em diferentes estados." },
  { ano: "2025", texto: "Entrada em alta tensão e BESS: subestações, linhas de transmissão e armazenamento." },
  { ano: "2026", texto: "SE Areia Branca, LD 69 kV Irecê e sistemas BESS no Civil Towers e no Alameda Vert." },
];

const COMO_TRABALHAMOS = [
  {
    titulo: "Origem em engenharia e construção",
    texto: "Equipe própria, sistema de gestão da qualidade e foco em saúde e segurança.",
  },
  {
    titulo: "Orçamento fundamentado",
    texto: "Layout básico, levantamento de quantitativos e orçamento alinhado ao cronograma e ao histograma da obra.",
  },
  {
    titulo: "Controle de custos",
    texto: "Acompanhamento do índice de custo e gerenciamento do valor agregado durante a obra.",
  },
  {
    titulo: "Tecnologia",
    texto: "Modelagem BIM, automação e sistemas de monitoramento.",
  },
];

function Sobre() {
  return (
    <div className="sobre">
      <Seo page="sobre" />
      <PageHeader>Sobre a 3P Energia</PageHeader>
      <div className="page-body sobre-body">
        <div className="sobre-intro">
          {QUEM_SOMOS.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <section className="sobre-secao">
          <h2>Nossa história</h2>
          <ol className="historia">
            {HISTORIA.map((h) => (
              <li key={h.ano}>
                <h3>{h.ano}</h3>
                <p>{h.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="sobre-secao">
          <h2>Como trabalhamos</h2>
          <ul className="como-trabalhamos">
            {COMO_TRABALHAMOS.map((c) => (
              <li key={c.titulo}>
                <h3>{c.titulo}</h3>
                <p>{c.texto}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default Sobre;
