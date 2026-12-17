import "./Contato.css";
import { Link } from "react-router-dom";
import ContatoForm from "./ContatoForm";
import PageHeader from "../PageHeader";
import Seo from "../../Seo";
import { CARREIRAS, CONTATO } from "../../../../nav";

// Perguntas frequentes (docx R10): respostas expansíveis já presentes no HTML.
// A primeira fica aberta (o link "BOS ou Full Turnkey" de Soluções aponta para ela).
const PERGUNTAS = [
  {
    pergunta: "Qual é a diferença entre EPC BOS e EPC Full Turnkey em uma usina solar?",
    resposta:
      "A principal diferença é quem fornece os equipamentos. No EPC BOS, o contratante adquire os equipamentos principais, e a 3P responde pelo projeto, obras civis, montagem e comissionamento. No EPC Full Turnkey, o fornecimento também faz parte do contrato da 3P, que entrega a usina pronta para operar.",
  },
  {
    pergunta: "O que é BESS e para que serve?",
    resposta:
      "BESS significa Battery Energy Storage System, ou sistema de armazenamento de energia em baterias. As baterias podem carregar pela rede ou pela geração solar e fornecer energia em outro horário. Quando o projeto prevê essa função, também atendem cargas prioritárias em caso de interrupção.",
  },
  {
    pergunta: "Quando as baterias podem reduzir a conta de energia?",
    resposta:
      "Em empreendimentos com tarifa por horário, as baterias podem carregar quando a energia custa menos e atender parte do consumo no período mais caro. A estimativa de economia depende das faturas, da curva de carga e do dimensionamento do sistema.",
  },
  {
    pergunta: "O que significa a 3P ser cooperada da Neoenergia Coelba?",
    resposta:
      "A 3P pode executar obras na rede da Neoenergia Coelba de acordo com o projeto aprovado pela concessionária. É o caso, por exemplo, de obras de conexão que exigem instalar estruturas, cabos e equipamentos na rede de distribuição.",
  },
  {
    pergunta: "Em quais regiões a 3P Energia atua?",
    resposta:
      "Há projetos na Bahia, em Pernambuco, no Ceará, em São Paulo, no Paraná, em Santa Catarina, no Rio Grande do Sul e no Distrito Federal. A sede fica em Salvador (BA).",
  },
];

// Página Contato (docx R10): formulário à esquerda e perguntas à direita;
// abaixo, a sede e o bloco de carreiras (#carreiras). No celular: formulário,
// perguntas, sede e carreiras, nessa ordem.
function Contato() {
  return (
    <div>
      <Seo page="contato" />
      <PageHeader>Fale com a 3P Energia</PageHeader>
      <div className="page-body contato-pagina">
        <p className="contato-intro">
          Para solicitar uma proposta ou um estudo de viabilidade, informe a localização do empreendimento
          e o serviço de interesse.
        </p>

        <div className="contato">
          <section className="contato-coluna">
            <h2>Solicite uma proposta</h2>
            <ContatoForm />
          </section>

          <section className="contato-coluna faq" id="perguntas-frequentes">
            <h2>Perguntas frequentes</h2>
            {PERGUNTAS.map((p, i) => (
              <details className="faq-item" key={p.pergunta} open={i === 0}>
                <summary>
                  <h3>{p.pergunta}</h3>
                </summary>
                <p>{p.resposta}</p>
              </details>
            ))}
            <Link to="/portfolio/" className="contato-link-btn">
              Explore o portfólio de obras
            </Link>
          </section>
        </div>

        <section className="contato-sede">
          <h2>Sede em Salvador</h2>
          <address>
            <p>{CONTATO.endereco}</p>
            <p>
              E-mail comercial: <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
            </p>
            <p>
              Telefone: <a href={CONTATO.telefoneHref}>{CONTATO.telefone}</a>
            </p>
          </address>
          <a href={CONTATO.mapa} className="contato-link-btn" target="_blank" rel="noopener noreferrer">
            Veja a localização no mapa
          </a>
        </section>

        <section className="contato-carreiras" id="carreiras">
          <h2>Faça parte do time da 3P Energia</h2>
          <p>
            As vagas são divulgadas no LinkedIn. Para participar de um processo seletivo, consulte as
            oportunidades abertas e preencha o formulário da vaga de interesse.
          </p>
          <div className="carreiras-botoes">
            <a href={CARREIRAS.formulario} className="carreiras-btn carreiras-btn-destaque" target="_blank" rel="noopener noreferrer">
              Veja as vagas e candidate-se
            </a>
            <a href={CARREIRAS.linkedin} className="carreiras-btn" target="_blank" rel="noopener noreferrer">
              Acompanhe as vagas no LinkedIn
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Contato;
