import "./ContatoForm.css";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { registrarEvento } from "../../../../analytics";
import { SECOES } from "../solucoes/conteudo";

// Opções de "Serviço de interesse" conforme o PDF (seção Contato)
const SERVICOS = [...SECOES.map((s) => s.servicoFormulario), "Outro"];

function ContatoForm() {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const { search } = useLocation();

  // Vindo de /solucoes/ (?servico=bess etc.), já deixa o serviço selecionado.
  // Feito depois da hidratação, porque o HTML estático não tem o parâmetro.
  useEffect(() => {
    const id = new URLSearchParams(search).get("servico");
    const secao = SECOES.find((s) => s.id === id);
    if (secao && form.current) form.current.servico.value = secao.servicoFormulario;
  }, [search]);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    emailjs
      .sendForm(
        "formulario",
        "template_1ij40gp",
        form.current,
        "A32d2n7NNoYhUf1IS"
      )
      .then(
        (result) => {
          setIsSent(true);
          registrarEvento("envio_formulario", { formulario: "contato" });
          setIsSending(false);
          setTimeout(() => setIsSent(false), 5000);
        },
        (error) => {
          setIsSending(false);
          alert("Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.");
        }
      );
    e.target.reset();
  };
  return (
    <form className="contato-form" ref={form} onSubmit={sendEmail}>
      <div className="contato-form-group">
        <div className="contato-form-item">
          <label htmlFor="nome">Nome</label>
          <input type="text" id="nome" placeholder="Digite seu nome" name="nome" />
        </div>
        <div className="contato-form-item">
          <label htmlFor="email">E-mail</label>
          <input type="email" id="email" placeholder="Digite seu email" name="email" />
        </div>
        <div className="contato-form-item">
          <label htmlFor="telefone">Telefone</label>
          <input type="tel" id="telefone" placeholder="Digite seu telefone" name="telefone" />
        </div>
        <div className="contato-form-item">
          <label htmlFor="servico">Serviço de Interesse</label>
          <select id="servico" name="servico" defaultValue="" required>
            <option value="" disabled>Selecione um serviço</option>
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
            rows={4}
            placeholder="Digite sua mensagem"
            name="mensagem"
          ></textarea>
        </div>
      </div>
      <button className="contato-btn" disabled={isSending}>
        {isSending ? "Enviando..." : "Enviar"}
      </button>
      {isSent && <p className="success-message" style={{ color: '#047060', fontWeight: 'bold', marginTop: '15px', textAlign: 'center' }}>Mensagem enviada com sucesso! Em breve retornaremos o contato.</p>}
    </form>
  );
}

export default ContatoForm;
