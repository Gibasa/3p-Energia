import "./Home.css";
import Banner from "./Banner";
import Mapa from "./Mapa";
import QuemSomos from "./QuemSomos";
import Servicos from "./Servicos";
import Video from "./Video";
import ProjetosDestaque from "./ProjetosDestaque";
import Clientes from "./Clientes";
import Seo from "../../Seo";

// Ordem das seções conforme o PDF: Banner → Números → Quem somos →
// Soluções → 3P em campo → Projetos em destaque → Empresas atendidas.
// O bloco de números (Mapa, "+125 MWp") está com o conteúdo antigo até a 3P
// confirmar os números novos do PDF ([AGUARDAR]).
function Home() {
  return (
    <div className="home">
      <Seo page="home" />
      <Banner />
      <Mapa />
      <QuemSomos />
      <Servicos />
      <Video />
      <ProjetosDestaque />
      <Clientes />
    </div>
  );
}

export default Home;
