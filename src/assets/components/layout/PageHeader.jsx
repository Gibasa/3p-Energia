import "./PageHeader.css";

// Cabeçalho padrão das páginas internas (H1 único da página).
function PageHeader({ children }) {
  return (
    <div className="page-header">
      <h1>{children}</h1>
    </div>
  );
}

export default PageHeader;
