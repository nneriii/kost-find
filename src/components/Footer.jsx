
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <section className="footer-brand">
          <h2>KOST FIND</h2>

          <p>
            Temukan kost yang aman, nyaman, dan
            terpercaya. Bantu perjalanan mencari
            tempat tinggal menjadi lebih mudah.
          </p>
        </section>

        <nav
          className="footer-nav"
          aria-label="Navigasi footer"
        >
          <h2>Menu</h2>

          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>

            <li>
              <Link to="/search">Cari Kost</Link>
            </li>

            <li>
              <Link to="/#how-it-works">
                Cara Kerja
              </Link>
            </li>

            <li>
              <Link to="/#about">
                Tentang Kami
              </Link>
            </li>
          </ul>
        </nav>

        <section className="footer-owner">
          <h2>Untuk Pemilik Kost</h2>

          <p>
            Promosikan kost Anda dan jangkau
            calon penghuni dengan lebih mudah.
          </p>

          <Link to="/register">
            Pasang Kost Anda <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} KOST FIND.
          All rights reserved.
        </p>

        <p>
          Temukan kost terbaik Anda.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
