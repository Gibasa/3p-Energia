import { useEffect, useRef, useState } from "react";
import { dims, url } from "../../../../imagens";
import { confirmado } from "../../../../conteudo/aguardar";
import IconesEnergia from "./IconesEnergia";
import "./Numeros.css";

// "A 3P em números" (docx R10): quatro contadores + mapa de presença.
const INDICADORES = [
  { chave: "mwpInstalados", valor: 150, unidade: "MWp", legenda: "de potência solar instalada" },
  { valor: 300, unidade: "mil", legenda: "módulos fotovoltaicos instalados" },
  { valor: 1, unidade: "MWh", legenda: "de capacidade de armazenamento em baterias (BESS)" },
  { valor: 150, unidade: "MVA", legenda: "em obras de subestações" },
].filter((i) => !i.chave || confirmado(i.chave));

// Anima só o número quando o bloco entra na tela. O HTML estático já traz o
// valor final; sem animação (movimento reduzido ou bloco já visível) ele fica como está.
function Contador({ valor }) {
  const ref = useRef(null);
  const [atual, setAtual] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduzir || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // já visível: não anima

    setAtual(0);
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const inicio = performance.now();
      const duracao = 1400;
      const passo = (t) => {
        const p = Math.min(1, (t - inicio) / duracao);
        setAtual(Math.round(valor * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [valor]);

  return (
    <span className="contador-numero" ref={ref}>
      <span aria-hidden="true">{atual}</span>
      <span className="visualmente-oculto">{valor}</span>
    </span>
  );
}

function Numeros() {
  // Com a potência confirmada, ela vira o número em destaque; os demais ficam abaixo.
  const destaque = INDICADORES[0].chave ? INDICADORES[0] : null;
  const demais = destaque ? INDICADORES.slice(1) : INDICADORES;

  return (
    <section className="numeros" id="numeros">
      <div className="numeros-texto">
        <h2>A 3P em números</h2>
        <p>
          A 3P Energia já realizou projetos em quatro regiões do Brasil. Do Nordeste ao Sul, as obras
          incluem usinas solares, sistemas de armazenamento em baterias e instalações de alta tensão.
        </p>
        {/* Potência instalada em destaque, como no site original */}
        {destaque && (
          <div className="numero-destaque">
            <span className="destaque-topo">
              <IconesEnergia className="destaque-icones" />
              <span className="destaque-mais">Mais de</span>
            </span>
            <span className="destaque-valor">
              <Contador valor={destaque.valor} /> <span className="destaque-unidade">{destaque.unidade}</span>
            </span>
            <span className="destaque-legenda">{destaque.legenda}</span>
          </div>
        )}
        <ul className="contadores">
          {demais.map((i) => (
            <li key={i.unidade + i.valor}>
              <span className="contador-mais">Mais de</span>
              <span className="contador-valor">
                <Contador valor={i.valor} /> <span className="contador-unidade">{i.unidade}</span>
              </span>
              <span className="contador-legenda">{i.legenda}</span>
            </li>
          ))}
        </ul>
      </div>

      <figure className="numeros-mapa">
        <div className="mapa-area">
          <img
            src={url("/images/mapa-presenca-3p.webp")}
            alt="Mapa do Brasil com BA, PE, CE, SP, PR, SC, RS e DF destacados e a sede em Salvador"
            {...dims("/images/mapa-presenca-3p.webp")}
          />
          {/* Sede em Salvador (posição aproximada sobre o mapa) */}
          <span className="mapa-sede" style={{ left: "85.6%", top: "46%" }} aria-hidden="true">
            <span className="mapa-sede-ponto" />
            <span className="mapa-sede-nome">Salvador (sede)</span>
          </span>
        </div>
        <figcaption>Presença da 3P Energia no Brasil</figcaption>
      </figure>
    </section>
  );
}

export default Numeros;
