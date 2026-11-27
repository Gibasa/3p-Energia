import Seo from "../../Seo";
import PageHeader from "../PageHeader";

// Esqueleto: cada serviço vira uma seção H2 com id (energia-solar, om, bess,
// subestacoes, linhas-de-transmissao, redes-de-distribuicao) na fase de conteúdo.
function Solucoes() {
  return (
    <div className="solucoes">
      <Seo page="solucoes" />
      <PageHeader>Soluções em geração, transmissão, distribuição e armazenamento de energia</PageHeader>
      <div className="page-body">
        <p>Conteúdo em produção.</p>
      </div>
    </div>
  );
}

export default Solucoes;
