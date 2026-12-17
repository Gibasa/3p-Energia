# Pendências da 3P Energia

O que a 3P precisa enviar ou confirmar para concluir os ajustes do PDF "Ajustes do site 3P Energia" e do documento de textos "3P_Energia_Textos_do_Site_R10" (docx R10, que prevalece sobre o PDF quando os dois divergem).

## Arquivos

- [ ] **Portfólio R14, páginas 6 e 7**: o docx pede para reproduzir os seis quadros de soluções da Home a partir delas. Até lá, os cards usam o visual atual (foto, título, tópicos).
- [ ] **PDF assinado da Política de HSE e Sustentabilidade (R01, aprovada em 13/10/2026)** e **documento do Programa de Gestão de Pessoas**: os botões "Leia a Política de HSE (PDF)" e "Consulte o Programa de Gestão de Pessoas" só aparecem quando os arquivos chegarem.
- [ ] **Vídeo institucional (YouTube, legendas PT/EN)**: entra na Home com o botão "Assista ao vídeo institucional" quando o link chegar.
- [ ] **Vídeo do banner** (item 11 do PDF): a pasta `banner-site-3p`, com os vídeos em 540p e 720p (WebM e MP4) e o pôster.
- [ ] **Logo em SVG original** (item 8): o site já usa SVGs vetorizados a partir do PNG. O ideal é ter o arquivo vetorial original do designer.
- [ ] **Foto de rede de distribuição**: o card da Home e a seção da página Soluções estão com uma foto provisória (equipe em campo).
- [ ] **Foto melhor para BESS**: a atual é muito larga; na página Soluções o corte mostra só a placa "BESS".
- [ ] **Fotos das fichas do portfólio sem foto**: SE Areia Branca, Linha em Irecê, BESS Civil Towers, BESS Alameda Vert e UFV Aterro Bandeirantes.
- [ ] **Nomes oficiais das empresas dos logos de clientes** (35 marcas): para o texto alternativo de cada logo e para conferir a relação de clientes, como pede o docx.

## Revisão da designer

- [ ] **Mapa "Presença da 3P Energia no Brasil"** (Home): versão feita a partir do mapa atual, com BA, PE, CE, SP, PR, SC, RS e DF destacados e a sede em Salvador marcada. Aprovar ou ajustar.
- [ ] **Página Soluções**: layout de foto e texto lado a lado, alternando o lado.
- [ ] **Linha do tempo (Sobre)**: carrossel no layout recomendado do docx.

## Acessos e dados

- [ ] **Google Tag Manager / GA4** (item 5): o ID do container (GTM-XXXX).
- [ ] **Google Search Console** (itens 5 e 6): acesso, para verificar o site e enviar o sitemap.
- [ ] **WhatsApp**: o número, caso o site deva ter link de WhatsApp.
- [ ] **Hospedagem Locaweb**: se o plano é Linux ou Windows (`.htaccess` ou `web.config`) e o acesso FTP.
- [ ] **Template do EmailJS**: conferir se o e-mail dos formulários traz o campo "Empresa" (formulário do portfólio).

## Dados aguardando confirmação

Ficam fora do site até a confirmação. O controle está em `src/conteudo/aguardar.js`: para publicar, basta marcar o item como confirmado.

- [ ] **Tensões das subestações (69, 138 e 230 kV)**: o docx pede conferir as tensões de atuação antes de publicar.
- [ ] **UFV Aterro Bandeirantes, 3,2 MWp**: a apresentação indica 3,20 kWp e a prévia 3,2 MWp.
- [ ] **BESS Civil Towers e Alameda Vert, potência de 108 kW**: a apresentação indica 108 kWp e o briefing 108 kW.
- [ ] **Linha de Irecê**: o docx pede conferir a classificação (69 kV, alta tensão). Até lá, a ficha aparece como "Linha em Irecê".
- [ ] **Inversor do BESS Alameda Vert**: 20 kW no material do projeto e 24 kW na prévia (o dado não aparece no site).
- [ ] **Situação das obras de SE Areia Branca e UFV Aterro Bandeirantes** (em execução ou concluída; o dado não aparece no site).
- [ ] **UFV Jaguaribe I e II**: potência.
- [ ] **Otima BRT e Hospital da Mulher**: ano e potência.
- [ ] **Usinas que já estavam no site** (Sobradinho, Petrolina, Surubim, Caracará, Caatinga VI e VII, LEM, Campestre, Horizonte, Francisco Santos, Venâncio Aires I e III, Guaíba e UFRB): local e ano.
- [ ] **370 colaboradores** e **decisão sobre Mercado Livre e Eletromobilidade**: o docx mantém em validação (não aparecem no site).
- [ ] **UFV LEM duplicada**: ficou o de 2.999 kWp, que aparece uma única vez, como o docx pede.
