import { dims, url } from "../../../../imagens";
import { confirmado } from "../../../../conteudo/aguardar";
import "./ServicosCards.css";
import { Link } from "react-router-dom";

// Seis cards de soluções da Home (docx R10). O próprio título é o link para a
// seção correspondente em /solucoes/. O visual definitivo depende dos quadros
// das páginas 6 e 7 do portfólio R14 (pendente).
const servicos = [
  {
    id: "energia-solar",
    titulo: "Energia Solar",
    itens: [
      "Projetos fotovoltaicos nos modelos Rooftop, Solo e Carport.",
      "Execução em formato EPC completo: BOS ou Full Turnkey.",
      "Geração On Grid, Off Grid e Zero Grid.",
    ],
    imagem: "/images/servicos/energia-solar.webp",
    alt: "Vista aérea de usina solar fotovoltaica em solo",
  },
  {
    id: "om",
    titulo: "O&M",
    subtitulo: "Operação e Manutenção",
    itens: [
      "Centro de operação com monitoramento remoto das UFVs.",
      "Manutenção preventiva e corretiva.",
      "Relatórios técnicos, indicadores e performance.",
    ],
    imagem: "/images/servicos/operacao-e-manutencao.webp",
    alt: "Técnicos com equipamento de segurança inspecionando módulos solares",
  },
  {
    id: "bess",
    titulo: "BESS",
    subtitulo: "Armazenamento de Energia",
    itens: [
      "Otimização do consumo energético.",
      "Expansão da capacidade de energia.",
      "Backup de energia.",
      "Gestão de custo por período tarifário.",
    ],
    imagem: "/images/servicos/bess-armazenamento-de-energia.webp",
    alt: "Gabinete de baterias BESS instalado pela 3P Energia",
  },
  {
    id: "subestacoes",
    titulo: "Subestação de Energia",
    itens: [
      confirmado("tensoesSubestacoes")
        ? "Construção, ampliação e retrofit em 69 kV, 138 kV e 230 kV."
        : "Construção, ampliação e retrofit.", // tensões aguardando confirmação técnica
      "Projetos, obras civis e montagem eletromecânica.",
      "Testes, comissionamento e energização.",
    ],
    imagem: "/images/servicos/subestacao.webp",
    alt: "Subestação de alta tensão com torres e linhas de transmissão",
  },
  {
    id: "linhas-de-transmissao",
    titulo: "Linha de Transmissão",
    itens: [
      "Engenharia e implantação de linhas de transmissão aéreas e subterrâneas.",
      "Montagem eletromecânica de torres, cabos e equipamentos.",
      "Testes, comissionamento e energização.",
    ],
    imagem: "/images/servicos/linhas-de-transmissao.webp",
    alt: "Torres de linha de transmissão ao pôr do sol",
  },
  {
    id: "redes-de-distribuicao",
    titulo: "Rede de Distribuição",
    itens: [
      "Projeto e implantação de redes de distribuição aéreas e subterrâneas.",
      "Montagem de estruturas, cabos e equipamentos.",
      "Comissionamento e integração com concessionárias.",
    ],
    // Foto provisória: trocar por uma foto de rede de distribuição
    imagem: "/images/servicos/redes-de-distribuicao.webp",
    alt: "Equipe de engenharia da 3P Energia reunida em campo",
  },
];

function ServicosCards() {
  return (
    <div className="servicos-cards">
      {servicos.map((s) => (
        <article className="servico-card" key={s.id}>
          <img src={url(s.imagem)} alt={s.alt} {...dims(s.imagem)} loading="lazy" />
          <div className="servico-card-corpo">
            <h3>
              <Link to={`/solucoes/#${s.id}`}>{s.titulo}</Link>
            </h3>
            {s.subtitulo && <p className="servico-card-subtitulo">{s.subtitulo}</p>}
            <ul>
              {s.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ServicosCards;
