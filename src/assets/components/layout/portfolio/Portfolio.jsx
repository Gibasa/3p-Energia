import "./Portfolio.css"
import PortfolioCards from "./PortfolioCards"
import PortfolioHeader from "./PortfolioHeader"
import Form from "../Form"
import Seo from "../../Seo";
import { useEffect } from "react"

function Portfolio() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []); // Sem dependências

    return (
        <div className="portfolio">
            <Seo page="portfolio" />
            <PortfolioHeader />
            <PortfolioCards />
            <Form />
        </div>
    )
}

export default Portfolio