import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  const navigate = useNavigate();
  const location = useLocation();

  function goToSection(sectionId) {
    closeMenu();

    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigasi utama">
        <Link
          to="/"
          className="brand"
          aria-label="KostFind - Home"
          onClick={closeMenu}
        >
          <img
            src="/images/logo.png"
            alt=""
            className="brand-logo"
          />
          <span className="brand-name">KostFind</span>
        </Link>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          id="primary-navigation"
          className={`nav-panel ${menuOpen ? "is-open" : ""}`}
        >
          <ul className="nav-links">
            <li>
              <Link to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/search" onClick={closeMenu}>
                Cari Kost
              </Link>
            </li>
            <li>
              <Link to="/cara-kerja" onClick={closeMenu}>
                Cara Kerja
              </Link>
            </li>
            <li>
              <Link to="/tentang-kami" onClick={closeMenu}>
                Tentang Kami
              </Link>
            </li>
            <l1>
              <Link to="/partners" onClick={closeMenu}>
                Partner UMKM
              </Link>
            </l1>
          </ul>

          <div className="nav-actions">
            <Link
              to="/login"
              className="button button-outline"
              onClick={closeMenu}
            >
              Masuk
            </Link>

            <Link
              to="/register"
              className="button button-primary"
              onClick={closeMenu}
            >
              Daftar
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;