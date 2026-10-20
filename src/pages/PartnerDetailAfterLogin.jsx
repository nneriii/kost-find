import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import partners from "../data/PartnerData";
import "../styles/BackLink.css";
import "./PartnerDetail.css";
import "./PartnerDetailAfterLogin.css";

function PartnerDetailAfterLogin() {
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

  const serviceOptions =
    Array.isArray(partner?.services) && partner.services.length > 0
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
      `Formulir ${type} berhasil divalidasi. Data belum dikirim ke partner karena layanan backend belum terhubung.`
    );
  }

  function scrollToContact() {
    document
      .getElementById("pd-contact-section")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <HeaderAfterLogin />

      <main className="partner-detail-page">
        <div className="partner-detail-container">
          {!partner ? (
            <div className="partner-not-found">
              <span className="partner-not-found-icon" aria-hidden="true">
                ⌕
              </span>
              <h1>Partner tidak ditemukan</h1>
              <p>
                Partner yang kamu cari tidak tersedia atau tautannya sudah
                tidak sesuai.
              </p>
              <Link
                to="/partners-after-login"
                className="pd-primary-button"
              >
                Kembali ke Partner UMKM
              </Link>
            </div>
          ) : (
            <>
              <nav className="pd-breadcrumb" aria-label="Breadcrumb">
                <Link to="/home-after-login">Home</Link>
                <span>/</span>
                <Link to="/partners-after-login">Partner UMKM</Link>
                <span>/</span>
                <span className="pd-breadcrumb-current">
                  {partner.name}
                </span>
              </nav>

              <Link to="/partners-after-login" className="back-link">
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
                        <strong>
                          {partner.location || "Informasi belum tersedia"}
                        </strong>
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
            </>
          )}
        </div>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default PartnerDetailAfterLogin;