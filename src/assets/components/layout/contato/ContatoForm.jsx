import "./ContatoForm.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SECOES } from "../solucoes/conteudo";
import { MENSAGENS, limpar, useEnvio, validar } from "../formularios";

// Opções de "Serviço de interesse" (docx R10)
const SERVICOS = [...SECOES.map((s) => s.servicoFormulario), "Outro"];

// Formulário comercial "Solicite uma proposta" (docx R10).
function ContatoForm() {
  const { ref, estado, enviar } = useEnvio("contato");
  const { search } = useLocation();

  // Vindo de /solucoes/ (?servico=bess etc.), já deixa o serviço selecionado.
  // Feito depois da hidratação, porque o HTML estático não tem o parâmetro.
  useEffect(() => {
    const id = new URLSearchParams(search).get("servico");
    const secao = SECOES.find((s) => s.id === id);
    if (secao && ref.current) ref.current.servico.value = secao.servicoFormulario;
  }, [search, ref]);

  return (
    <form className="contato-form" ref={ref} onSubmit={enviar}>
      <div className="contato-form-group">
        <div className="contato-form-item">
          <label htmlFor="nome">Nome</label>
          <input type="text" id="nome" name="nome" placeholder="Digite seu nome" required onInvalid={validar} onInput={limpar} />
        </div>
        <div className="contato-form-item">
          <label htmlFor="email">E-mail</label>
          <input type="email" id="email" name="email" placeholder="Digite seu e-mail" required onInvalid={validar} onInput={limpar} />
        </div>
        <div className="contato-form-item">
          <label htmlFor="telefone">Telefone</label>
          <input type="tel" id="telefone" name="telefone" placeholder="Digite seu telefone" />
        </div>
        <div className="contato-form-item">
          <label htmlFor="servico">Serviço de interesse</label>
          <select id="servico" name="servico" defaultValue="" required onInvalid={validar} onChange={limpar}>
            <option value="" disabled>
              Selecione um serviço
            </option>
            {SERVICOS.map((servico) => (
              <option key={servico} value={servico}>
                {servico}
              </option>
            ))}
          </select>
        </div>
        <div className="contato-form-item">
          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            name="mensagem"
            rows={5}
            aria-describedby="mensagem-ajuda"
            placeholder="Digite sua mensagem"
          ></textarea>
          <small id="mensagem-ajuda" className="contato-ajuda">
            Descreva o projeto e indique a cidade e o estado.
          </small>
        </div>
      </div>
      <button className="contato-btn" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando..." : "Envie sua solicitação"}
      </button>
      <p className="contato-status" role="status">
        {estado === "ok" && "Solicitação recebida."}
        {estado === "erro" && MENSAGENS.falha}
      </p>
    </form>
  );
}

export default ContatoForm;
