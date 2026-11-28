import { dims, url } from "../../../../imagens";
import "./ServicosCards.css";
import { Link } from "react-router-dom";

// Cards curtos (H3 + uma linha) com link para a seção na página Soluções,
// conforme o PDF de ajustes. O texto completo de cada serviço fica em /solucoes/.
const servicos = [
  {
    id: "energia-solar",
    titulo: "Energia solar",
    linha: "Usinas fotovoltaicas em solo, telhado e carport, em EPC BOS ou Full Turnkey.",
    imagem: "/images/servicos/energia-solar.webp",
    alt: "Vista aérea de usina solar fotovoltaica em solo",
  },
  {
    id: "om",
    titulo: "Operação e manutenção (O&M)",
    linha: "Monitoramento remoto, manutenção e relatórios de performance de usinas solares.",
    imagem: "/images/servicos/operacao-e-manutencao.webp",
    alt: "Técnicos com equipamento de segurança inspecionando módulos solares",
  },
  {
    id: "bess",
    titulo: "BESS: armazenamento de energia",
    linha: "Baterias para reduzir o custo na ponta, ampliar capacidade e garantir backup.",
    imagem: "/images/servicos/bess-armazenamento-de-energia.webp",
    alt: "Gabinete de baterias BESS instalado pela 3P Energia",
  },
  {
    id: "subestacoes",
    titulo: "Subestações",
    linha: "Construção, ampliação e retrofit, do projeto à energização.",
    imagem: "/images/servicos/subestacao.webp",
    alt: "Subestação de alta tensão com torres e linhas de transmissão",
  },
  {
    id: "linhas-de-transmissao",
    titulo: "Linhas de transmissão",
    linha: "Linhas aéreas e subterrâneas, da fundação à energização.",
    imagem: "/images/servicos/linhas-de-transmissao.webp",
    alt: "Torres de linha de transmissão ao pôr do sol",
  },
  {
    id: "redes-de-distribuicao",
    titulo: "Redes de distribuição",
    linha: "Redes aéreas e subterrâneas e obras como cooperada Coelba.",
    // Foto provisória: trocar por uma foto de rede de distribuição
    imagem: "/images/servicos/redes-de-distribuicao.webp",
    alt: "Equipe de engenharia da 3P Energia reunida em campo",
  },
];

function ServicosCards() {
  return (
    <div className="servicos-cards">
      {servicos.map((servico) => (
        <article className="card" key={servico.id}>
          {/* O card inteiro é o link para a seção do serviço */}
          <Link to={`/solucoes/#${servico.id}`} className="card-link">
            <div className="card-image">
              <img src={url(servico.imagem)} alt={servico.alt} {...dims(servico.imagem)} loading="lazy" />
              <div className="card-title">
                <h3>{servico.titulo}</h3>
              </div>
            </div>
            <div className="card-content">
              <p>{servico.linha}</p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export default ServicosCards;
