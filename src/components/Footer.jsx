
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            KostFind
          </Link>

          <p>
            Temukan kost yang aman, nyaman, dan terpercaya.
            Bantu perjalanan mencari tempat tinggal menjadi
            lebih mudah.
          </p>
        </div>

        <div className="footer-menu">
          <h3>Menu</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/search">Cari Kost</Link></li>
            <li><Link to="/cara-kerja">Cara Kerja</Link></li>
            <li><Link to="/tentang-kami">Tentang Kami</Link></li>
            <li><Link to="/partners">Partner UMKM</Link></li>
          </ul>
        </div>

        <div className="footer-owner">
          <h3>Untuk Pemilik Kost</h3>

          <p>
            Promosikan kost Anda dan jangkau calon penghuni
            dengan lebih mudah.
          </p>

          <Link to="/register" className="footer-owner-link">
            Pasang Kost Anda <span>→</span>
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} KostFind. All rights reserved.</p>
        <p>Temukan kost terbaik Anda.</p>
      </div>
    </footer>
  );
}

export default Footer;
