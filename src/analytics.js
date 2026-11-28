// Eventos de conversão para o Google Tag Manager (item 5 do PDF de ajustes).
// Os eventos vão para o dataLayer; no GTM, cada um vira um acionador
// (gatilho de "Evento personalizado") e uma conversão no GA4:
//   envio_formulario  — formulário enviado com sucesso (parâmetro: formulario)
//   clique_telefone   — clique em link tel:
//   clique_whatsapp   — clique em link do WhatsApp

export function registrarEvento(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

// Um único ouvinte para todos os links de telefone/WhatsApp do site.
export function ouvirCliquesDeContato() {
  const onClick = (e) => {
    const link = e.target.closest && e.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (href.startsWith("tel:")) registrarEvento("clique_telefone", { telefone: href.slice(4) });
    else if (/wa\.me|whatsapp\.com/.test(href)) registrarEvento("clique_whatsapp");
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
