
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import partners from "../data/PartnerData";
import "../styles/BackLink.css";
import "./PartnerDetail.css";

function PartnerDetail() {
  const { id } = useParams();
  const partner = partners.find((item) => String(item.id) === id);

  const [activeForm, setActiveForm] = useState("contact");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });
  const [confirmation, setConfirmation] = useState("");

  if (!partner) {
    return (
      <main className="partner-detail-page">
        <div className="partner-detail-container">
          <div className="partner-not-found">
            <span className="partner-not-found-icon">⌕</span>
            <h1>Partner tidak ditemukan</h1>
            <p>
              Partner yang kamu cari tidak tersedia atau tautannya
              sudah tidak sesuai.
            </p>
            <Link to="/partners" className="pd-primary-button">
              Kembali ke Partner UMKM
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const serviceOptions =
    Array.isArray(partner.services) && partner.services.length > 0
      ? partner.services
      : ["Informasi layanan", "Konsultasi harga dan ketersediaan"];

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setConfirmation("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const type =
      activeForm === "contact" ? "pesan kontak" : "permintaan pemesanan";

    setConfirmation(
      `Formulir ${type} berhasil divalidasi. Saat ini, data belum dikirim ke partner karena layanan backend belum terhubung.`
    );
  }

  return (
    <>
    <Header />
    <main className="partner-detail-page">
      <div className="partner-detail-container">
        <nav className="pd-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/partners">Partner UMKM</Link>
          <span>/</span>
          <span className="pd-breadcrumb-current">{partner.name}</span>
        </nav>

        <Link to="/partners" className="back-link">
          <span className="back-link-arrow" aria-hidden="true">
            ←
          </span>
          <span>Kembali ke Partner UMKM</span>
        </Link>

        <section className="pd-profile-card">
          <div className="pd-profile-image">
            <img
              src={partner.image}
              alt={partner.name}
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add(
                  "pd-image-missing"
                );
              }}
            />

            <span className="pd-category-badge">
              {partner.category}
            </span>
          </div>

          <div className="pd-profile-content">
            <span className="pd-eyebrow">PARTNER KOSTFIND</span>

            <h1>{partner.name}</h1>

            <p className="pd-description">
              {partner.description}
            </p>

            <div className="pd-profile-meta">
              <div className="pd-meta-item">
                <span className="pd-meta-icon" aria-hidden="true">
                  ⌖
                </span>
                <div>
                  <span className="pd-meta-label">Area layanan</span>
                  <strong>{partner.location || "Informasi belum tersedia"}</strong>
                </div>
              </div>

              <div className="pd-meta-item">
                <span className="pd-meta-icon" aria-hidden="true">
                  ▦
                </span>
                <div>
                  <span className="pd-meta-label">Kategori</span>
                  <strong>{partner.category}</strong>
                </div>
              </div>
            </div>

            <div className="pd-information-note">
              <strong>Informasi partner</strong>
              <p>
                Detail harga, jam operasional, dan ketersediaan layanan
                perlu dikonfirmasi kepada penyedia.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
    <Footer />
    </>
  );
}

export default PartnerDetail;
