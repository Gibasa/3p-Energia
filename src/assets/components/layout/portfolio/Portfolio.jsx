import "./Portfolio.css"
import PortfolioCards from "./PortfolioCards"
import PortfolioHeader from "./PortfolioHeader"
import Form from "../Form"
import Seo from "../../Seo";

function Portfolio() {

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