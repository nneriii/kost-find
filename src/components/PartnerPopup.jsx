
import { useEffect, useRef, useState } from "react";
import "./PartnerPopup.css";

const SESSION_KEY = "kostfind_partner_popup_closed";

const partners = [
  {
    category: "Kesehatan",
    name: "Klinik Unud",
    description:
      "Layanan medis umum, pemeriksaan kesehatan, dan informasi layanan kesehatan di sekitar kampus dan kost Jimbaran.",
    info: "Informasi jam operasional perlu dikonfirmasi.",
    icon: "✚",
    image: "/images/partners/klinik-unud.jpg",
  },
  {
    category: "Kesehatan & Obat",
    name: "Apotek Sari Dewi",
    description:
      "Informasi kebutuhan obat-obatan, vitamin, dan perlengkapan pertolongan pertama untuk anak kost.",
    info: "Informasi jam operasional perlu dikonfirmasi.",
    icon: "✚",
    image: "/images/partners/apotek-sari-dewi.jpg",
  },
  {
    category: "Kesehatan & Care",
    name: "Imuts Baby",
    description:
      "Informasi layanan perawatan dan kebutuhan perlengkapan bayi.",
    info: "Hubungi penyedia untuk informasi layanan.",
    icon: "♡",
    image: "/images/partners/imuts-baby.jpg",
  },
  {
    category: "Laundry Antar-Jemput",
    name: "CleanWash Laundry",
    description:
      "Layanan cuci dan setrika untuk membantu kebutuhan sehari-hari penghuni kost.",
    info: "Layanan antar-jemput perlu dikonfirmasi.",
    icon: "♧",
    image: "/images/partners/cleanwash-laundry.jpg",
  },
  {
    category: "Rental Motor & Print",
    name: "Jimbaran Scooter Rent & Print",
    description:
      "Informasi layanan sewa motor dan percetakan untuk mahasiswa di area Jimbaran.",
    info: "Informasi harga dan ketersediaan perlu dikonfirmasi.",
    icon: "⌁",
    image: "/images/partners/scooter-rent-print.jpg",
  },
];

function PartnerPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const TOTAL_SLIDES = partners.length + 1;
  const AUTO_SLIDE_INTERVAL = 1000;

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "true") {
        return;
      }
    } catch {
      // Tetap izinkan popup tampil jika sessionStorage tidak tersedia.
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 500);

    return () => window.clearTimeout(timer);
  }, []);

  function closePopup() {
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Popup tetap bisa ditutup jika penyimpanan tidak tersedia.
    }

    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closePopup();
      }

      if (event.key === "ArrowRight") {
        setActiveSlide((current) =>
          Math.min(current + 1, partners.length)
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveSlide((current) =>
          Math.max(current - 1, 0)
        );
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isPaused) return;

    const interval = window.setInterval(() => {
        setActiveSlide((current) => (current + 1) % TOTAL_SLIDES);
    }, AUTO_SLIDE_INTERVAL);

    return () => window.clearInterval(interval);
  }, [isOpen, isPaused]);

  if (!isOpen) return null;

  const isWelcomeSlide = activeSlide === 0;
  const partner = partners[activeSlide - 1];

  function nextSlide() {
    if (activeSlide === TOTAL_SLIDES - 1) {
        closePopup();
    } else {
        setActiveSlide((current) => current + 1);
    }
  }

  function previousSlide() {
    setActiveSlide(
        (current) => (current - 1 + TOTAL_SLIDES) % TOTAL_SLIDES
    );
  }

  return (
    <div
      className="partner-popup-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          closePopup();
        }
      }}
    >
      <section
        className="partner-popup"
        role="dialog"
        aria-modal="true"
        aria-label="Informasi Partner UMKM KostFind"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >

        {isWelcomeSlide ? (
          <div className="partner-welcome">
            <img
              src="/images/logo.png"
              alt=""
              className="partner-welcome-logo"
            />

            <span className="partner-welcome-badge">
              KostFind
            </span>

            <h2>Selamat Datang di KostFind!</h2>

            <p>
              Platform pencari kost dan layanan survei
              untuk wilayah Jimbaran dan Denpasar.
            </p>
          </div>
        ) : (
          <div className="partner-detail">
            <div className="partner-image-wrap">
              <img
                className="partner-image"
                src={partner.image}
                alt={partner.name}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <span className="partner-category">
                {partner.icon} {partner.category}
              </span>
            </div>

            <div className="partner-detail-content">
              <h2>{partner.name}</h2>
              <p>{partner.description}</p>
              <span className="partner-info">
                {partner.info}
              </span>
            </div>
          </div>
        )}

        <div className="partner-popup-bottom">
          {!isWelcomeSlide && <div className="partner-slide-spacer" />}

          <div className="partner-popup-navigation">
            <button
              type="button"
              className="partner-nav-button partner-prev"
              onClick={previousSlide}
              disabled={activeSlide === 0}
            >
              ‹ Sebelumnya
            </button>

            <div
              className="partner-dots"
              aria-label={`Slide ${activeSlide + 1} dari ${
                partners.length + 1
              }`}
            >
              {Array.from(
                { length: partners.length + 1 },
                (_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`partner-dot ${
                      activeSlide === index ? "active" : ""
                    }`}
                    aria-label={`Buka slide ${index + 1}`}
                    aria-current={
                      activeSlide === index ? "step" : undefined
                    }
                    onClick={() => setActiveSlide(index)}
                  />
                )
              )}
            </div>

            <button
              type="button"
              className="partner-nav-button partner-next"
              onClick={nextSlide}
            >
              {activeSlide === TOTAL_SLIDES - 1
                ? "Selesai ✓"
                : "Lanjut UMKM ›"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PartnerPopup;
