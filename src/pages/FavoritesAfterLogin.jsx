
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import KostCardAfterLogin from "../components/KostCardAfterLogin";
import KostData from "../data/KostData";
import { getFavorites } from "../utils/favorites";

import "./FavoritesAfterLogin.css";

function FavoritesAfterLogin() {
  const [favoriteIds, setFavoriteIds] = useState(() => getFavorites());

  useEffect(() => {
    const syncFavorites = () => {
      setFavoriteIds(getFavorites());
    };

    window.addEventListener("favoritesUpdated", syncFavorites);
    window.addEventListener("storage", syncFavorites);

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
      <HeaderAfterLogin />

      <main className="favorites-after-login-page">
        <section className="favorites-after-login-section">
          <header className="favorites-after-login-header">
            <p className="eyebrow">YOUR FAVORITES</p>
            <h1>Kost Favorit Saya</h1>
            <p>
              Semua kost pilihanmu tersimpan di satu tempat.
              Bandingkan pilihanmu dan temukan hunian yang paling cocok.
            </p>
          </header>

          {favoriteKosts.length > 0 ? (
            <>
              <div className="favorites-after-login-toolbar">
                <div>
                  <h2>Koleksi Kost Pilihan</h2>
                  <p>Daftar kost yang kamu simpan.</p>
                </div>

                <span className="favorites-after-login-count">
                  {favoriteKosts.length} kost tersimpan
                </span>
              </div>

              <div className="favorites-after-login-grid">
                {favoriteKosts.map((kost) => (
                  <KostCardAfterLogin key={kost.id} kost={kost} />
                ))}
              </div>
            </>
          ) : (
            <div className="favorites-after-login-empty">
              <div
                className="favorites-after-login-empty-icon"
                aria-hidden="true"
              >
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

              <Link
                to="/search-after-login?showAll=true"
                className="favorites-after-login-button"
              >
                Jelajahi Kost <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </section>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default FavoritesAfterLogin;
