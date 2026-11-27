import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";
import PageHeader from "./PageHeader";

// Gerada como /404/index.html e servida pelo Apache (ErrorDocument) com status 404.
function NotFound() {
  return (
    <div className="not-found">
      <Head>
        <title>Página não encontrada | 3P Energia</title>
        <meta name="robots" content="noindex" />
      </Head>
      <PageHeader>Página não encontrada</PageHeader>
      <div className="page-body">
        <p>
          O endereço acessado não existe. <Link to="/">Voltar para a página inicial da 3P Energia</Link>.
        </p>
      </div>
    </div>
  );
}

export default NotFound;
