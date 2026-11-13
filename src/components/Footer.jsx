import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import "./Footer.css";

function Footer() {
  return (
    <footer className="kostfind-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>KostFind</h3>
          <p>Temukan kost nyaman tanpa ribet!</p>
          <span>Bali Student & Worker Living</span>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>

          <a
            href="https://wa.me/6289672093127"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            <span>WhatsApp: 089672093127</span>
          </a>

          <a
            href="https://www.instagram.com/wmkunud.6/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FontAwesomeIcon icon={faInstagram} />
            <span>Instagram: @wmkunud.6</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} KostFind. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;