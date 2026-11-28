import { Link } from "react-router-dom";
import Seo from "../../Seo";
import PageHeader from "../PageHeader";
import { dims, url } from "../../../../imagens";
import { ABERTURA, SECOES } from "./conteudo";
import { confirmado } from "../../../../conteudo/aguardar";
import "./Solucoes.css";

// Página Soluções (PDF, parte 2): cada serviço é uma seção H2 com texto,
// tópicos, foto com alt e id para o menu, e um botão para o contato com o
// serviço já selecionado no formulário.
function Solucoes() {
  return (
    <div className="solucoes">
      <Seo page="solucoes" />
      <PageHeader>Soluções em geração, transmissão, distribuição e armazenamento de energia</PageHeader>
      <div className="page-body solucoes-body">
        <p className="solucoes-abertura">{ABERTURA}</p>

        {SECOES.map((s, i) => (
          <section className="solucao" id={s.id} key={s.id}>
            <img
              className="solucao-foto"
              src={url(s.imagem)}
              alt={s.alt}
              {...dims(s.imagem)}
              loading={i === 0 ? "eager" : "lazy"}
              style={s.foco ? { objectPosition: s.foco } : undefined}
            />
            <div className="solucao-texto">
              <h2>{s.titulo}</h2>
              <p>{s.texto}</p>
              <ul>
                {s.topicos
                  .filter((t) => !t.aguardar || confirmado(t.aguardar))
                  .map((t) => (
                    <li key={t.texto}>{t.texto}</li>
                  ))}
              </ul>
              <Link to={`/contato/?servico=${s.id}`} className="solucao-btn">
                Fale com a 3P sobre {s.curto}
              </Link>
            </div>
          </section>
        ))}

        <div className="solucoes-fim">
          <Link to="/portfolio/" className="solucao-btn">
            Ver projetos executados
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Solucoes;
