import { Head } from "vite-react-ssg";
import { PAGES, SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "../../seo";
import { organizacaoELocal, breadcrumb } from "../../dadosEstruturados";

// Title, description, canonical, Open Graph e JSON-LD de cada página, gravados no HTML no build.
function Seo({ page }) {
  const { title, description, path } = PAGES[page];
  const url = SITE_URL + path;
  const image = SITE_URL + encodeURI(DEFAULT_OG_IMAGE);
  const jsonLd = page === "home" ? organizacaoELocal : breadcrumb(page);

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Head>
  );
}

export default Seo;
