// Dados que dependem de confirmação da 3P antes de aparecer no site.
// Todo texto que usa um desses dados consulta esta lista; enquanto
// `confirmado` for false, o site mostra a versão sem o dado.
// Para publicar: troque `confirmado` para true e rode o build.
// (Lista espelhada em PENDENCIAS-CLIENTE.md.)

export const AGUARDAR = {
  mwpInstalados: {
    confirmado: true, // docx R10: "Potência solar instalada atualizada pelo Marketing em 11/12/2026"
    dado: "Mais de 150 MWp instalados em usinas fotovoltaicas",
    motivo: "Confirmado no docx R10.",
  },
  tensoesSubestacoes: {
    confirmado: false,
    dado: "Subestações em 69 kV, 138 kV e 230 kV",
    motivo: "O docx R10 pede conferir as tensões de atuação em subestações antes de publicar.",
  },
  potenciaAterro: {
    confirmado: false,
    dado: "UFV Aterro Bandeirantes: 3,2 MWp",
    motivo: "A apresentação indica 3,20 kWp e a prévia 3,2 MWp; o docx pede confirmar com a equipe técnica.",
  },
  potenciaBess: {
    confirmado: false,
    dado: "BESS Civil Towers e Alameda Vert: potência de 108 kW",
    motivo: "A apresentação indica 108 kWp e o briefing 108 kW; o docx pede confirmar com a equipe técnica.",
  },
  linhaIrece: {
    confirmado: false,
    dado: "Linha de Irecê: 69 kV, classificada como alta tensão",
    motivo: "O docx R10 pede conferir a classificação da linha de Irecê antes de publicar.",
  },
  potenciaJaguaribe: {
    confirmado: false,
    dado: "UFV Jaguaribe I e II: 6.804,00 kWp (valor que estava no site antigo)",
    motivo: "Potência sem confirmação (PDF e docx R10).",
  },
};

// Sem valor ainda (a 3P precisa informar): ano e potência de Otima BRT e
// Hospital da Mulher e local e ano das usinas antigas. Na tabela do
// portfólio esses campos ficam vazios ("suprimir os campos sem dado").

export const confirmado = (chave) => AGUARDAR[chave].confirmado;
