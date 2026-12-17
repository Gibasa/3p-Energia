import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { registrarEvento } from "../../../analytics";

// Envio pelo EmailJS e mensagens dos formulários (docx R10).
const EMAILJS = { servico: "formulario", template: "template_1ij40gp", chave: "A32d2n7NNoYhUf1IS" };

export const MENSAGENS = {
  obrigatorio: "Preencha este campo para continuar.",
  emailInvalido: "Informe um e-mail válido.",
  falha: "Não foi possível concluir o envio. Tente novamente.",
};

// Mensagens de validação do navegador em português, no texto do docx.
// Uso: <input required onInvalid={validar} onInput={limpar} />
export function validar(e) {
  const c = e.target;
  if (c.validity.valueMissing) c.setCustomValidity(MENSAGENS.obrigatorio);
  else if (c.validity.typeMismatch) c.setCustomValidity(MENSAGENS.emailInvalido);
}
export function limpar(e) {
  e.target.setCustomValidity("");
}

// Estado do envio: "enviando" | "ok" | "erro" | null
export function useEnvio(formulario) {
  const ref = useRef(null);
  const [estado, setEstado] = useState(null);

  const enviar = (e) => {
    e.preventDefault();
    setEstado("enviando");
    emailjs.sendForm(EMAILJS.servico, EMAILJS.template, ref.current, EMAILJS.chave).then(
      () => {
        setEstado("ok");
        registrarEvento("envio_formulario", { formulario });
        ref.current.reset();
      },
      () => setEstado("erro")
    );
  };

  return { ref, estado, enviar };
}
