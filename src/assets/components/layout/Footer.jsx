import "./Footer.css";
import { url } from "../../../imagens";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { CONTATO, FOOTER_LINKS } from "../../../nav";

const SOCIAIS = [
  { href: "https://www.facebook.com/3penergiasolar/?locale=pt_BR", icon: faFacebook, label: "Facebook da 3P Energia" },
  { href: "https://www.instagram.com/3p.energia/", icon: faInstagram, label: "Instagram da 3P Energia" },
  { href: "https://www.linkedin.com/company/3p-energia", icon: faLinkedin, label: "LinkedIn da 3P Energia" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-logo">
          <img
            src={url("/images/logo-3p-branco.svg")}
            alt="3P Energia"
            width="314"
            height="100"
            loading="lazy"
          />
        </div>
        <div className="footer-btns">
          <Link to="/contato/" className="footer-btns-item">
            <FontAwesomeIcon icon={faEnvelope} className="footer-btns-icon" />
            SOLICITE UM ORÇAMENTO
          </Link>
        </div>
        <nav className="footer-nav" aria-label="Links institucionais">
          <ul>
            {FOOTER_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-contact">
          <div className="footer-map">
            <iframe
              title="Mapa da sede da 3P Energia em Salvador"
              width="325"
              height="150"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-38.4506168961525%2C-12.9903821712143%2C-38.447186350822456%2C-12.988011656068782&amp;layer=mapnik"
              style={{ border: "none" }}
            ></iframe>
            <br />
            <small>
              <a href="https://www.openstreetmap.org/#map=19/-12.98920/-38.44890" target="_blank" rel="noopener noreferrer">
                Ver mapa maior
              </a>
            </small>
          </div>
          <div className="footer-socials-phone">
            <div className="footer-socials">
              {SOCIAIS.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <FontAwesomeIcon icon={s.icon} className="footer-icon" />
                </a>
              ))}
            </div>
            <address className="footer-phone-adress">
              <p className="footer-phone">
                <a href={CONTATO.telefoneHref}>{CONTATO.telefone}</a>
              </p>
              <p className="footer-adress">
                {CONTATO.endereco.join(", ")}
              </p>
            </address>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <p>Copyright {new Date().getFullYear()}. 3P Energia - Todos os direitos reservados</p>
      </div>
    </footer>
  );
}

export default Footer;
