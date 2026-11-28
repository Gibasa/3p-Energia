// Dados estruturados (JSON-LD) — item 15 do PDF de ajustes.
// Só usa informações já publicadas no site (rodapé e página de contato).

import { PAGES, SITE_URL, SITE_NAME } from "./seo";
import { CONTATO } from "./nav";

const ORG_ID = `${SITE_URL}/#organizacao`;

const endereco = {
  "@type": "PostalAddress",
  streetAddress: "Rua Arthur de Azevêdo Machado, 1225, Edifício Civil Towers, Torre Nimbus, 14º andar",
  addressLocality: "Salvador",
  addressRegion: "BA",
  postalCode: "41760-000",
  addressCountry: "BR",
};

const redes = [
  "https://www.facebook.com/3penergiasolar/",
  "https://www.instagram.com/3p.energia/",
  "https://www.linkedin.com/company/3p-energia",
];

const logo = `${SITE_URL}/images/logo-3p-colorido.png`;
const telefone = CONTATO.telefoneHref.replace("tel:", "");

// Home: Organization + LocalBusiness (mesma empresa, ligadas por @id)
export const organizacaoELocal = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo,
      email: CONTATO.email,
      telephone: telefone,
      address: endereco,
      sameAs: redes,
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#local`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      image: logo,
      logo,
      email: CONTATO.email,
      telephone: telefone,
      address: endereco,
      // Coordenadas do mapa do rodapé (OpenStreetMap)
      geo: { "@type": "GeoCoordinates", latitude: -12.9892, longitude: -38.4489 },
      sameAs: redes,
      parentOrganization: { "@id": ORG_ID },
    },
  ],
};

// Páginas internas: Home › Página
export function breadcrumb(page) {
  const { nome, path } = PAGES[page];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: PAGES.home.nome, item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: nome, item: SITE_URL + path },
    ],
  };
}
