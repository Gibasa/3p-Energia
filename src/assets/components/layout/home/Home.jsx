import "./Home.css"
import Banner from "./Banner"
import Servicos from "./Servicos"
import CooperadaCoelba from "./CooperadaCoelba"
import QuemSomos from "./QuemSomos"
import Mapa from "./Mapa"
import Clientes from "./Clientes"
import Video from "./Video"
import Seo from "../../Seo";
import { useEffect } from "react"

function Home() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []); // Sem dependências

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