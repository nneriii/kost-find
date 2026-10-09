import { Link } from "react-router-dom";
import "./KostCard.css";

function KostCard({ kost }) {
  if (!kost) {
    return null;
  }

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(kost.price);

  return (
    <article className="kost-card">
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
        />
      </Link>

      <div className="kost-content">
        <header className="kost-header">
          <div className="kost-heading">
            <h3>
              <Link to={`/kost/${kost.id}`}>
                {kost.name}
              </Link>
            </h3>

            <p className="kost-location">
              <span aria-hidden="true">📍 </span>
              {kost.location}
            </p>

            <span
              className={`kost-type-badge ${
                kost.type?.toLowerCase() || ""
              }`}
            >
              {kost.type}
            </span>
          </div>

          {kost.verified && (
            <span className="verified-badge">
              ✓ Terverifikasi
            </span>
          )}
        </header>

        <div
          className="kost-rating"
          aria-label={`Rating ${kost.rating} dari 5`}
        >
          <span className="rating-star" aria-hidden="true">
            ★
          </span>
          <span>{kost.rating}</span>
          <span className="rating-scale">/ 5</span>
        </div>

        <ul
          className="facility-list"
          aria-label="Fasilitas kost"
        >
          {kost.facilities?.map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>

        <footer className="kost-footer">
          <p className="kost-price">
            <strong>{formattedPrice}</strong>
            <span>per bulan</span>
          </p>

          <Link
            to={`/kost/${kost.id}`}
            className="button"
            aria-label={`Lihat detail ${kost.name}`}
          >
            Lihat Detail
            <span aria-hidden="true"> →</span>
          </Link>
        </footer>
      </div>
    </article>
  );
}

export default KostCard;