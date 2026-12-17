import "./Footer.css";
import { url } from "../../../imagens";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { CONTATO, FOOTER_LINKS, SOCIAIS } from "../../../nav";

const ICONES = { LinkedIn: faLinkedin, Instagram: faInstagram, Facebook: faFacebook };

// Rodapé conforme o docx R10: marca, assinatura, botão, links institucionais,
// contatos (mesmo endereço e telefone da página Contato), redes e copyright.
// Tudo em texto comum (sem títulos H2/H3).
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <img
          className="footer-logo"
          src={url("/images/logo-3p-branco.svg")}
          alt="3P Energia"
          width="314"
          height="100"
          loading="lazy"
        />
        <p className="footer-assinatura">Geração, transmissão, distribuição e armazenamento.</p>

        <Link to="/contato/" className="footer-btn">
          Solicite uma proposta
        </Link>

        <nav className="footer-nav" aria-label="Links institucionais">
          <ul>
            {FOOTER_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="footer-contatos">
          <p>{CONTATO.endereco}</p>
          <p>
            Telefone: <a href={CONTATO.telefoneHref}>{CONTATO.telefone}</a>
          </p>
        </address>

        <div className="footer-socials">
          {SOCIAIS.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <FontAwesomeIcon icon={ICONES[s.nome]} className="footer-icon" />
            </a>
          ))}
        </div>
      </div>
      <p className="footer-copyright">© {new Date().getFullYear()} 3P Energia. Todos os direitos reservados.</p>
    </footer>
  );
}

export default Footer;
