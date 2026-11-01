
import { useMemo, useState } from "react";
import {
  FaHeartbeat,
  FaTshirt,
  FaMotorcycle,
  FaPrint,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaWhatsapp,
} from "react-icons/fa";

import partners from "../data/PartnerData";
import "./PartnerPage.css";

const categories = [
  {
    id: "beauty",
    label: "Kesehatan & Kecantikan",
    icon: FaHeartbeat,
  },
  {
    id: "laundry",
    label: "Laundry Antar-Jemput",
    icon: FaTshirt,
  },
  {
    id: "motor",
    label: "Sewa Motor",
    icon: FaMotorcycle,
  },
];

function getCategoryGroup(category = "") {
  const value = category.toLowerCase();

  if (value.includes("kesehatan") || value.includes("kecantikan")) {
    return "beauty";
  }

  if (value.includes("laundry")) {
    return "laundry";
  }

  if (value.includes("motor") || value.includes("rental")) {
    return "motor";
  }

  if (value.includes("print") || value.includes("fotocopy")) {
    return "print";
  }

  return "other";
}

function PartnerPage() {
  const [activeCategory, setActiveCategory] = useState("beauty");

  const filteredPartners = useMemo(() => {
    return partners.filter(
      (partner) =>
        getCategoryGroup(partner.category) === activeCategory
    );
  }, [activeCategory]);

  const handleWhatsApp = (number) => {
    if (!number) return;

    window.open(
      `https://wa.me/${number}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="partner-page">
      <div className="partner-page-header">
        <div>
          <h2>Direktori Partner UMKM KostFind</h2>
          <p>
            Layanan pendukung kebutuhan mahasiswa & pekerja kost
            di Bali tanpa komisi tambahan.
          </p>
        </div>

        <div className="partner-verified">
            <FaCheckCircle size={14} />
            <span>Verified Partners</span>
        </div>
      </div>

      <div className="partner-category-list">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              key={category.id}
              type="button"
              className={`partner-category-btn ${
                activeCategory === category.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              <Icon
                size={16}
                className="partner-category-icon"
              />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      <div className="partner-grid">
        {filteredPartners.length > 0 ? (
          filteredPartners.map((partner) => (
            <article className="partner-card" key={partner.id}>
              <div className="partner-image-wrapper">
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="partner-image"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <div className="partner-card-content">
                <span className="partner-category-label">
                  {partner.category}
                </span>

                <h3>{partner.name}</h3>

                <p className="partner-description">
                  {partner.description}
                </p>

                <div className="partner-card-footer">
                    <div className="partner-information">
                        <FaMapMarkerAlt size={14} />
                        <span>{partner.location}</span>
                    </div>

                    <a
                        className="partner-whatsapp-btn"
                        href={`https://wa.me/${partner.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaWhatsapp size={14} />
                        WhatsApp
                    </a>
                </div>
              </div>
            </article>
          ))
        ) : (
            <div className="partner-empty">
                <h3>Partner Belum Tersedia</h3>
                <p>Belum ada partner untuk kategori ini.</p>
            </div>
        )}
      </div>
    </section>
  );
}

export default PartnerPage;