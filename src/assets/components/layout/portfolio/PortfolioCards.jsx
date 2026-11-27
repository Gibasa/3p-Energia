import "./PortfolioCards.css";
import { useState } from "react";
import PortfolioDiversos from "./PortfolioDiversos";
import PortfolioEpc from "./PortfolioEpc";

const ABAS = [
  { id: "epc", label: "EPC", Component: PortfolioEpc },
  { id: "diversos", label: "VAREJO", Component: PortfolioDiversos },
];

// As duas abas ficam no HTML; a inativa só é escondida (atributo hidden).
function PortfolioCards() {
  const [selected, setSelected] = useState("epc");

  return (
    <div className="portfolio-cards">
      <div className="portfolio-menu" role="tablist">
        {ABAS.map((aba) => (
          <button
            key={aba.id}
            type="button"
            role="tab"
            id={`aba-${aba.id}`}
            aria-selected={selected === aba.id}
            aria-controls={`painel-${aba.id}`}
            className={`portfolio-menu-link ${selected === aba.id ? "selected" : ""}`}
            onClick={() => setSelected(aba.id)}
          >
            <span className="title">{aba.label}</span>
          </button>
        ))}
      </div>
      <div className="portfolio-content">
        {ABAS.map(({ id, Component }) => (
          <div
            key={id}
            role="tabpanel"
            id={`painel-${id}`}
            aria-labelledby={`aba-${id}`}
            hidden={selected !== id}
          >
            <Component />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PortfolioCards;
