import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import KostData from "../data/KostData.js";
import "./KostDetail.css";

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function KostDetail() {
  const { id } = useParams();
  const kost = KostData.find((item) => String(item.id) === id);
  const [imageError, setImageError] = useState(false);

  if (!kost) {
    return (
      <>
        <Header />
        <main className="detail-not-found">
          <span className="detail-eyebrow">KOST FIND</span>
          <h1>Kost tidak ditemukan</h1>
          <p>Kost yang lu cari mungkin tidak tersedia.</p>
          <Link className="detail-button" to="/search">
            Kembali ke Cari Kost
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="kost-detail-page">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Beranda</Link>
          <span>/</span>
          <Link to="/search">Cari Kost</Link>
          <span>/</span>
          <span className="breadcrumb-current">{kost.name}</span>
        </nav>

        <Link to="/search" className="detail-back-link">
          ← Kembali ke hasil pencarian
        </Link>

        <section className="detail-hero">
          <div className="detail-image">
            {!imageError && kost.image ? (
              <img
                src={kost.image}
                alt={kost.image}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="image-placeholder">
                <span className="placeholder-icon">⌂</span>
                <h3>Foto kost belum tersedia</h3>
                <p>Informasi properti dapat dilihat di bawah.</p>
              </div>
            )}
          </div>

          <div className="detail-summary">
            <div className="detail-tags">
              <span className="detail-type">{kost.type}</span>

              {kost.verified && (
                <span className="detail-verified">
                  ✓ Terverifikasi
                </span>
              )}

              <span className="detail-rating">
                <span aria-hidden="true">★</span> {kost.rating}
              </span>
            </div>

            <h1>{kost.name}</h1>

            <p className="detail-location">
              <span aria-hidden="true">⌖</span>
              {kost.location}
            </p>

            <div className="detail-price-card">
              <span>Harga sewa per bulan</span>
              <strong>{formatPrice(kost.price)}</strong>
              <small>Harga contoh, konfirmasi kepada pemilik.</small>
            </div>

            <Link to="/login" className="detail-button detail-contact-button">
              Masuk untuk Melanjutkan →
            </Link>

            <p className="detail-disclaimer">
              Pastikan harga, ketersediaan kamar, fasilitas, dan ketentuan
              sewa sebelum melakukan pemesanan.
            </p>
          </div>
        </section>

        <section className="detail-information">
          <div className="detail-main-column">
            <article className="detail-section">
              <span className="detail-eyebrow">INFORMASI PROPERTI</span>
              <h2>Tentang Kost</h2>
              <p className="detail-description">
                {kost.description}
              </p>
            </article>

            <article className="detail-section">
              <span className="detail-eyebrow">FASILITAS</span>
              <h2>Fasilitas Kost</h2>

              {kost.facilities?.length > 0 ? (
                <ul className="detail-facility-list">
                  {kost.facilities.map((facility) => (
                    <li key={facility}>
                      <span className="facility-check">✓</span>
                      {facility}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="detail-muted">
                  Informasi fasilitas belum tersedia.
                </p>
              )}
            </article>

            <article className="detail-section">
              <span className="detail-eyebrow">DETAIL</span>
              <h2>Informasi Properti</h2>

              <dl className="detail-property-list">
                <div>
                  <dt>Nama Kost</dt>
                  <dd>{kost.name}</dd>
                </div>
                <div>
                  <dt>Lokasi</dt>
                  <dd>{kost.location}</dd>
                </div>
                <div>
                  <dt>Area</dt>
                  <dd>{kost.area}</dd>
                </div>
                <div>
                  <dt>Tipe Kost</dt>
                  <dd>{kost.type}</dd>
                </div>
                <div>
                  <dt>Harga per Bulan</dt>
                  <dd>{formatPrice(kost.price)}</dd>
                </div>
                <div>
                  <dt>Status Verifikasi</dt>
                  <dd>
                    {kost.verified ? "Terverifikasi" : "Belum terverifikasi"}
                  </dd>
                </div>
              </dl>
            </article>
          </div>

          <aside className="detail-sidebar">
            <div className="detail-notice-icon">i</div>
            <h2>Tips Sebelum Menyewa</h2>
            <p>
              Informasi pada website ini masih berupa data contoh. Hubungi
              pemilik untuk memastikan harga, fasilitas, ketersediaan kamar,
              dan aturan kost.
            </p>
            <Link to="/search" className="detail-secondary-button">
              Lihat Kost Lainnya
            </Link>
          </aside>
        </section>

        <section className="detail-bottom-cta">
          <div>
            <span className="detail-eyebrow">TEMUKAN HUNIANMU</span>
            <h2>Belum menemukan kost yang cocok?</h2>
            <p>Jelajahi pilihan kost lainnya sesuai kebutuhan dan budget lu.</p>
          </div>
          <Link to="/search" className="detail-button">
            Jelajahi Kost →
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default KostDetail;