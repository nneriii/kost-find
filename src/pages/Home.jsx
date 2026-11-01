
import { supabase } from "../lib/supabaseClient";
import { useMemo, useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faList,
  faStore,
  faClockRotateLeft,
  faArrowRight,
  faCircleCheck,
  faCircleInfo,
  faTriangleExclamation,
  faLocationDot,
  faPlus,
  faLock,
  faXmark,
  faRotate,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import PartnerPage from "../components/PartnerPage";
import Header from "../components/Header";
import "./Home.css";

// =========================================
// FORMAT HARGA
// =========================================

const formatPrice = (price) => {
  if (price === null || price === undefined) {
    return "Harga belum tersedia";
  }

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
};

// =========================================
// FORMAT TANGGAL
// =========================================

const getTodayLocal = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatSurveyDate = (date) => {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

// =========================================
// MEMBACA TOKEN TRANSAKSI
// =========================================

const getSavedTrackingTokens = () => {
  try {
    const savedTokens = JSON.parse(
      localStorage.getItem("kostfind_tracking_tokens") || "[]"
    );

    return Array.isArray(savedTokens) ? savedTokens : [];
  } catch (error) {
    console.error("Gagal membaca token transaksi:", error);
    return [];
  }
};

// =========================================
// LABEL STATUS
// =========================================

const statusLabels = {
  PENDING: "Menunggu Verifikasi Admin",
  VERIFIED: "Terverifikasi",
  REJECTED: "Pembayaran Ditolak",
  MENUNGGU: "MENUNGGU",
  BELUM_BAYAR: "BELUM_BAYAR",
  SUDAH_BAYAR: "SUDAH_BAYAR",
  BELUM_SURVEI: "BELUM_SURVEI",
  SELESAI: "SELESAI",
  pending: "Menunggu Proses",
  confirmed: "Dikonfirmasi",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

// =========================================
// HOME COMPONENT
// =========================================

function Home() {
  const [kostData, setKostData] = useState([]);
  const [transactionCount, setTransactionCount] = useState(0);

  // HALAMAN AKTIF
  const [activeView, setActiveView] = useState("catalog");

  // DATA TRANSAKSI
  const [statusTransactions, setStatusTransactions] = useState([]);
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState("");

  // FILTER KATALOG
  const [area, setArea] = useState("Semua");
  const [sort, setSort] = useState("default");
  const [selectedKost, setSelectedKost] = useState([]);

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [notification, setNotification] = useState(null);

  // FORM SURVEI
  const [showSurveyModal, setShowSurveyModal] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [surveyDate, setSurveyDate] = useState("");
  const [surveyTime, setSurveyTime] = useState("");
  const [paymentProof, setPaymentProof] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // =========================================
  // MENGAMBIL DATA KOST
  // =========================================

  useEffect(() => {
    let isMounted = true;

    const fetchKostData = async () => {
      setLoading(true);
      setErrorMessage("");

      const { data, error } = await supabase
        .from("kosts")
        .select(
          "id, name, area, address, price, price_period, available, image_url, is_active"
        )
        .eq("is_active", true)
        .order("id", { ascending: true });

      if (!isMounted) return;

      if (error) {
        console.error("Gagal mengambil data kost:", error.message);

        setErrorMessage(
          "Data kost gagal dimuat. Silakan coba beberapa saat lagi."
        );

        setLoading(false);
        return;
      }

      setKostData(
        (data || []).map((kost) => ({
          ...kost,
          image: kost.image_url,
        }))
      );

      setLoading(false);
    };

    fetchKostData();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================================
  // JUMLAH TRANSAKSI TERSIMPAN
  // =========================================

  useEffect(() => {
    setTransactionCount(getSavedTrackingTokens().length);
  }, []);

  // =========================================
  // MENGAMBIL STATUS TRANSAKSI
  // =========================================

  async function loadTransactions() {
    const savedTokens = getSavedTrackingTokens();

    setTransactionCount(savedTokens.length);
    setStatusError("");

    if (savedTokens.length === 0) {
      setStatusTransactions([]);
      setStatusLoading(false);
      return;
    }

    setStatusLoading(true);

    try {
      const results = await Promise.all(
        savedTokens.map(async (item) => {
          const { data, error } = await supabase.functions.invoke(
            "get-transaction-status",
            {
              body: {
                tracking_token: item.tracking_token,
              },
            }
          );

          if (error) {
            console.error("Gagal mengambil transaksi:", error);
            throw error;
          }

          if (!data?.success) {
            return {
              error:
                data?.error || "Data transaksi tidak ditemukan.",
              transaction_code: item.transaction_code,
            };
          }

          return {
            ...data,
            transaction_code:
              data.transaction?.transaction_code ||
              item.transaction_code,
          };
        })
      );

      setStatusTransactions(results.reverse());
    } catch (error) {
      console.error("Gagal memuat status transaksi:", error);

      setStatusError(
        "Status transaksi gagal dimuat. Silakan coba kembali."
      );
    } finally {
      setStatusLoading(false);
    }
  }

  // =========================================
  // MEMBUKA HALAMAN STATUS TRANSAKSI
  // =========================================

  async function openTransactionPage() {
    setActiveView("status");
    await loadTransactions();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================
  // MEMBUKA HALAMAN KATALOG
  // =========================================

  function openCatalogPage() {
    setActiveView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================
  // WILAYAH KOST YANG DIPILIH
  // =========================================

  const selectedArea =
    selectedKost.length > 0
      ? kostData.find((kost) => kost.id === selectedKost[0])?.area
      : null;

  // =========================================
  // FILTER DAN SORTING
  // =========================================

  const filteredKost = useMemo(() => {
    const result = kostData.filter(
      (kost) => area === "Semua" || kost.area === area
    );

    if (sort === "low") {
      result.sort((a, b) => {
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return a.price - b.price;
      });
    }

    if (sort === "high") {
      result.sort((a, b) => {
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return b.price - a.price;
      });
    }

    return result;
  }, [kostData, area, sort]);

  // =========================================
  // NOTIFIKASI
  // =========================================

  function showNotification(type, message) {
    setNotification({
      type,
      message,
      id: Date.now(),
    });
  }

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [notification]);

  // =========================================
  // PILIH / BATALKAN KOST
  // =========================================

  function toggleKost(kost) {
    const alreadySelected = selectedKost.includes(kost.id);

    if (alreadySelected) {
      setSelectedKost((current) =>
        current.filter((id) => id !== kost.id)
      );

      showNotification(
        "info",
        `Kost ${kost.name} dihapus dari daftar survei.`
      );

      return;
    }

    if (selectedKost.length >= 3) {
      showNotification(
        "warning",
        "Maksimal hanya dapat memilih 3 kost untuk survei!"
      );

      return;
    }

    if (selectedKost.length > 0 && selectedArea !== kost.area) {
      showNotification(
        "warning",
        `Pilih kost dari wilayah ${selectedArea} saja.`
      );

      return;
    }

    setSelectedKost((current) => [...current, kost.id]);

    showNotification(
      "success",
      `Kost ${kost.name} berhasil ditambahkan ke daftar survei.`
    );
  }

  // =========================================
  // LANJUT SURVEI
  // =========================================

  function continueSurvey() {
    if (selectedKost.length === 0) {
      showNotification(
        "warning",
        "Pilih minimal satu kost sebelum melanjutkan survei."
      );

      return;
    }

    setShowSurveyModal(true);
  }

  // =========================================
  // SUBMIT FORMULIR SURVEI
  // =========================================

  async function handleSubmitSurvey(event) {
    event.preventDefault();

    if (isSubmitting) return;

    if (
      !customerName.trim() ||
      !whatsapp.trim() ||
      !surveyDate ||
      !surveyTime ||
      !paymentProof
    ) {
      showNotification(
        "warning",
        "Lengkapi semua data dan unggah bukti pembayaran."
      );

      return;
    }

    if (surveyDate < getTodayLocal()) {
      showNotification(
        "warning",
        "Tanggal survei tidak boleh sebelum hari ini."
      );

      return;
    }

    if (selectedKost.length === 0) {
      showNotification(
        "warning",
        "Pilih minimal satu kost untuk survei."
      );

      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(paymentProof.type)) {
      showNotification(
        "warning",
        "Format bukti pembayaran harus JPG, PNG, atau WEBP."
      );

      return;
    }

    if (paymentProof.size > 5 * 1024 * 1024) {
      showNotification(
        "warning",
        "Ukuran bukti pembayaran maksimal 5 MB."
      );

      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("customer_name", customerName.trim());
      formData.append("whatsapp", whatsapp.trim());
      formData.append("survey_date", surveyDate);
      formData.append("survey_time", surveyTime);
      formData.append("kost_ids", JSON.stringify(selectedKost));
      formData.append("payment_proof", paymentProof);

      const { data, error } = await supabase.functions.invoke(
        "submit-survey",
        {
          body: formData,
        }
      );

      if (error) {
        console.error("Submit survey error:", error);

        throw new Error(
          data?.error ||
            "Pengajuan gagal dikirim. Silakan coba kembali."
        );
      }

      if (!data?.success || !data?.tracking_token) {
        throw new Error(
          data?.error || "Respons dari server tidak valid."
        );
      }

      // SIMPAN TOKEN TRANSAKSI
      const savedTokens = getSavedTrackingTokens();

      const updatedTokens = [
        ...savedTokens.filter(
          (item) =>
            item.tracking_token !== data.tracking_token
        ),
        {
          tracking_token: data.tracking_token,
          transaction_code: data.transaction_code,
        },
      ];

      localStorage.setItem(
        "kostfind_tracking_tokens",
        JSON.stringify(updatedTokens)
      );

      setTransactionCount(updatedTokens.length);

      // BERSIHKAN FORMULIR
      setCustomerName("");
      setWhatsapp("");
      setSurveyDate("");
      setSurveyTime("");
      setPaymentProof(null);
      setSelectedKost([]);
      setShowSurveyModal(false);

      showNotification(
        "success",
        `Pengajuan berhasil dikirim! Kode transaksi: ${data.transaction_code}`
      );

      // LANGSUNG BUKA HALAMAN STATUS
      setActiveView("status");

      await loadTransactions();

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Gagal mengirim formulir:", error);

      showNotification(
        "warning",
        error.message ||
          "Terjadi kesalahan. Silakan coba kembali."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // =========================================
  // TAMPILAN UTAMA
  // =========================================

  return (
    <>
      <Header />

      {/* NOTIFIKASI */}
      {notification && (
        <div
          className={`toast-notification ${notification.type}`}
          role="status"
          key={notification.id}
        >
          <div className="toast-icon">
            <FontAwesomeIcon
              icon={
                notification.type === "success"
                  ? faCircleCheck
                  : notification.type === "info"
                  ? faCircleInfo
                  : faTriangleExclamation
              }
            />
          </div>

          <p>{notification.message}</p>

          <button
            type="button"
            className="toast-close"
            onClick={() => setNotification(null)}
            aria-label="Tutup notifikasi"
          >
            ×
          </button>
        </div>
      )}

      {/* =========================================
          MODAL FORMULIR SURVEI
      ========================================= */}

      {showSurveyModal && (
        <div
          className="survey-modal-overlay"
          onClick={(event) => {
            if (
              event.target === event.currentTarget &&
              !isSubmitting
            ) {
              setShowSurveyModal(false);
            }
          }}
        >
          <div
            className="survey-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="survey-modal-title"
          >
            <div className="survey-modal-header">
              <div>
                <h2 id="survey-modal-title">
                  Formulir Janji Temu &amp; Biaya Survei Rp30.000
                </h2>

                <p>
                  Lengkapi data pribadi dan lakukan pembayaran awal
                  untuk memesan jadwal pendampingan survei.
                </p>
              </div>

              <button
                type="button"
                className="survey-modal-close"
                onClick={() => setShowSurveyModal(false)}
                disabled={isSubmitting}
                aria-label="Tutup formulir"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitSurvey}>
              <div className="survey-selected-list">
                <strong>Daftar Kost Yang Akan Disurvei:</strong>

                {selectedKost.map((id, index) => {
                  const kost = kostData.find(
                    (item) => item.id === id
                  );

                  if (!kost) return null;

                  return (
                    <div className="survey-selected-item" key={id}>
                      <span>
                        {index + 1}. {kost.name} ({kost.area})
                      </span>

                      <strong>{formatPrice(kost.price)}</strong>
                    </div>
                  );
                })}
              </div>

              <div className="survey-form-grid">
                <div className="survey-form-group">
                  <label htmlFor="customer-name">
                    NAMA LENGKAP
                  </label>

                  <input
                    id="customer-name"
                    type="text"
                    placeholder="Contoh: Budi Santoso"
                    value={customerName}
                    onChange={(e) =>
                      setCustomerName(e.target.value)
                    }
                    maxLength={150}
                    required
                  />
                </div>

                <div className="survey-form-group">
                  <label htmlFor="customer-whatsapp">
                    NOMOR WHATSAPP ACTIVE
                  </label>

                  <input
                    id="customer-whatsapp"
                    type="tel"
                    placeholder="Contoh: 081234567890"
                    value={whatsapp}
                    onChange={(e) =>
                      setWhatsapp(e.target.value)
                    }
                    maxLength={25}
                    required
                  />
                </div>

                <div className="survey-form-group">
                  <label htmlFor="survey-date">
                    TANGGAL SURVEI
                  </label>

                  <input
                    id="survey-date"
                    type="date"
                    value={surveyDate}
                    onChange={(e) =>
                      setSurveyDate(e.target.value)
                    }
                    min={getTodayLocal()}
                    required
                  />
                </div>

                <div className="survey-form-group">
                  <label htmlFor="survey-time">
                    JAM SURVEI
                  </label>

                  <input
                    id="survey-time"
                    type="time"
                    value={surveyTime}
                    onChange={(e) =>
                      setSurveyTime(e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div className="survey-divider" />

              <div className="survey-payment-box">
                <div className="survey-qris-placeholder">
                  <strong>QRIS STANDARD</strong>

                  <div className="qris-placeholder-code">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>

                  <small>QRIS KostFind</small>
                </div>

                <div className="survey-payment-description">
                  <h3>Pembayaran Layanan Survei: Rp 30.000</h3>

                  <p>
                    Silakan scan kode QRIS menggunakan GoPay, OVO,
                    ShopeePay, BCA, Mandiri, atau m-Banking Anda.
                    Simpan dan upload foto bukti pembayaran di bawah ini.
                  </p>
                </div>
              </div>

              <div className="survey-upload-group">
                <label htmlFor="payment-proof">
                  UNGGAH BUKTI TRANSFER RP 30.000
                </label>

                <input
                  id="payment-proof"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) =>
                    setPaymentProof(
                      e.target.files?.[0] || null
                    )
                  }
                  required
                />

                {paymentProof && (
                  <span className="survey-file-name">
                    File: {paymentProof.name}
                  </span>
                )}

                <small>
                  Format JPG, PNG, atau WEBP. Maksimal 5 MB.
                </small>
              </div>

              <div className="survey-modal-footer">
                <button
                  type="button"
                  className="survey-cancel-button"
                  onClick={() => setShowSurveyModal(false)}
                  disabled={isSubmitting}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="survey-submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Mengirim Pengajuan..."
                    : "Kirim & Ajukan Verifikasi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================
          HERO BANNER
      ========================================= */}

      <main className="home-page">
        <section className="hero-banner" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              LAYANAN SURVEI KOST #1 DENPASAR &amp; JIMBARAN
            </span>

            <h1 id="hero-title">
              Cari Kost Nyaman Tanpa Ribet
              <br className="desktop-break" />
              dengan Jaminan Survei Resmi
            </h1>

            <p>
              Pilih maksimal 3 kost dalam satu wilayah (Denpasar atau
              Jimbaran). Tim KostFind siap mengantar dan mendampingi
              proses survei Anda!
            </p>
          </div>

          <div className="hero-building" aria-hidden="true">
            <svg viewBox="0 0 180 240" fill="none">
              <rect
                x="15"
                y="5"
                width="150"
                height="230"
                rx="28"
                fill="#94BED7"
                fillOpacity="0.19"
              />

              <g fill="#0B304C">
                <rect x="40" y="42" width="30" height="30" rx="9" />
                <rect x="85" y="42" width="30" height="30" rx="9" />
                <rect x="130" y="42" width="30" height="30" rx="9" />

                <rect x="40" y="92" width="30" height="30" rx="9" />
                <rect x="85" y="92" width="30" height="30" rx="9" />
                <rect x="130" y="92" width="30" height="30" rx="9" />

                <path d="M80 235V205C80 194 89 185 100 185C111 185 120 194 120 205V235H80Z" />
              </g>
            </svg>
          </div>

          {/* MENU NAVIGASI */}
          <nav className="hero-actions" aria-label="Menu utama">
            <button
              type="button"
              className={`hero-action ${
                activeView === "catalog" ? "primary" : ""
              }`}
              onClick={openCatalogPage}
            >
              <FontAwesomeIcon icon={faList} />
              Katalog Kost
            </button>

            <button
              type="button"
              className={`hero-action ${
                activeView === "partners" ? "primary" : ""
              }`}
              onClick={() => {
                setActiveView("partners");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <FontAwesomeIcon icon={faStore} />
              Katalog KostFind Partner UMKM
            </button>

            <button
              type="button"
              className={`hero-action ${
                activeView === "status" ? "primary" : ""
              }`}
              onClick={openTransactionPage}
            >
              <FontAwesomeIcon icon={faClockRotateLeft} />
              Status Transaksi Saya

              {transactionCount > 0 && (
                <span className="notification-count">
                  {transactionCount}
                </span>
              )}
            </button>
          </nav>
        </section>

        {/* =========================================
            HALAMAN KATALOG KOST
        ========================================= */}

        {activeView === "catalog" && (
          <>
            <section
              className="filter-panel"
              aria-label="Filter katalog kost"
            >
              <div className="filter-group">
                <label htmlFor="area-filter">
                  WILAYAH ADMIN KOST
                </label>

                <select
                  id="area-filter"
                  value={area}
                  onChange={(event) =>
                    setArea(event.target.value)
                  }
                >
                  <option value="Semua">
                    Semua Wilayah (Denpasar &amp; Jimbaran)
                  </option>

                  <option value="Denpasar">Denpasar</option>
                  <option value="Jimbaran">Jimbaran</option>
                </select>
              </div>

              <div className="filter-group sort-group">
                <label htmlFor="sort-filter">
                  URUTKAN HARGA
                </label>

                <select
                  id="sort-filter"
                  value={sort}
                  onChange={(event) =>
                    setSort(event.target.value)
                  }
                >
                  <option value="default">Default</option>
                  <option value="low">Harga Terendah</option>
                  <option value="high">Harga Tertinggi</option>
                </select>
              </div>

              <div className="selection-summary" aria-live="polite">
                <div className="selection-text">
                  <span>
                    Kost Dipilih (Maks. 3, 1 Wilayah):
                  </span>

                  <strong>
                    {selectedKost.length} Kost Dipilih
                  </strong>
                </div>

                <button
                  type="button"
                  className="continue-button"
                  disabled={selectedKost.length === 0}
                  onClick={continueSurvey}
                >
                  Lanjut Survei
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </div>
            </section>

            <section
              id="katalog"
              className="kost-catalog"
              aria-label="Daftar kost"
            >
              {loading && (
                <p className="empty-catalog">
                  Memuat data kost...
                </p>
              )}

              {!loading && errorMessage && (
                <p className="empty-catalog">
                  {errorMessage}
                </p>
              )}

              {!loading &&
                !errorMessage &&
                filteredKost.map((kost) => {
                  const isSelected = selectedKost.includes(kost.id);

                  return (
                    <article
                      className={`kost-card ${
                        isSelected ? "selected" : ""
                      }`}
                      key={kost.id}
                    >
                      <div className="kost-image-wrapper">
                        <img
                          className="kost-image"
                          src={kost.image}
                          alt={`Foto ${kost.name}`}
                          loading="lazy"
                        />

                        <span
                          className={`availability-badge ${
                            kost.available ? "available" : "full"
                          }`}
                        >
                          {kost.available ? (
                            <FontAwesomeIcon icon={faCircleCheck} />
                          ) : (
                            <FontAwesomeIcon icon={faLock} />
                          )}

                          {kost.available ? "TERSEDIA" : "PENUH"}
                        </span>

                        <span className="kost-area-badge">
                          <FontAwesomeIcon icon={faLocationDot} />
                          {kost.area}
                        </span>
                      </div>

                      <div className="kost-card-body">
                        <h2>{kost.name}</h2>

                        <p className="kost-address">
                          <FontAwesomeIcon icon={faLocationDot} />
                          {kost.address}
                        </p>

                        <div className="kost-card-footer">
                          <div className="kost-price">
                            <span>HARGA SEWA</span>

                            <p>
                              {formatPrice(kost.price)}

                              {kost.price !== null &&
                                kost.price !== undefined && (
                                  <small>
                                    {kost.price_period === "yearly"
                                      ? " /thn"
                                      : " /bln"}
                                  </small>
                                )}
                            </p>
                          </div>

                          <button
                            type="button"
                            className={`select-kost-button ${
                              isSelected ? "is-selected" : ""
                            }`}
                            disabled={!kost.available}
                            onClick={() => toggleKost(kost)}
                          >
                            {kost.available ? (
                              isSelected ? (
                                <>
                                  <FontAwesomeIcon icon={faXmark} />
                                  Batal Pilih
                                </>
                              ) : (
                                <>
                                  <FontAwesomeIcon icon={faPlus} />
                                  Pilih Survei
                                </>
                              )
                            ) : (
                              "Kamar Penuh"
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
            </section>

            {!loading &&
              !errorMessage &&
              filteredKost.length === 0 && (
                <p className="empty-catalog">
                  Tidak ada kost di wilayah yang dipilih.
                </p>
              )}
          </>
        )}

        {/* =========================================
            HALAMAN PARTNER UMKM
        ========================================= */}

        {activeView === "partners" && (
          <PartnerPage />
        )}

        {/* =========================================
            HALAMAN STATUS TRANSAKSI
        ========================================= */}

        {activeView === "status" && (
          <section
            id="status-transaksi"
            className="transaction-status-section"
          >
            <div className="transaction-status-heading">
              <h2>Status Permohonan Survei &amp; Transaksi</h2>

              <p>
                Pantau verifikasi awal Rp30.000, hasil survei,
                serta keputusan Deal / Pelunasan Rp20.000.
              </p>
            </div>

            {statusLoading && (
              <div className="transaction-empty">
                Memuat data transaksi...
              </div>
            )}

            {!statusLoading && statusError && (
              <div className="transaction-empty">
                <FontAwesomeIcon icon={faTriangleExclamation} />

                <p>{statusError}</p>

                <button
                  type="button"
                  onClick={loadTransactions}
                >
                  Coba Lagi
                </button>
              </div>
            )}

            {!statusLoading &&
              !statusError &&
              statusTransactions.length === 0 && (
                <div className="transaction-empty">
                  <FontAwesomeIcon icon={faClockRotateLeft} />

                  <h3>Belum Ada Transaksi</h3>

                  <p>
                    Pengajuan survei yang berhasil dikirim akan
                    muncul di halaman ini.
                  </p>

                  <button
                    type="button"
                    onClick={openCatalogPage}
                  >
                    <FontAwesomeIcon icon={faArrowLeft} />
                    Kembali ke Katalog Kost
                  </button>
                </div>
              )}

            {!statusLoading && !statusError && (
              <div className="transaction-list">
                {statusTransactions.map((item, index) => {
                  const transaction = item.transaction;

                  if (!transaction) {
                    return (
                      <article
                        className="transaction-card"
                        key={index}
                      >
                        <span className="transaction-code-label">
                          ID TRANSAKSI: {item.transaction_code}
                        </span>

                        <p>
                          {item.error ||
                            "Data transaksi tidak ditemukan."}
                        </p>
                      </article>
                    );
                  }

                  const verificationStatus =
                    transaction.verification_status || "PENDING";

                  const isVerified =
                    verificationStatus === "VERIFIED";

                  return (
                    <article
                      className="transaction-card"
                      key={
                        transaction.id ||
                        transaction.transaction_code
                      }
                    >
                      <div className="transaction-card-header">
                        <div>
                          <span className="transaction-code-label">
                            ID TRANSAKSI:{" "}
                            {transaction.transaction_code}
                          </span>

                          <h3>
                            {transaction.customer_name} ({transaction.whatsapp || "-"})
                          </h3>
                        </div>

                        <span
                          className={`transaction-main-status ${
                            isVerified ? "verified" : "pending"
                          }`}
                        >
                          <FontAwesomeIcon
                            icon={faClockRotateLeft}
                          />

                          {statusLabels[verificationStatus] ||
                            verificationStatus}

                          {" (Rp "}
                          {Number(
                            transaction.survey_fee || 30000
                          ).toLocaleString("id-ID")}
                          {")"}
                        </span>
                      </div>

                      <div className="transaction-card-content">
                        <div className="transaction-kost-panel">
                          <h4>KOST YANG DISURVEI:</h4>

                          {(item.details || []).map(
                            (kost, kostIndex) => (
                              <div
                                className="transaction-kost-item"
                                key={kost.id || kostIndex}
                              >
                                <strong>
                                  {kost.kost_name}
                                </strong>

                                <span>
                                  Area {kost.kost_area}
                                </span>

                                <small>
                                  {formatPrice(kost.kost_price)}
                                  {kost.price_period === "yearly"
                                    ? " /thn"
                                    : " /bln"}
                                </small>
                              </div>
                            )
                          )}
                        </div>

                        <div className="transaction-payment-panel">
                          <div className="transaction-info-row">
                            <span>Jadwal Survei:</span>

                            <strong>
                              {transaction.survey_date}
                              {" @ "}
                              {transaction.survey_time?.slice(0, 5) || "-"}
                              {" WITA"}
                            </strong>
                          </div>

                          <div className="transaction-info-row">
                            <span>
                              Biaya Survei Awal (Rp30k):
                            </span>

                            <strong className="transaction-payment-status">
                              {statusLabels[
                                transaction.initial_payment_status
                              ] ||
                                transaction.initial_payment_status ||
                                "-"}
                            </strong>
                          </div>

                          <div className="transaction-info-row">
                            <span>Pelunasan Deal (Rp20k):</span>

                            <strong>
                              {statusLabels[
                                transaction.deal_status
                              ] ||
                                transaction.deal_status ||
                                "-"}
                            </strong>
                          </div>

                          {transaction.notes && (
                            <div className="transaction-admin-notes">
                              <strong>Catatan Admin</strong>
                              <p>{transaction.notes}</p>
                            </div>
                          )}

                          <button
                            type="button"
                            className="transaction-contact-button"
                            disabled={!isVerified}
                          >
                            <FontAwesomeIcon icon={faLock} />

                            {isVerified
                              ? "Hubungi Admin WA"
                              : "Hubungi Admin WA (Terkunci Hingga Verifikasi Rp30k)"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}

export default Home;