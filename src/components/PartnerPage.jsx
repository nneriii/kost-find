
import { useEffect, useMemo, useState } from "react";
import {
  FaHeartbeat,
  FaTshirt,
  FaMotorcycle,
  FaPrint,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaWhatsapp,
} from "react-icons/fa";

import { supabase } from "/src/lib/supabaseClient";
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
  {
    id: "print",
    label: "Print & Fotocopy",
    icon: FaPrint,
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
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPartners = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("partners")
        .select("*")
        .eq("is_active", true)
        .order("id", { ascending: true });

      if (error) {
        console.error("Gagal mengambil data partner:", error);
        setError("Gagal memuat data partner.");
      } else {
        setPartners(data || []);
      }

      setLoading(false);
    };

    fetchPartners();
  }, []);

  const filteredPartners = useMemo(() => {
    return partners.filter(
      (partner) =>
        getCategoryGroup(partner.category) === activeCategory
    );
  }, [partners, activeCategory]);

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
              <Icon size={16} className="partner-category-icon" />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      <div className="partner-grid">
        {loading ? (
          <div className="partner-empty">
            <p>Memuat data partner...</p>
          </div>
        ) : error ? (
          <div className="partner-empty">
            <h3>Terjadi Kesalahan</h3>
            <p>{error}</p>
          </div>
        ) : filteredPartners.length > 0 ? (
          filteredPartners.map((partner) => (
            <article className="partner-card" key={partner.id}>
              <div className="partner-image-wrapper">
                {partner.image_url ? (
                  <img
                    src={partner.image_url}
                    alt={partner.name}
                    className="partner-image"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : null}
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
                    <span>{partner.address}</span>
                  </div>

                  <a
                    className="partner-whatsapp-btn"
                    href={
                      partner.phone
                        ? `https://wa.me/${partner.phone.replace(/\D/g, "")}`
                        : undefined
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => {
                      if (!partner.phone) event.preventDefault();
                    }}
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