import { useMemo, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import KostData from "../data/KostData";
import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import { isLoggedIn } from "../utils/auth";
import "../styles/BackLink.css";
import "./SurveyBooking.css";

const SURVEY_FEE = 30000;
const MAX_KOST = 3;

function getKostArea(kost) {
  const area = (kost.area || "").trim();

  if (area) return area.toLowerCase();

  return (kost.location || "").trim().toLowerCase();
}

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function SurveyBookingAfterLogin() {
  const navigate = useNavigate();
  const [selectedIds, setSelectedIds] = useState([]);
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    date: "",
    time: "",
  });
  const [error, setError] = useState("");

  const selectedKosts = useMemo(
    () =>
      selectedIds
        .map((id) => KostData.find((kost) => String(kost.id) === id))
        .filter(Boolean),
    [selectedIds]
  );

  const selectedArea = selectedKosts.length
    ? getKostArea(selectedKosts[0])
    : "";

  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  function toggleKost(kost) {
    const id = String(kost.id);
    const area = getKostArea(kost);

    setError("");

    if (selectedIds.includes(id)) {
      setSelectedIds((current) =>
        current.filter((selectedId) => selectedId !== id)
      );
      return;
    }

    if (selectedIds.length >= MAX_KOST) {
      setError("Maksimal memilih 3 kost untuk satu survei.");
      return;
    }

    if (selectedArea && selectedArea !== area) {
      setError(
        "Pilih kost di area yang sama. Hapus pilihan sebelumnya jika ingin mengganti area."
      );
      return;
    }

    setSelectedIds((current) => [...current, id]);
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (selectedKosts.length === 0) {
      setError("Pilih minimal satu kost untuk survei.");
      return;
    }

    if (
      !form.name.trim() ||
      !form.whatsapp.trim() ||
      !form.date ||
      !form.time
    ) {
      setError("Lengkapi semua data pemesanan terlebih dahulu.");
      return;
    }

    const whatsappDigits = form.whatsapp.replace(/\D/g, "");

    if (whatsappDigits.length < 9 || whatsappDigits.length > 15) {
      setError("Masukkan nomor WhatsApp yang valid.");
      return;
    }

    const booking = {
      id: `SURVEY-${Date.now()}`,
      customer: {
        name: form.name.trim(),
        whatsapp: form.whatsapp.trim(),
      },
      schedule: {
        date: form.date,
        time: form.time,
      },
      kosts: selectedKosts.map((kost) => ({
        id: kost.id,
        name: kost.name,
        location: kost.location || kost.area || "Lokasi belum tersedia",
        area: kost.area || kost.location || "",
      })),
      totalFee: SURVEY_FEE,
      status: "Menunggu pembayaran",
    };

    try {
      sessionStorage.setItem(
        "kostfind_survey_booking",
        JSON.stringify(booking)
      );

      navigate("/survey-payment-after-login");
    } catch {
      setError(
        "Data belum dapat disimpan. Periksa pengaturan browser dan coba lagi."
      );
    }
  }

  return (
    <>
      <HeaderAfterLogin />

      <main className="survey-page survey-after-login">
        <header className="survey-hero">
          <p className="survey-eyebrow">KOSTFIND SERVICE</p>
          <h1>Pesan Survei Kost</h1>
          <p>
            Pilih hingga 3 kost dalam area yang sama untuk dijadwalkan
            dalam satu permintaan survei.
          </p>
        </header>

        <Link
          to="/search-after-login?showAll=true"
          className="back-link"
        >
          <span className="back-link-arrow" aria-hidden="true">
            ←
          </span>
          <span>Kembali mencari kost</span>
        </Link>

        <div className="survey-layout">
          <section className="survey-selection">
            <div className="survey-section-heading">
              <div>
                <h2>Pilih Kost</h2>
                <p>Pilih kost yang ingin kamu kunjungi.</p>
              </div>

              <span className="survey-counter">
                {selectedIds.length}/{MAX_KOST} dipilih
              </span>
            </div>

            <div className="survey-kost-grid">
              {KostData.map((kost) => {
                const selected = selectedIds.includes(String(kost.id));
                const disabled =
                  !selected && selectedIds.length >= MAX_KOST;

                return (
                  <article
                    className={`survey-kost-card ${
                      selected ? "is-selected" : ""
                    }`}
                    key={kost.id}
                  >
                    <img
                      src={kost.image}
                      alt={kost.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                    />

                    <div className="survey-kost-content">
                      <label className="survey-kost-checkbox">
                        <input
                          type="checkbox"
                          checked={selected}
                          disabled={disabled}
                          onChange={() => toggleKost(kost)}
                        />
                        <span>{selected ? "Dipilih" : "Pilih kost"}</span>
                      </label>

                      <h3>{kost.name}</h3>

                      <p className="survey-kost-location">
                        {kost.location ||
                          kost.area ||
                          "Lokasi belum tersedia"}
                      </p>

                      <strong>
                        {kost.price != null
                          ? `${formatPrice(kost.price)}/bulan`
                          : "Harga belum tersedia"}
                      </strong>

                      {selected && (
                        <span className="survey-selected-label">
                          ✓ Masuk daftar survei
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {KostData.length === 0 && (
              <p className="survey-notice">
                Belum ada data kost yang tersedia.
              </p>
            )}
          </section>

          <aside className="survey-sidebar">
            <section className="survey-summary">
              <p className="survey-eyebrow">RINGKASAN</p>
              <h2>Survei Kost</h2>

              <div className="survey-summary-row">
                <span>Jumlah kost</span>
                <strong>{selectedKosts.length} kost</strong>
              </div>

              <div className="survey-summary-row">
                <span>Biaya survei</span>
                <strong>{formatPrice(SURVEY_FEE)}</strong>
              </div>

              <p className="survey-summary-note">
                Biaya berlaku untuk satu pemesanan dengan maksimal 3 kost
                di area yang sama.
              </p>

              {selectedKosts.length > 0 && (
                <div className="survey-selected-list">
                  <h3>Kost pilihanmu</h3>

                  {selectedKosts.map((kost) => (
                    <div className="survey-selected-item" key={kost.id}>
                      <span>{kost.name}</span>
                      <button
                        type="button"
                        onClick={() => toggleKost(kost)}
                        aria-label={`Hapus ${kost.name}`}
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <form className="survey-form" onSubmit={handleSubmit}>
              <h2>Data Pemesan</h2>
              <p className="survey-form-description">
                Lengkapi data untuk mengajukan jadwal survei.
              </p>

              <div className="survey-field">
                <label htmlFor="survey-after-name">Nama lengkap *</label>
                <input
                  id="survey-after-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  required
                />
              </div>

              <div className="survey-field">
                <label htmlFor="survey-after-whatsapp">
                  Nomor WhatsApp *
                </label>
                <input
                  id="survey-after-whatsapp"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={form.whatsapp}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890"
                  required
                />
              </div>

              <div className="survey-field">
                <label htmlFor="survey-after-date">Tanggal survei *</label>
                <input
                  id="survey-after-date"
                  name="date"
                  type="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={form.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="survey-field">
                <label htmlFor="survey-after-time">Jam survei *</label>
                <input
                  id="survey-after-time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && (
                <p className="survey-message survey-error" role="alert">
                  {error}
                </p>
              )}

              <button className="survey-submit-button" type="submit">
                Lanjut ke Pembayaran <span aria-hidden="true">→</span>
              </button>

              <p className="survey-disclaimer">
                Pengajuan ini belum menjadi konfirmasi jadwal atau bukti
                pembayaran. Data disimpan sementara di browser.
              </p>
            </form>
          </aside>
        </div>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default SurveyBookingAfterLogin;