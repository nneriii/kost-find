
import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { isLoggedIn } from "../utils/auth";
import {
  isFavorite,
  toggleFavorite,
} from "../utils/favorites";
import "./KostCard.css";

function formatPrice(price) {
  if (price == null || price === "") {
    return null;
  }

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function KostCard({ kost }) {
  const navigate = useNavigate();

  const [favorite, setFavorite] = useState(() =>
    kost && isLoggedIn() ? isFavorite(kost.id) : false
  );

  useEffect(() => {
    if (!kost) return;

    const syncFavorite = () => {
      setFavorite(isLoggedIn() && isFavorite(kost.id));
    };

    window.addEventListener("favoritesUpdated", syncFavorite);
    window.addEventListener("storage", syncFavorite);

    return () => {
      window.removeEventListener("favoritesUpdated", syncFavorite);
      window.removeEventListener("storage", syncFavorite);
    };
  }, [kost?.id]);

  if (!kost) return null;

  function handleFavoriteClick(event) {
    event.preventDefault();
    event.stopPropagation();

    if (!isLoggedIn()) {
      navigate("/login", {
        state: { from: window.location.pathname },
      });

      return;
    }

    const added = toggleFavorite(kost.id);
    setFavorite(added);
  }

  return (
    <article className="kost-card">
      <div className="kost-image-wrapper">
        <Link
          to={`/kost/${kost.id}`}
          className="kost-image-link"
          aria-label={`Lihat detail ${kost.name}`}
        >
          <img
            src={kost.image}
            alt={`Kamar ${kost.name}`}
            className="kost-image"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.visibility = "hidden";
            }}
          />
        </Link>

        <button
          type="button"
          className={`kost-favorite-button ${
            favorite ? "is-favorite" : ""
          }`}
          onClick={handleFavoriteClick}
          aria-label={
            favorite
              ? `Hapus ${kost.name} dari favorit`
              : `Tambahkan ${kost.name} ke favorit`
          }
          aria-pressed={favorite}
          title={favorite ? "Hapus dari favorit" : "Tambah ke favorit"}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill={favorite ? "currentColor" : "none"}
          >
            <path
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="kost-content">
        <header className="kost-header">
          <div className="kost-heading">
            <h3>
              <Link to={`/kost/${kost.id}`}>{kost.name}</Link>
            </h3>

            <p className="kost-location">
              <span aria-hidden="true">📍 </span>
              {kost.location}
            </p>

            {kost.type && (
              <span className="kost-type-badge">{kost.type}</span>
            )}
          </div>

          {kost.verified && (
            <span className="verified-badge">Terverifikasi</span>
          )}
        </header>

        {kost.rating != null && (
          <div
            className="kost-rating"
            aria-label={`Rating ${kost.rating} dari 5`}
          >
            <span className="rating-star" aria-hidden="true">★</span>
            <span>{kost.rating}</span>
            <span className="rating-scale">/ 5</span>
          </div>
        )}

        <ul className="facility-list" aria-label="Fasilitas kost">
          {kost.facilities?.slice(0, 5).map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>

        <footer className="kost-footer">
          <p className="kost-price">
            {kost.price != null ? (
              <>
                <strong>{formatPrice(kost.price)}</strong>
                <span>per bulan</span>
              </>
            ) : kost.priceYearly != null ? (
              <>
                <strong>{formatPrice(kost.priceYearly)}</strong>
                <span>per tahun</span>
              </>
            ) : (
              <span>Harga belum tersedia</span>
            )}
          </p>

          <Link
            to={`/kost/${kost.id}`}
            className="button"
            aria-label={`Lihat detail ${kost.name}`}
          >
            Lihat Detail <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>
    </article>
  );
}

export default KostCard;
