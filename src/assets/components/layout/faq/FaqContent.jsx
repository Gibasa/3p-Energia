import "./FaqContent.css";

// Perguntas frequentes — textos do PDF "Ajustes do site 3P Energia" (parte 2).
// O PDF pede respostas visíveis no HTML, por isso não há acordeão.
const PERGUNTAS = [
  {
    pergunta: "Qual a diferença entre EPC BOS e EPC Full Turnkey?",
    resposta:
      "No EPC BOS, a 3P executa projeto, obra civil, montagem e comissionamento, e o contratante fornece os equipamentos principais. No Full Turnkey, a 3P entrega a usina pronta, incluindo os equipamentos.",
  },
  {
    pergunta: "O que é um sistema BESS?",
    resposta:
      "É um sistema de baterias que armazena energia para uso em outro momento. Em empresas, reduz o custo no horário de ponta, cobre picos de demanda, amplia a capacidade e garante backup.",
  },
  {
    pergunta: "Um BESS reduz a conta de energia?",
    resposta:
      "Depende do perfil de consumo e da tarifa. Em consumidores com tarifa horária, a bateria desloca o consumo da ponta para fora da ponta. A viabilidade é calculada a partir das faturas e da curva de carga.",
  },
  {
    pergunta: "O que significa a 3P ser cooperada Coelba?",
    resposta:
      "A 3P está habilitada a executar obras na rede da concessionária, com aprovação e conformidade técnica. Isso reduz a espera por cronogramas da distribuidora em obras de conexão.",
  },
  {
    pergunta: "A 3P atende fora da Bahia?",
    resposta:
      "Sim. A 3P tem obras na Bahia, Pernambuco, Ceará, São Paulo, Paraná, Santa Catarina, Rio Grande do Sul e Distrito Federal.",
  },
];

function FaqContent() {
  return (
    <div className="faq-content">
      {PERGUNTAS.map((p) => (
        <section className="faq-item" key={p.pergunta}>
          <h2>{p.pergunta}</h2>
          <p>{p.resposta}</p>
        </section>
      ))}
    </div>
  );
}

export default FaqContent;
