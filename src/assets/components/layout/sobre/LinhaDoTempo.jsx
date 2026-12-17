import { useCallback, useEffect, useRef, useState } from "react";
import "./LinhaDoTempo.css";

// "Uma década em energia" (docx R10, layout recomendado): fundo verde, textos
// brancos e linha laranja ligando os anos. Carrossel horizontal que avança
// sozinho com tempo para leitura, com pausa e setas; no celular, um marco por
// vez com navegação por toque. Com movimento reduzido, começa pausado.
// Todos os marcos estão no HTML; o carrossel só desloca a faixa.
const MARCOS = [
  { ano: "2016", texto: "A Civil Construtora cria a Civil Eco para desenvolver projetos de energia renovável." },
  { ano: "2018", texto: "O quadro societário é ampliado com a entrada de novos investidores." },
  { ano: "2019", texto: "O projeto Bônus Solar, realizado em parceria com a Neoenergia, alcança 700 instalações em um ano." },
  { ano: "2020", texto: "Em Petrolina (PE), a empresa constrói sua primeira usina de geração remota, com 3,4 MWp de potência instalada." },
  { ano: "2024", texto: "A potência solar instalada supera 100 MWp, com usinas em diferentes regiões do país." },
  { ano: "2025", texto: "A atuação se estende à infraestrutura de alta tensão e ao armazenamento de energia em baterias." },
  { ano: "2026", texto: "A potência solar instalada ultrapassa 150 MWp. A empresa consolida sua atuação em alta tensão e armazenamento em baterias." },
];

const INTERVALO = 7000; // tempo de leitura de cada parada

function LinhaDoTempo() {
  const trilhoRef = useRef(null);
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);
  const toque = useRef(null);

  // Quantos marcos cabem na tela (definido no CSS por --visiveis)
  const maxIndice = useCallback(() => {
    const el = trilhoRef.current;
    const visiveis = el ? parseInt(getComputedStyle(el).getPropertyValue("--visiveis"), 10) || 1 : 1;
    return Math.max(0, MARCOS.length - visiveis);
  }, []);

  const ir = useCallback(
    (delta) => setIndice((i) => {
      const max = maxIndice();
      const novo = i + delta;
      if (novo > max) return 0; // volta ao início
      if (novo < 0) return max;
      return novo;
    }),
    [maxIndice]
  );

  // Movimento reduzido: começa pausado
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPausado(true);
  }, []);

  useEffect(() => {
    if (pausado) return;
    const t = setInterval(() => ir(1), INTERVALO);
    return () => clearInterval(t);
  }, [pausado, ir]);

  // Ao mudar o tamanho da tela, não deixa o índice passar do fim
  useEffect(() => {
    const ajustar = () => setIndice((i) => Math.min(i, maxIndice()));
    window.addEventListener("resize", ajustar);
    return () => window.removeEventListener("resize", ajustar);
  }, [maxIndice]);

  const inicioToque = (e) => (toque.current = e.touches[0].clientX);
  const fimToque = (e) => {
    if (toque.current === null) return;
    const dx = e.changedTouches[0].clientX - toque.current;
    if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
    toque.current = null;
  };

  return (
    <section className="linha-do-tempo" aria-labelledby="titulo-linha-do-tempo">
      <h2 id="titulo-linha-do-tempo">Uma década em energia</h2>

      <div
        className="ldt-janela"
        role="region"
        aria-roledescription="carrossel"
        aria-label="Marcos da 3P Energia de 2016 a 2026"
        onTouchStart={inicioToque}
        onTouchEnd={fimToque}
      >
        <ol className="ldt-trilho" ref={trilhoRef} style={{ "--i": indice }}>
          {MARCOS.map((m) => (
            <li className="ldt-marco" key={m.ano}>
              <h3>{m.ano}</h3>
              <span className="ldt-ponto" aria-hidden="true" />
              <p>{m.texto}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="ldt-controles">
        <button type="button" className="ldt-btn" onClick={() => ir(-1)} aria-label="Voltar um marco">
          ‹
        </button>
        <button
          type="button"
          className="ldt-btn ldt-pausa"
          onClick={() => setPausado((p) => !p)}
          aria-pressed={pausado}
        >
          {pausado ? "Reproduzir" : "Pausar"}
        </button>
        <button type="button" className="ldt-btn" onClick={() => ir(1)} aria-label="Avançar um marco">
          ›
        </button>
      </div>
    </section>
  );
}

export default LinhaDoTempo;
