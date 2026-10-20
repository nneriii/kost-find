import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import KostCardAfterLogin from "../components/KostCardAfterLogin";
import KostData from "../data/KostData";
import { getFavorites } from "../utils/favorites";

import "./ActivityHistoryAfterLogin.css";

function ActivityHistoryAfterLogin() {
  const [recentKosts, setRecentKosts] = useState([]);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    function loadRecentKosts() {
      try {
        const saved = JSON.parse(
          localStorage.getItem("kostfind_recently_viewed") || "[]"
        );

        setRecentKosts(
          saved
            .map((id) =>
              KostData.find((kost) => String(kost.id) === String(id))
            )
            .filter(Boolean)
        );
      } catch {
        setRecentKosts([]);
      }
    }

    function loadFavorites() {
      setFavoriteCount(getFavorites().length);
    }

    function loadBooking() {
      try {
        const saved = sessionStorage.getItem("kostfind_survey_booking");
        setBooking(saved ? JSON.parse(saved) : null);
      } catch {
        setBooking(null);
      }
    }

    loadRecentKosts();
    loadFavorites();
    loadBooking();

    window.addEventListener("storage", loadRecentKosts);
    window.addEventListener("storage", loadFavorites);
    window.addEventListener("favoritesUpdated", loadFavorites);

    return () => {
      window.removeEventListener("storage", loadRecentKosts);
      window.removeEventListener("storage", loadFavorites);
      window.removeEventListener("favoritesUpdated", loadFavorites);
    };
  }, []);

  const activities = [
    {
      id: "recent",
      icon: "◷",
      title: "Kost terakhir dilihat",
      description: "Kost yang baru saja kamu kunjungi.",
      value: recentKosts.length,
      suffix: "kost",
      href: "#recent-kosts",
    },
    {
      id: "favorite",
      icon: "♡",
      title: "Kost favorit",
      description: "Kost yang kamu simpan untuk dipertimbangkan.",
      value: favoriteCount,
      suffix: "kost",
      href: "/favorites-after-login",
    },
    {
      id: "booking",
      icon: "▣",
      title: "Aktivitas booking",
      description: "Informasi booking yang tersimpan di sesi ini.",
      value: booking ? 1 : 0,
      suffix: "aktivitas",
      href: "#booking-history",
    },
  ];

  return (
    <>
      <HeaderAfterLogin />

      <main className="activity-history-page">
        <div className="activity-history-container">
          <header className="activity-history-hero">
            <div className="activity-history-hero-copy">
              <p className="activity-eyebrow">YOUR ACTIVITY CENTER</p>
              <h1>Riwayat Aktivitas</h1>
              <p>
                Lihat kembali kost yang pernah kamu kunjungi, pilihan favorit,
                dan aktivitas booking selama menggunakan KostFind.
              </p>
            </div>
          </header>

          <nav className="activity-breadcrumb" aria-label="Breadcrumb">
            <Link to="/home-after-login">Beranda</Link>
            <span>/</span>
            <span aria-current="page">Riwayat Aktivitas</span>
          </nav>

          <section className="activity-summary-section">
            <div className="activity-section-heading">
              <div>
                <p className="activity-eyebrow">YOUR OVERVIEW</p>
                <h2>Ringkasan Aktivitas</h2>
                <p>Semua aktivitas pentingmu dalam satu tempat.</p>
              </div>
            </div>

            <div className="activity-summary-grid">
              {activities.map((activity) => (
                <article className="activity-summary-card" key={activity.id}>
                  <div className="activity-summary-top">
                    <span className="activity-summary-icon" aria-hidden="true">
                      {activity.icon}
                    </span>
                    <span className="activity-summary-label">
                      {activity.title}
                    </span>
                  </div>

                  <p className="activity-summary-value">
                    {activity.value}
                    <span>{activity.suffix}</span>
                  </p>

                  <p className="activity-summary-description">
                    {activity.description}
                  </p>

                  {activity.href.startsWith("/") ? (
                    <Link
                      to={activity.href}
                      className="activity-summary-link"
                    >
                      Lihat aktivitas <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <a
                      href={activity.href}
                      className="activity-summary-link"
                    >
                      Lihat aktivitas <span aria-hidden="true">→</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section
            id="recent-kosts"
            className="activity-history-content-section"
          >
            <div className="activity-section-heading activity-section-heading-row">
              <div>
                <p className="activity-eyebrow">RECENTLY VIEWED</p>
                <h2>Kost Terakhir Dilihat</h2>
                <p>
                  Lanjutkan pencarianmu tanpa harus menemukan kost yang sama
                  dari awal.
                </p>
              </div>

              <Link
                to="/search-after-login?showAll=true"
                className="activity-outline-button"
              >
                Jelajahi Kost <span aria-hidden="true">→</span>
              </Link>
            </div>

            {recentKosts.length > 0 ? (
              <div className="activity-history-kost-grid">
                {recentKosts.map((kost) => (
                  <KostCardAfterLogin key={kost.id} kost={kost} />
                ))}
              </div>
            ) : (
              <div className="activity-history-empty">
                <div className="activity-empty-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="10.5"
                      cy="10.5"
                      r="6.5"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="m15.5 15.5 4 4"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3>Belum Ada Riwayat Pencarian</h3>
                <p>
                  Kost yang kamu buka akan muncul di sini, sehingga kamu bisa
                  kembali membandingkan pilihanmu dengan mudah.
                </p>
                <Link
                  to="/search-after-login?showAll=true"
                  className="activity-primary-button"
                >
                  Mulai Jelajahi Kost <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </section>

          <section
            id="booking-history"
            className="activity-booking-section"
          >
            <div className="activity-section-heading">
              <p className="activity-eyebrow">BOOKING ACTIVITY</p>
              <h2>Riwayat Booking</h2>
              <p>
                Pantau informasi booking yang tersimpan selama sesi penggunaan.
              </p>
            </div>

            {booking ? (
              <article className="activity-booking-card">
                <div className="activity-booking-icon" aria-hidden="true">
                  ✓
                </div>
                <div className="activity-booking-information">
                  <span className="activity-booking-status">
                    Data booking tersimpan
                  </span>
                  <h3>
                    {booking.kostName ||
                      booking.name ||
                      booking.kost?.name ||
                      "Booking Kost"}
                  </h3>
                  <p>
                    {booking.kostLocation ||
                      booking.location ||
                      booking.kost?.location ||
                      "Detail booking tersedia pada informasi booking."}
                  </p>
                </div>
                <Link
                  to="/survey-booking"
                  className="activity-outline-button"
                >
                  Lihat Detail <span aria-hidden="true">→</span>
                </Link>
              </article>
            ) : (
              <div className="activity-booking-empty">
                <div className="activity-booking-empty-icon" aria-hidden="true">
                  ▣
                </div>
                <div>
                  <h3>Belum Ada Aktivitas Booking</h3>
                  <p>
                    Booking yang tersedia akan ditampilkan di bagian ini.
                    Mulai dengan mencari kost yang sesuai kebutuhanmu.
                  </p>
                </div>
                <Link
                  to="/search-after-login?showAll=true"
                  className="activity-summary-link"
                >
                  Cari Kost <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </section>

          <aside className="activity-history-tip">
            <div className="activity-tip-icon" aria-hidden="true">i</div>
            <div>
              <h3>Tips mencari kost yang tepat</h3>
              <p>
                Simpan kost yang menarik ke daftar favorit agar kamu bisa
                membandingkan harga, lokasi, dan fasilitasnya sebelum memilih.
              </p>
              <Link to="/favorites-after-login">
                Buka Kost Favorit <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default ActivityHistoryAfterLogin;