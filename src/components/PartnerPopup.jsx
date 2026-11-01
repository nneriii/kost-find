
import {
  Globe,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { useEffect, useState } from "react";
import "./PartnerPopup.css";
import partners from "../data/PartnerData.js";

function PartnerPopup({ onClose }) {
  // Batasi hanya 3 partner pertama
  const visiblePartners = partners.slice(0, 3);

  const [activeIndex, setActiveIndex] = useState(0);
  const partner = visiblePartners[activeIndex];

  function showNext() {
    setActiveIndex((current) =>
      (current + 1) % visiblePartners.length
    );
  }

  function showPrevious() {
    setActiveIndex((current) =>
      (current - 1 + visiblePartners.length) %
      visiblePartners.length
    );
  }

  // Auto slide setiap 5 detik
  useEffect(() => {
    if (visiblePartners.length <= 1) return;

    const slideInterval = setInterval(() => {
      setActiveIndex((current) =>
        (current + 1) % visiblePartners.length
      );
    }, 3000);

    return () => clearInterval(slideInterval);
  }, [visiblePartners.length]);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!partner) return null;

  return (
    <div
      className="partner-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="partner-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="partner-name"
        aria-describedby="partner-description"
      >
        <button
          type="button"
          className="partner-close"
          onClick={onClose}
          aria-label="Tutup popup"
        >
          <X size={21} strokeWidth={2.5} />
        </button>

        <header className="partner-header">
          <span className="partner-badge">
            <Star size={15} fill="currentColor" strokeWidth={1.5} />
            PARTNER UNGGULAN KOSTFIND
          </span>

          <p className="partner-location">
            <FaMapMarkerAlt
              size={17}
              color="#f43f5e"
              aria-hidden="true"
            />
            {partner.location}
          </p>
        </header>

        <article className="partner-content" key={partner.id}>
          <img
            className="partner-image"
            src={partner.image}
            alt={`Layanan dari ${partner.name}`}
          />

          <div className="partner-info">
            <h2 id="partner-name">{partner.name}</h2>

            <span className="partner-category">
              {partner.category}
            </span>

            <p
              id="partner-description"
              className="partner-description"
            >
              {partner.description}
            </p>

            <nav className="partner-actions" aria-label="Kontak partner">
              <a
                className="partner-button whatsapp-button"
                href={`https://wa.me/${partner.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={17} aria-hidden="true" />
                Chat WA Partner
              </a>

              <a
                className="partner-button website-button"
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe size={16} strokeWidth={2.5} />
                Visit Website
              </a>
            </nav>
          </div>
        </article>

        <footer className="partner-footer">
          <div className="partner-indicators" aria-label="Pilih partner">
            {visiblePartners.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`partner-dot ${
                  index === activeIndex ? "active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Tampilkan ${item.name}`}
                aria-pressed={index === activeIndex}
              />
            ))}
          </div>

          <nav className="partner-navigation" aria-label="Navigasi partner">
            <button
              type="button"
              className="partner-nav-button"
              onClick={showPrevious}
            >
              <ChevronLeft size={18} strokeWidth={2.5} />
              Prev
            </button>

            <button
              type="button"
              className="partner-nav-button next-button"
              onClick={showNext}
            >
              Next
              <ChevronRight size={18} strokeWidth={2.5} />
            </button>
          </nav>
        </footer>
      </section>
    </div>
  );
}

export default PartnerPopup;