import "./Faq.css"
import FaqContent from "./FaqContent"
import FaqHeader from "./FaqHeader"
import Seo from "../../Seo";

function Faq() {
    return (
        <div className="faq">
            <Seo page="perguntasFrequentes" />
            <FaqHeader />
            <FaqContent />
        </div>
    )
}

export default Faq