// Itens marcados [AGUARDAR] no PDF de ajustes: dependem de confirmação da 3P.
// Todo texto que usa um desses dados consulta esta lista; enquanto
// `confirmado` for false, o site mostra a versão sem o dado.
// Para publicar: troque `confirmado` para true e rode o build.
// (Lista espelhada em PENDENCIAS-CLIENTE.md, seção "Itens [AGUARDAR] do PDF".)

export const AGUARDAR = {
  mwpInstalados: {
    confirmado: false,
    dado: "Mais de 150 MWp instalados em usinas fotovoltaicas",
    onde: "Sobre (Quem somos), Soluções (Energia solar) e, depois, home",
  },
  tensoesSubestacoes: {
    confirmado: false,
    dado: "Subestações em 69 kV, 138 kV e 230 kV",
    onde: "Soluções (Subestações)",
  },
  potenciaJaguaribe: {
    confirmado: false,
    dado: "UFV Jaguaribe I e II: 6.804,00 kWp (valor que estava no site antigo)",
    onde: "Portfólio (lista Ver outros cases)",
  },
};

// Itens [AGUARDAR] cujo valor ainda não existe (a 3P precisa informar):
// ano e potência de Otima BRT e Hospital da Mulher, local e ano das usinas
// antigas e potência do FV nos BESS. No site aparecem como "—" até chegarem.

export const confirmado = (chave) => AGUARDAR[chave].confirmado;
