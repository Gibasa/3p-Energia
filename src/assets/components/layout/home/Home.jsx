import "./Home.css";
import Banner from "./Banner";
import Numeros from "./Numeros";
import QuemSomos from "./QuemSomos";
import Servicos from "./Servicos";
import ProjetosDestaque from "./ProjetosDestaque";
import Clientes from "./Clientes";
import Seo from "../../Seo";

// Ordem das seções conforme o docx R10: Banner → A 3P em números (com mapa) →
// Sobre a 3P Energia → Soluções → Conheça nossos projetos → Empresas que confiam.
// O vídeo institucional entra quando o link chegar; os vídeos de obra ficam no Portfólio.
function Home() {
  return (
    <div className="home">
      <Seo page="home" />
      <Banner />
      <Numeros />
      <QuemSomos />
      <Servicos />
      <ProjetosDestaque />
      <Clientes />
    </div>
  );
}

export default Home;
