import "./Contato.css";
import { Link } from "react-router-dom";
import ContatoForm from "./ContatoForm";
import PageHeader from "../PageHeader";
import Seo from "../../Seo";
import { CONTATO } from "../../../../nav";

// Página Contato — ajustes do PDF: H1, bloco centralizado e
// bloco "Quer fazer parte do time 3P?" com link para Trabalhe conosco.
function Contato() {
  return (
    <div>
      <Seo page="contato" />
      <PageHeader>Fale com a 3P Energia</PageHeader>
      <div className="page-body contato-pagina">
        <div className="contato">
          <ContatoForm />
          <div className="contato-text">
            <h2>Endereço</h2>
            <p>
              Edifício Civil Towers, Torre Nimbus - 14º andar, Rua Arthur de
              Azevêdo Machado, 1225 - Costa Azul, Salvador - BA, 41760-000
            </p>
            <h2>E-mail</h2>
            <p>contato@3penergia.com</p>
            <h2>Telefone</h2>
            <p>
              <a href={CONTATO.telefoneHref}>{CONTATO.telefone}</a>
            </p>
          </div>
        </div>

        <section className="contato-time">
          <h2>Quer fazer parte do time 3P?</h2>
          <Link to="/trabalhe-conosco/" className="contato-time-btn">
            Trabalhe conosco
          </Link>
        </section>
      </div>
    </div>
  );
}

export default Contato;
