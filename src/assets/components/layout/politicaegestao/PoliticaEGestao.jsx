import "./PoliticaEGestao.css"
import PEGHeader from "./PEGHeader"
import PEGContent from "./PEGContent"
import Seo from "../../Seo";
import { useEffect } from "react";

function PoliticaEGestao() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []); // Sem dependências

    return (
        <div>
            <Seo page="politicaEGestao" />
            <PEGHeader />
            <PEGContent />
        </div>
    )
}

export default PoliticaEGestao