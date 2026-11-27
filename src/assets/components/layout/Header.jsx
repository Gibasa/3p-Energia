import { useState, useEffect } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { MENU } from "../../../nav";
import "./Header.css";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setExpanded(false);
  }, [pathname]);

  // Submenu do mobile começa recolhido sempre que o menu fecha
  useEffect(() => {
    if (!expanded) setSubmenuOpen(false);
  }, [expanded]);

  const close = () => setExpanded(false);

  return (
    <Navbar expand="lg" expanded={expanded} onToggle={setExpanded} className={`header-bg ${scrolled ? "scrolled" : ""}`}>
      <Container className="header-container">
        <Navbar.Brand className="header-logo order-lg-first" as={Link} to="/" onClick={close}>
          <img
            className="header-logo-light"
            src="/images/3p logo branco e laranja.png"
            alt="3P Energia"
            width="314"
            height="100"
          />
          <img
            className="header-logo-color"
            src="/images/REDESIGN 3P ENERGIA COLORIDO.png"
            alt=""
            aria-hidden="true"
            width="314"
            height="100"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu-principal" className="header-toggle" label="Abrir menu" />
        <Navbar.Collapse id="menu-principal">
          <Nav as="ul" className="mx-auto header-links">
            {MENU.map((item) => (
              <li key={item.to} className={`header-item ${item.children ? "has-submenu" : ""}`}>
                <div className="header-item-row">
                  <Nav.Link
                    as={NavLink}
                    to={item.to}
                    end
                    className={`header-link ${item.children ? "header-link-desktop" : ""}`}
                    onClick={close}
                  >
                    {item.label}
                  </Nav.Link>
                  {item.children && (
                    // Mobile: o item pai só abre/fecha o submenu (no desktop ele é link e o submenu abre no hover)
                    <button
                      type="button"
                      className={`header-submenu-toggle ${submenuOpen ? "open" : ""} ${pathname.startsWith(item.to) ? "active" : ""}`}
                      aria-expanded={submenuOpen}
                      aria-controls="submenu-solucoes"
                      onClick={() => setSubmenuOpen((v) => !v)}
                    >
                      {item.label}
                      <FontAwesomeIcon icon={faChevronDown} className="header-submenu-chevron" aria-hidden="true" />
                    </button>
                  )}
                </div>
                {item.children && (
                  <ul id="submenu-solucoes" className={`header-submenu ${submenuOpen ? "open" : ""}`}>
                    <li className="header-submenu-all">
                      <Link to={item.to} className="header-submenu-link" onClick={close}>
                        Todas as soluções
                      </Link>
                    </li>
                    {item.children.map((sub) => (
                      <li key={sub.to}>
                        <Link to={sub.to} className="header-submenu-link" onClick={close}>
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
