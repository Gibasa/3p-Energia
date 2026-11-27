import "./Home.css"
import Banner from "./Banner"
import Servicos from "./Servicos"
import CooperadaCoelba from "./CooperadaCoelba"
import QuemSomos from "./QuemSomos"
import Mapa from "./Mapa"
import Clientes from "./Clientes"
import Video from "./Video"
import Seo from "../../Seo";

function Home() {

    return (
        <div className="home">
            <Seo page="home" />
            <Banner />
            <QuemSomos />
            <Mapa />
            <Servicos />
            <CooperadaCoelba />
            <Video />
            <Clientes />
        </div>
    )
}

export default Home