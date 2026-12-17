import { Link } from "react-router-dom";
import Seo from "../../Seo";
import PageHeader from "../PageHeader";
import { dims, url } from "../../../../imagens";
import { ABERTURA, SECOES } from "./conteudo";
import "./Solucoes.css";

// Tópico com um trecho opcional transformado em link
function Topico({ texto, link }) {
  if (!link) return <li>{texto}</li>;
  const [antes, depois] = texto.split(link.trecho);
  return (
    <li>
      {antes}
      <Link to={link.to}>{link.trecho}</Link>
      {depois}
    </li>
  );
}

// Página Soluções (docx R10): cada serviço é uma seção H2 com texto, tópicos,
// foto com alt e id para o menu, e um botão para o Contato com o serviço já
// selecionado no formulário.
function Solucoes() {
  return (
    <div className="solucoes">
      <Seo page="solucoes" />
      <PageHeader>Solução completa em energia</PageHeader>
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
              {s.paragrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ul>
                {s.topicos.map((t) => (
                  <Topico key={t.texto} {...t} />
                ))}
              </ul>
              <Link to={`/contato/?servico=${s.id}`} className="solucao-btn">
                {s.botao}
              </Link>
            </div>
          </section>
        ))}

        <div className="solucoes-fim">
          <Link to="/portfolio/" className="solucao-btn">
            Conheça os projetos executados
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Solucoes;
