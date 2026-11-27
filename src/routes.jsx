import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Navigate, Outlet } from "react-router-dom";
import Header from "./assets/components/layout/Header";
import Footer from "./assets/components/layout/Footer";
import Home from "./assets/components/layout/home/Home";
import Sobre from "./assets/components/layout/sobre/Sobre";
import Solucoes from "./assets/components/layout/solucoes/Solucoes";
import Portfolio from "./assets/components/layout/portfolio/Portfolio";
import PoliticaEGestao from "./assets/components/layout/politicaegestao/PoliticaEGestao";
import Faq from "./assets/components/layout/faq/Faq";
import Contato from "./assets/components/layout/contato/Contato";
import TrabalheConosco from "./assets/components/layout/trabalheconosco/TrabalheConosco";
import NotFound from "./assets/components/layout/NotFound";
import { LEGACY_REDIRECTS } from "./seo";

function Layout() {
  return (
    <div className="app">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

// Páginas importadas direto (sem lazy): o site é pequeno e isso evita
// flash de conteúdo sem estilo na hidratação do HTML pré-renderizado.
export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "sobre", element: <Sobre /> },
      { path: "solucoes", element: <Solucoes /> },
      { path: "portfolio", element: <Portfolio /> },
      { path: "politica-e-gestao", element: <PoliticaEGestao /> },
      { path: "perguntas-frequentes", element: <Faq /> },
      { path: "contato", element: <Contato /> },
      { path: "trabalhe-conosco", element: <TrabalheConosco /> },
      // URLs antigas: só redirecionam no navegador (o .htaccess faz o 301 no servidor).
      ...Object.entries(LEGACY_REDIRECTS).map(([from, to]) => ({
        path: from.slice(1),
        element: <Navigate to={to} replace />,
      })),
      { path: "404", element: <NotFound /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
