# Pendências da 3P Energia

O que a 3P precisa enviar ou confirmar para concluir os ajustes do PDF "Ajustes do site 3P Energia".

## Arquivos

- [ ] **Vídeo do banner** (item 11): a pasta `banner-site-3p`, com os vídeos em 540p e 720p (WebM e MP4) e o pôster `banner-3p-poster.webp`.
- [ ] **Vídeos institucionais no YouTube** (item 12 e bloco "3P em campo"): os links dos vídeos já publicados, com legendas em português e inglês.
- [ ] **Logo em SVG original** (item 8): o site já usa SVGs vetorizados a partir do PNG, que ficam idênticos no tamanho do site. Mesmo assim, o ideal é ter o arquivo vetorial original do designer (versões branca/laranja e colorida) para substituir.
- [ ] **Foto de rede de distribuição**: o card "Redes de distribuição" da home e a seção da página Soluções estão com uma foto provisória (equipe em campo).
- [ ] **Foto melhor para BESS**: a atual é muito larga, com o gabinete à esquerda e a placa "BESS" à direita. Na página Soluções, o corte só consegue mostrar um dos dois; hoje mostra a placa. O ideal é uma foto com o sistema BESS mais centralizado ou mais vertical.
- [ ] **Fotos dos cases novos do portfólio**: SE Areia Branca, BESS + Carport Civil Towers, BESS + Rooftop Alameda Vert, LD Irecê e UFV Aterro Bandeirantes.
- [ ] **Nomes das empresas dos logos de clientes**: hoje os arquivos se chamam `1` a `35`, e o alt de cada logo precisa ser o nome da empresa (item 16). Também falta confirmar se a lista de logos está atualizada conforme o portfólio.

## Revisão da designer

- [ ] **Página Soluções**: aprovada provisoriamente. Falta o parecer da designer sobre o layout: foto e texto lado a lado alternando o lado, fotos com a altura do texto a partir de 1200 px e o texto dos botões "Fale com a 3P sobre…".
- [ ] **Tamanho do título da página Soluções**: o texto do H1 é o do PDF e deve ser mantido ("Soluções em geração, transmissão, distribuição e armazenamento de energia"). Por ser longo, ocupa duas linhas grandes no desktop com a fonte atual (3rem, a mesma dos títulos curtos). Avaliar se a fonte deve ser reduzida.

## Acessos e dados

- [ ] **Google Tag Manager / GA4** (item 5): o ID do container (GTM-XXXX) ou acesso para criá-lo.
- [ ] **Google Search Console** (itens 5 e 6): acesso, para verificar o site e enviar o sitemap.
- [ ] **WhatsApp**: o número, caso o site deva ter link de WhatsApp (o clique conta como conversão no item 5).
- [ ] **Hospedagem Locaweb**: se o plano é Linux ou Windows (define `.htaccess` ou `web.config`) e o acesso FTP.
- [ ] **Trabalhe conosco**: o e-mail que deve receber os currículos.
- [ ] **Trabalhe conosco, envio do currículo (decidir com o acesso à Locaweb)**: script PHP na própria Locaweb, se o plano for Linux com PHP (sem custo extra), ou EmailJS Professional (US$ 15/mês, anexo até 2 MB). O plano gratuito atual do EmailJS não comporta anexos de currículo.
- [ ] **Texto do aceite LGPD** do formulário Trabalhe conosco: não está no PDF. Precisa da redação aprovada pela 3P, de preferência validada pelo jurídico.

## Itens [AGUARDAR] do PDF

Enquanto não forem confirmados, ficam fora do site. O controle está centralizado em `src/conteudo/aguardar.js`: para publicar um item, basta marcá-lo como confirmado nesse arquivo, e todas as páginas que usam o dado passam a mostrá-lo.

- [ ] **+150 MWp instalados em usinas fotovoltaicas**: o PDF usa esse número em três lugares: nos números da home, no texto "Quem somos" (Sobre e home) e na seção Energia solar da página Soluções. No texto "Quem somos" o PDF não marca [AGUARDAR], mas o número foi ocultado em todos os lugares, por padronização.
- [ ] **Demais números da home**: 59 projetos de usinas e 370 colaboradores. Por decisão interna, o bloco de números da home continua com o "+125 MWp" antigo até os 4 números do PDF serem confirmados (+150 MWp, 59 projetos, +300 mil módulos, 370 colaboradores).
- [ ] **Remoção dos cards Mercado Livre e Eletromobilidade da home** (já aplicada no código).
- [ ] **Tensões das subestações**: confirmar 69 kV, 138 kV e 230 kV (página Soluções).
- [ ] **Potência do FV nos cards de BESS.**
- [ ] **UFV Jaguaribe I e II**: potência.
- [ ] **Otima BRT (rooftop) e Hospital da Mulher (rooftop)**: ano e potência.
- [ ] **UFV LEM duplicada**: havia dois cards. Ficou o de 2.999 kWp (8.820 módulos) e saiu o de 3.335 kWp, que repetia exatamente os dados da UFV Surubim. Confirmar se está certo.
- [ ] **Aba Varejo do portfólio removida**, seguindo o PDF: Comerciais, Residencial, Colégios e Escolas, Hospitais e Clínicas, Condomínios, Obras Sociais I. Dulce e Industrial. Confirmar se a 3P concorda em tirar esse conteúdo.
- [ ] **Usinas que já estão no site** (Sobradinho, Petrolina, Surubim, Caracará, Caatinga VI e VII, LEM, Campestre, Horizonte, Francisco Santos, Venâncio Aires I e III, Guaíba e UFRB): local e ano.
