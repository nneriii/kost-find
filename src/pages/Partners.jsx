import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import partners from "../data/PartnerData";
import "./Partners.css";

function Partners() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [selectedPartner, setSelectedPartner] = useState(null);

  const categories = [
    "Semua",
    ...new Set(partners.map((partner) => partner.category)),
  ];

  const filteredPartners = useMemo(() => {
    return partners.filter((partner) => {
      const keyword = search.trim().toLowerCase();

      const matchesSearch =
        partner.name.toLowerCase().includes(keyword) ||
        partner.description.toLowerCase().includes(keyword) ||
        partner.category.toLowerCase().includes(keyword);

      const matchesCategory =
        category === "Semua" || partner.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  useEffect(() => {
    if (!selectedPartner) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedPartner(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedPartner]);

  function openWhatsApp(number, name) {
    const cleanNumber = number.replace(/\D/g, "");

    if (!cleanNumber) return;

    const message = encodeURIComponent(
      `Halo ${name}, saya mendapatkan informasi dari KostFind. Saya ingin bertanya mengenai layanan yang tersedia.`
    );

    window.open(
      `https://wa.me/${cleanNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <>
    <Header />
    <main className="partners-page">
      <section className="partners-hero">
        <span className="partners-eyebrow">KOSTFIND COMMUNITY</span>
        <h1>Partner UMKM</h1>
        <p>
          Temukan layanan pendukung kebutuhan sehari-hari
          di sekitar area kost kamu.
        </p>
      </section>

      <section className="partners-content">
        <div className="partners-heading">
          <div>
            <h2>Temukan Partner</h2>
            <p>
              Jelajahi layanan yang tersedia untuk penghuni kost.
            </p>
          </div>

          <span className="partners-count">
            {filteredPartners.length} partner
          </span>
        </div>

        <div className="partners-toolbar">
          <div className="partners-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Cari nama atau layanan partner..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Cari partner"
            />
          </div>

          <div className="partners-filters">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={
                  category === item
                    ? "partners-filter active"
                    : "partners-filter"
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {filteredPartners.length > 0 ? (
          <div className="partners-grid">
            {filteredPartners.map((partner) => (
              <button
                type="button"
                className="partner-card"
                key={partner.id}
                onClick={() => setSelectedPartner(partner)}
                aria-label={`Lihat detail ${partner.name}`}
              >
                <div className="partner-card-image">
                  <img
                    src={partner.image}
                    alt={partner.name}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      event.currentTarget.parentElement.classList.add(
                        "image-missing"
                      );
                    }}
                  />

                  <span className="partner-card-category">
                    {partner.category}
                  </span>
                </div>

                <div className="partner-card-body">
                  <h3>{partner.name}</h3>
                  <p>{partner.description}</p>

                  <span className="partner-card-location">
                    <span aria-hidden="true">⌖</span>
                    {partner.location}
                  </span>

                  <Link
                    to={`/partners/${partner.id}`}
                    className="partner-card-link"
                  >
                    Lihat Detail <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="partners-empty">
            <h3>Partner tidak ditemukan</h3>
            <p>Coba kata kunci atau kategori lainnya.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("Semua");
              }}
            >
              Reset pencarian
            </button>
          </div>
        )}
      </section>

      {selectedPartner && (
        <div
          className="partner-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedPartner(null);
            }
          }}
        >
          <section
            className="partner-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="partner-modal-title"
          >
            <button
              type="button"
              className="partner-modal-close"
              onClick={() => setSelectedPartner(null)}
              aria-label="Tutup detail partner"
            >
              ×
            </button>

            <div className="partner-modal-image">
              <img
                src={selectedPartner.image}
                alt={selectedPartner.name}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="partner-modal-content">
              <span className="partner-modal-category">
                {selectedPartner.category}
              </span>

              <h2 id="partner-modal-title">
                {selectedPartner.name}
              </h2>

              <p>{selectedPartner.description}</p>

              <div className="partner-modal-info">
                <div>
                  <span aria-hidden="true">⌖</span>
                  <div>
                    <strong>Lokasi</strong>
                    <p>{selectedPartner.location}</p>
                  </div>
                </div>

                {selectedPartner.hours && (
                  <div>
                    <span aria-hidden="true">◷</span>
                    <div>
                      <strong>Jam operasional</strong>
                      <p>{selectedPartner.hours}</p>
                    </div>
                  </div>
                )}
              </div>

              {selectedPartner.whatsapp ? (
                <button
                  type="button"
                  className="partner-contact-button"
                  onClick={() =>
                    openWhatsApp(
                      selectedPartner.whatsapp,
                      selectedPartner.name
                    )
                  }
                >
                  Hubungi melalui WhatsApp ↗
                </button>
              ) : (
                <p className="partner-contact-note">
                  Informasi kontak partner belum tersedia.
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </main>
    <Footer />
    </>
  );
}

export default Partners;
