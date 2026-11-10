
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCheckCircle,
  faBolt,
  faPlay,
  faMapMarkerAlt
} from "@fortawesome/free-solid-svg-icons";

import { supabase } from "../lib/supabaseClient";
import "./KostDetail.css";

function formatPrice(price) {
  if (price == null) return null;

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function KostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [kost, setKost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    async function fetchKostDetail() {
      setLoading(true);
      setErrorMessage("");

      const { data, error } = await supabase
        .from("kosts")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) {
        setErrorMessage("Gagal mengambil data kost.");
        setLoading(false);
        return;
      }

      if (!data) {
        setErrorMessage("Data kost tidak ditemukan.");
        setLoading(false);
        return;
      }

      setKost(data);
      setSelectedImage(data.images?.[0] || data.image_url || "");
      setLoading(false);
    }

    fetchKostDetail();
  }, [id]);

  if (loading) {
    return <div className="detail-loading">Memuat detail kost...</div>;
  }

  if (errorMessage || !kost) {
    return (
      <div className="detail-error">
        <p>{errorMessage || "Data kost tidak ditemukan."}</p>
        <button onClick={() => navigate("/")}>Kembali</button>
      </div>
    );
  }

  const images =
    Array.isArray(kost.images) && kost.images.length > 0
      ? kost.images
      : kost.image_url
        ? [kost.image_url]
        : [];

  const videos = Array.isArray(kost.videos) ? kost.videos : [];
  const facilities = Array.isArray(kost.facilities)
    ? kost.facilities
    : [];

  const priceOptions = [
    { label: "Sewa bulanan", price: kost.price, period: "/ bulan" },
    {
      label: "Sewa tahunan",
      price: kost.price_yearly,
      period: "/ tahun",
    },
    {
      label: "Untuk 2 orang",
      price: kost.price_for_two,
      period: "/ bulan",
    },
    {
      label: "Dengan kulkas",
      price: kost.price_with_fridge,
      period: "/ bulan",
    },
  ].filter((item) => item.price != null);

  return (
    <main className="kost-detail-page">
      <div className="detail-container">
        <button
          className="detail-back-button"
          onClick={() => navigate(-1)}
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Kembali
        </button>

        {/* GALERI FOTO */}
        <div className="detail-gallery">
          <div className="detail-main-image">
            {selectedImage ? (
              <img src={selectedImage} alt={kost.name} />
            ) : (
              <div className="detail-no-image">
                Foto belum tersedia
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="detail-thumbnails">
              {images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  className={
                    selectedImage === image
                      ? "thumbnail active"
                      : "thumbnail"
                  }
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image}
                    alt={`${kost.name} ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* JUDUL KOST */}
        <div className="detail-heading">
          <div>
            {kost.type && (
              <span className="detail-type"></span>
            )}
            <h1>{kost.name}</h1>

            <p className="detail-location">
                <FontAwesomeIcon icon={faMapMarkerAlt} />
                {kost.area}, {kost.address}
              </p>
          </div>

          {kost.available && (
            <span className="detail-availability">
              <FontAwesomeIcon icon={faCheckCircle} />
              Tersedia
            </span>
          )}
        </div>

        {/* INFORMASI KOST */}
        <section className="detail-information">
          {/* KOLOM KIRI */}
          <div className="detail-left-column">
            <article className="detail-section">
              <h2>Deskripsi Kost</h2>
              <p className="detail-description">
                {kost.description ||
                  "Belum ada deskripsi untuk kost ini."}
              </p>
            </article>

            <article className="detail-section">
              <h2>Fasilitas</h2>

              {facilities.length > 0 ? (
                <div className="detail-facilities">
                  {facilities.map((facility, index) => (
                    <div className="facility-item" key={index}>
                      <FontAwesomeIcon icon={faCheckCircle} />
                      <span>{facility}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="detail-muted">
                  Informasi fasilitas belum tersedia.
                </p>
              )}
            </article>
          </div>

          {/* KOLOM KANAN */}
          <div className="detail-right-column">
            {priceOptions.length > 0 && (
              <article className="detail-section">
                <h2>Informasi Harga</h2>

                <div className="detail-price-grid">
                  {priceOptions.map((item) => (
                    <div
                      className="detail-price-card"
                      key={item.label}
                    >
                      <span>{item.label}</span>
                      <strong>{formatPrice(item.price)}</strong>
                      <small>{item.period}</small>
                    </div>
                  ))}
                </div>
              </article>
            )}

            <article className="detail-section">
              <h2>
                <FontAwesomeIcon icon={faBolt} />
                Informasi Listrik
              </h2>
              <p className="detail-electricity">
                {kost.electricity ||
                  "Informasi listrik belum tersedia."}
              </p>
            </article>
          </div>
        </section>

        {/* VIDEO KOST */}
        {videos.length > 0 && (
          <section className="detail-section detail-video-section">
            <h2>
              <FontAwesomeIcon icon={faPlay} />
              Video Kost
            </h2>

            <div className="detail-videos">
              {videos.map((video, index) => (
                <video
                  key={index}
                  controls
                  preload="metadata"
                  playsInline
                >
                  <source src={video} />
                  Browser kamu tidak mendukung video.
                </video>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default KostDetail;