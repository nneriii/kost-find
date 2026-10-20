
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import { isLoggedIn } from "../utils/auth";
import "../styles/BackLink.css";
import "./SurveyPaymentAfterLogin.css";

const SURVEY_FEE = 30000;

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function SurveyPaymentAfterLogin() {
  const [proof, setProof] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  let booking = null;

  try {
    const saved = sessionStorage.getItem("kostfind_survey_booking");
    booking = saved ? JSON.parse(saved) : null;
  } catch {
    booking = null;
  }

  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!booking || !Array.isArray(booking.kosts) || !booking.kosts.length) {
      setError(
        "Data survei tidak ditemukan. Silakan buat pemesanan survei terlebih dahulu."
      );
      return;
    }

    if (!proof) {
      setError("Silakan unggah bukti pembayaran terlebih dahulu.");
      return;
    }

    setMessage(
      "Bukti pembayaran sudah dipilih. Pengiriman dan verifikasi pembayaran belum aktif."
    );
  }

  return (
    <>
      <HeaderAfterLogin />

      <main className="payment-after-login-page">
        <section className="payment-after-login-hero">
          <p className="payment-after-login-eyebrow">
            KOSTFIND SERVICE
          </p>
          <h1>Pembayaran Survei Kost</h1>
          <p>Selesaikan pembayaran untuk pengajuan surveimu.</p>
        </section>

        <Link to="/survey-booking-after-login" className="back-link">
          <span className="back-link-arrow" aria-hidden="true">
            ←
          </span>
          <span>Kembali ke pemesanan survei</span>
        </Link>

        <div className="payment-after-login-layout">
          <section className="payment-after-login-card">
            <h2>Pembayaran QRIS</h2>
            <p>
              Pindai kode QRIS berikut menggunakan aplikasi pembayaran
              yang mendukung QRIS.
            </p>

            <div className="payment-after-login-qris">
              <span className="payment-after-login-qris-icon" aria-hidden="true">
                ▦
              </span>
              <strong>QRIS KostFind</strong>
              <span>Gambar QRIS akan ditampilkan di sini</span>
            </div>

            <p className="payment-after-login-note">
              Jangan melakukan pembayaran sebelum QRIS resmi tersedia
              dan detail penerima telah dikonfirmasi.
            </p>
          </section>

          <section className="payment-after-login-card">
            <h2>Ringkasan Pesanan</h2>

            {booking && Array.isArray(booking.kosts) && booking.kosts.length > 0 ? (
              <>
                <div className="payment-after-login-booking-info">
                  <p>
                    <strong>Nama:</strong>{" "}
                    {booking.customer?.name || "-"}
                  </p>
                  <p>
                    <strong>Tanggal:</strong>{" "}
                    {booking.schedule?.date || "-"}
                  </p>
                  <p>
                    <strong>Jam:</strong>{" "}
                    {booking.schedule?.time || "-"}
                  </p>
                </div>

                <h3>Kost pilihan</h3>
                <ul className="payment-after-login-kost-list">
                  {booking.kosts.map((kost) => (
                    <li key={kost.id}>
                      <strong>{kost.name}</strong>
                      <span>{kost.location}</span>
                    </li>
                  ))}
                </ul>

                <div className="payment-after-login-total">
                  <span>Total pembayaran</span>
                  <strong>{formatPrice(SURVEY_FEE)}</strong>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="payment-after-login-upload-form"
                >
                  <label htmlFor="payment-after-login-proof">
                    Unggah bukti pembayaran
                  </label>

                  <input
                    id="payment-after-login-proof"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(event) => {
                      setProof(event.target.files?.[0] || null);
                      setError("");
                      setMessage("");
                    }}
                  />

                  {proof && (
                    <p className="payment-after-login-file-name">
                      File dipilih: {proof.name}
                    </p>
                  )}

                  {error && (
                    <p
                      className="payment-after-login-feedback payment-after-login-error"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  {message && (
                    <p
                      className="payment-after-login-feedback payment-after-login-info"
                      role="status"
                    >
                      {message}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="payment-after-login-submit"
                  >
                    Konfirmasi Pembayaran
                  </button>

                  <p className="payment-after-login-disclaimer">
                    Pembayaran belum terverifikasi. Bukti yang dipilih
                    belum dikirim ke server atau tim KostFind.
                  </p>
                </form>
              </>
            ) : (
              <div className="payment-after-login-empty">
                <p>Data pemesanan survei belum ditemukan.</p>
                <Link to="/survey-booking-after-login">
                  Buat pemesanan survei
                </Link>
              </div>
            )}
          </section>
        </div>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default SurveyPaymentAfterLogin;
