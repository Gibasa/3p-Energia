import "./Form.css";
import { MENSAGENS, limpar, useEnvio, validar } from "./formularios";

// Formulário "Apresentação completa do portfólio" (docx R10). O botão do topo
// do Portfólio leva até aqui pela âncora #portfolio-completo.
function Form() {
  const { ref, estado, enviar } = useEnvio("portfolio");

  return (
    <section className="form" id="portfolio-completo">
      <h2>Apresentação completa do portfólio</h2>
      <p className="form-intro">Informe os dados de contato para receber o portfólio completo por e-mail.</p>
      <form ref={ref} onSubmit={enviar} className="form-form">
        <div className="form-group-a">
          <div className="form-group">
            <label htmlFor="pf-nome">Nome</label>
            <input type="text" id="pf-nome" name="nome" placeholder="Digite seu nome" required onInvalid={validar} onInput={limpar} />
          </div>
          <div className="form-group">
            <label htmlFor="pf-email">E-mail</label>
            <input type="email" id="pf-email" name="email" placeholder="Digite seu e-mail" required onInvalid={validar} onInput={limpar} />
          </div>
        </div>
        <div className="form-group-b">
          <div className="form-group">
            <label htmlFor="pf-telefone">Telefone</label>
            <input type="text" id="pf-telefone" name="telefone" placeholder="Digite seu telefone" />
          </div>
          <div className="form-group">
            <label htmlFor="pf-empresa">Empresa</label>
            <input type="text" id="pf-empresa" name="empresa" placeholder="Digite sua empresa" />
          </div>
        </div>
        <div className="form-group-c">
          <div className="form-group">
            <label htmlFor="pf-mensagem">Mensagem</label>
            <textarea id="pf-mensagem" rows={4} name="mensagem" placeholder="Digite sua mensagem"></textarea>
          </div>
        </div>
        <button type="submit" className="form-btn" disabled={estado === "enviando"}>
          {estado === "enviando" ? "Enviando..." : "Solicite o portfólio"}
        </button>
        <p className="form-status" role="status">
          {estado === "ok" && "Pedido de portfólio recebido."}
          {estado === "erro" && MENSAGENS.falha}
        </p>
      </form>
    </section>
  );
}

export default Form;
