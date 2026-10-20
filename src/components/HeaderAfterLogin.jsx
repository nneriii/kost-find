
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./HeaderAfterLogin.css";

function HeaderAfterLogin() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  const navigate = useNavigate();
  const location = useLocation();

  function goToSection(sectionId) {
    closeMenu();

    if (location.pathname !== "/home-after-login") {
      navigate(`/home-after-login#${sectionId}`);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function handleLogout() {
    localStorage.removeItem("kostfind_user");
    closeMenu();
    navigate("/home-after-login");
  }

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Navigasi utama">
        <Link
          to="/home-after-login"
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
              <Link to="/home-after-login" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/search-after-login" onClick={closeMenu}>
                Cari Kost
              </Link>
            </li>

            <li>
              <Link to="/cara-kerja-after-login" onClick={closeMenu}>
                Cara Kerja
              </Link>
            </li>

            <li>
              <Link to="/tentang-kami-after-login" onClick={closeMenu}>
                Tentang Kami
              </Link>
            </li>

            <li>
              <Link to="/partners-after-login" onClick={closeMenu}>
                Partner UMKM
              </Link>
            </li>
          </ul>

          <div className="nav-actions">
            <Link
              to="/profile"
              className="button button-outline"
              onClick={closeMenu}
            >
              Profil Saya
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default HeaderAfterLogin;