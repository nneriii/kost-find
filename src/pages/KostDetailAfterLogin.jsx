
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import KostData from "../data/KostData.js";
import "../styles/BackLink.css";
import "./KostDetailAfterLogin.css";

function formatPrice(price) {
  if (price == null || price === "") return null;

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function KostDetail() {
  const { id } = useParams();
  const kost = KostData.find((item) => String(item.id) === id);
  const [selectedImage, setSelectedImage] = useState(null);

  if (!kost) {
    return (
      <>
        <HeaderAfterLogin />
        <main className="detail-not-found">
          <span className="detail-eyebrow">KostFind</span>
          <h1>Kost tidak ditemukan</h1>
          <p>Kost yang anda cari mungkin tidak tersedia.</p>
          <Link className="detail-button" to="/home-after-login">
            Kembali ke Beranda
          </Link>
        </main>
        <FooterAfterLogin />
      </>
    );
  }

  const gallery = [...new Set(
    [kost.image, ...(kost.images || [])].filter(Boolean)
  )];

  const mainImage = selectedImage || gallery[0];
  const videos = (kost.videos || []).filter(Boolean);

  const priceOptions = [
    kost.price != null && {
      label: "Sewa bulanan",
      price: kost.price,
      period: "per bulan",
      primary: true,
    },
    kost.priceWithFridge != null && {
      label: "Bulanan dengan kulkas",
      price: kost.priceWithFridge,
      period: "per bulan",
    },
    kost.priceForTwo != null && {
      label: "Bulanan untuk dua penghuni",
      price: kost.priceForTwo,
      period: "per bulan",
    },
    kost.priceYearly != null && {
      label: "Sewa tahunan",
      price: kost.priceYearly,
      period: "per tahun",
    },
  ].filter(Boolean);

  return (
    <>
      <HeaderAfterLogin />

      <main className="kost-detail-page">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <Link to="/home-after-login">Beranda</Link>
          <span>/</span>
          <Link to="/search-after-login">Cari Kost</Link>
          <span>/</span>
          <span className="breadcrumb-current">{kost.name}</span>
        </nav>

        <Link to="/search-after-login" className="back-link">
          <span className="back-link-arrow" aria-hidden="true">
            ←
          </span>
          <span>Kembali mencari kost</span>
        </Link>

        <section className="detail-hero">
          <div className="detail-gallery">
            <div className="detail-image">
              {mainImage ? (
                <img
                  key={mainImage}
                  src={mainImage}
                  alt={`Foto ${kost.name}`}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="image-placeholder">
                  <span className="placeholder-icon">⌂</span>
                  <h3>Foto kost belum tersedia</h3>
                  <p>Informasi properti dapat dilihat di bawah.</p>
                </div>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="detail-thumbnails" aria-label="Galeri foto">
                {gallery.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={`detail-thumbnail ${
                      mainImage === image ? "active" : ""
                    }`}
                    onClick={() => setSelectedImage(image)}
                    aria-label={`Tampilkan foto ${index + 1}`}
                    aria-pressed={mainImage === image}
                  >
                    <img
                      src={image}
                      alt={`${kost.name} ${index + 1}`}
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {videos.length > 0 && (
              <section className="detail-video-section">
                <span className="detail-eyebrow">VIDEO PROPERTI</span>
                <h2>Lihat Kondisi Kost</h2>

                <div className="detail-video-list">
                  {videos.map((video, index) => (
                    <div className="detail-video-item" key={video}>
                      <video controls preload="metadata">
                        <source src={video} />
                        Browser anda tidak mendukung pemutaran video.
                      </video>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="detail-summary">
            <div className="detail-tags">
              <span className="detail-type">{kost.type || "Tipe belum tersedia"}</span>

              {kost.verified && (
                <span className="detail-verified">✓ Terverifikasi</span>
              )}

              {kost.rating != null && (
                <span className="detail-rating">
                  <span aria-hidden="true">★</span> {kost.rating}
                </span>
              )}
            </div>

            <h1>{kost.name}</h1>

            <p className="detail-location">
              <span aria-hidden="true">📍</span>
              {kost.location}
            </p>

            <div className="detail-price-card">
              <span className="detail-price-heading">Harga sewa</span>

              {priceOptions.length > 0 ? (
                <div className="detail-price-options">
                  {priceOptions.map((option) => (
                    <div
                      className={`detail-price-option ${
                        option.primary ? "primary" : ""
                      }`}
                      key={option.label}
                    >
                      <span>{option.label}</span>
                      <strong>{formatPrice(option.price)}</strong>
                      <small>{option.period}</small>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="detail-price-unavailable">
                  Harga sewa belum tersedia. Silakan konfirmasi kepada pemilik.
                </p>
              )}

              {kost.electricity && (
                <p className="detail-electricity">
                  <span aria-hidden="true">⚡</span> {kost.electricity}
                </p>
              )}
            </div>

            {kost.googleMapsUrl && (
              <a
                href={kost.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-button detail-maps-button"
              >
                <span aria-hidden="true">📍</span>
                Lihat Lokasi di Google Maps ↗
              </a>
            )}

            <div className="detail-action-buttons">
              <Link
                to={`/survey-booking-after-login?kost=${kost.id}`}
                className="detail-button detail-contact-button"
              >
                Pesan Survei Kost →
              </Link>
            </div>

            <p className="detail-disclaimer">
              Pastikan harga, ketersediaan kamar, fasilitas, dan ketentuan sewa
              sebelum melakukan pemesanan.
            </p>
          </div>
        </section>

        <section className="detail-information">
          <div className="detail-main-column">
            <article className="detail-section">
              <span className="detail-eyebrow">INFORMASI PROPERTI</span>
              <h2>Tentang Kost</h2>
              <p className="detail-description">
                {kost.description || "Deskripsi kost belum tersedia."}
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
                  <dd>{kost.area || "Belum tersedia"}</dd>
                </div>
                <div>
                  <dt>Tipe Kost</dt>
                  <dd>{kost.type || "Belum dikonfirmasi"}</dd>
                </div>
                <div>
                  <dt>Harga Bulanan</dt>
                  <dd>{formatPrice(kost.price) || "Belum tersedia"}</dd>
                </div>
                <div>
                  <dt>Harga Tahunan</dt>
                  <dd>{formatPrice(kost.priceYearly) || "Belum tersedia"}</dd>
                </div>
                <div>
                  <dt>Status Verifikasi</dt>
                  <dd>
                    {kost.verified ? "Terverifikasi" : "Belum terverifikasi"}
                  </dd>
                </div>
              </dl>
            </article>

            {kost.googleMapsUrl && (
              <article className="detail-section detail-location-section">
                <span className="detail-eyebrow">LOKASI</span>
                <h2>Lokasi Kost</h2>
                <p className="detail-description">
                  Buka Google Maps untuk melihat lokasi dan membantu anda
                  merencanakan perjalanan ke {kost.name}.
                </p>
                <a
                  href={kost.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-button detail-inline-maps"
                >
                  Buka Google Maps ↗
                </a>
              </article>
            )}
          </div>

          <aside className="detail-sidebar">
            <div className="detail-notice-icon">i</div>
            <h2>Tips Sebelum Menyewa</h2>
            <p>
              Informasi harga, fasilitas, dan ketersediaan dapat berubah.
              Hubungi pemilik untuk mengonfirmasi detail dan aturan kost
              sebelum menyewa.
            </p>
            <Link to="/search-after-login" className="detail-secondary-button">
              Lihat Kost Lainnya
            </Link>
          </aside>
        </section>

        <section className="detail-bottom-cta">
          <div>
            <span className="detail-eyebrow">TEMUKAN HUNIANMU</span>
            <h2>Belum menemukan kost yang cocok?</h2>
            <p>Jelajahi pilihan kost lainnya sesuai kebutuhan dan budget anda.</p>
          </div>
          <Link to="/search-after-login" className="detail-button">
            Jelajahi Kost →
          </Link>
        </section>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default KostDetail;