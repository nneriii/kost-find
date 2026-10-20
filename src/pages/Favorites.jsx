
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { isLoggedIn } from "../utils/auth";
import Header from "../components/Header";
import Footer from "../components/Footer";
import KostCard from "../components/KostCard";
import KostData from "../data/KostData";
import { getFavorites } from "../utils/favorites";

import "./Favorites.css";

function Favorites() {
  const [favoriteIds, setFavoriteIds] = useState(getFavorites);

  useEffect(() => {
    const syncFavorites = () => {
      setFavoriteIds(getFavorites());
    };

    window.addEventListener("favoritesUpdated", syncFavorites);
    window.addEventListener("storage", syncFavorites);

    if (!isLoggedIn()) {
      return <Navigate to="/login" replace />;
    }

    return () => {
      window.removeEventListener("favoritesUpdated", syncFavorites);
      window.removeEventListener("storage", syncFavorites);
    };
  }, []);

  const favoriteKosts = KostData.filter((kost) =>
    favoriteIds.some((id) => String(id) === String(kost.id))
  );

  return (
    <>
      <Header />

      <main className="favorites-page">
        <section className="favorites-section">
          <header className="section-header">
            <p className="eyebrow">YOUR FAVORITES</p>
            <h1>Kost Favorit</h1>
            <p>
              Simpan kost yang kamu suka agar lebih mudah
              membandingkan pilihan tempat tinggalmu.
            </p>
          </header>

          {favoriteKosts.length > 0 ? (
            <>
              <p className="favorites-count">
                {favoriteKosts.length} kost tersimpan
              </p>

              <div className="kost-grid">
                {favoriteKosts.map((kost) => (
                  <KostCard key={kost.id} kost={kost} />
                ))}
              </div>
            </>
          ) : (
            <div className="favorites-empty">
              <div className="favorites-empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h2>Belum Ada Kost Favorit</h2>

              <p>
                Tekan ikon hati pada kost yang kamu suka.
                Kost pilihanmu akan muncul di halaman ini.
              </p>

              <Link to="/search" className="button button-primary">
                Jelajahi Kost <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Favorites;
