import "./Contato.css";
import ContatoForm from "./ContatoForm";
import ContatoHeader from "./ContatoHeader";
import Seo from "../../Seo";

function Contato() {

  return (
    <div>
      <Seo page="contato" />
      <ContatoHeader />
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
          <p>+55 (71) 3241-5211</p>
        </div>
      </div>
    </div>
  );
}

export default Contato;
