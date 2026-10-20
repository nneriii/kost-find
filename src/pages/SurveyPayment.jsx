
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/BackLink.css";
import "./SurveyPayment.css";

const SURVEY_FEE = 30000;

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function SurveyPayment() {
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

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!booking || !booking.kosts?.length) {
      setError("Data survei tidak ditemukan. Silakan buat pemesanan survei terlebih dahulu.");
      return;
    }

    if (!proof) {
      setError("Silakan unggah bukti pembayaran terlebih dahulu.");
      return;
    }

    // Tahap prototipe: bukti belum dikirim atau diverifikasi server.
    setMessage(
      "Bukti pembayaran sudah dipilih. Pengiriman dan verifikasi pembayaran belum aktif."
    );
  }

  return (
    <>
      <Header />

      <main className="payment-page">
        <section className="payment-hero">
          <p className="payment-eyebrow">KOSTFIND SERVICE</p>
          <h1>Pembayaran Survei Kost</h1>
          <p>Selesaikan pembayaran untuk pengajuan surveimu.</p>
        </section>

        <Link to="/survey-booking" className="back-link">
          <span className="back-link-arrow" aria-hidden="true">←</span>
          <span>Kembali ke pemesanan survei</span>
        </Link>

        <div className="payment-layout">
          <section className="payment-card">
            <h2>Pembayaran QRIS</h2>
            <p>
              Pindai kode QRIS berikut menggunakan aplikasi
              pembayaran yang mendukung QRIS.
            </p>

            <div className="payment-qris-placeholder">
              <span className="payment-qris-icon">▦</span>
              <strong>QRIS KostFind</strong>
              <span>Gambar QRIS akan ditampilkan di sini</span>
            </div>

            <p className="payment-note">
              Jangan melakukan pembayaran sebelum QRIS resmi
              tersedia dan detail penerima telah dikonfirmasi.
            </p>
          </section>

          <section className="payment-card">
            <h2>Ringkasan Pesanan</h2>

            {booking ? (
              <>
                <div className="payment-booking-info">
                  <p><strong>Nama:</strong> {booking.customer?.name}</p>
                  <p><strong>Tanggal:</strong> {booking.schedule?.date}</p>
                  <p><strong>Jam:</strong> {booking.schedule?.time}</p>
                </div>

                <h3>Kost pilihan</h3>
                <ul className="payment-kost-list">
                  {booking.kosts.map((kost) => (
                    <li key={kost.id}>
                      <strong>{kost.name}</strong>
                      <span>{kost.location}</span>
                    </li>
                  ))}
                </ul>

                <div className="payment-total">
                  <span>Total pembayaran</span>
                  <strong>{formatPrice(SURVEY_FEE)}</strong>
                </div>
              </>
            ) : (
              <p>Data pemesanan survei belum ditemukan.</p>
            )}

            <form onSubmit={handleSubmit} className="payment-upload-form">
              <label htmlFor="payment-proof">
                Unggah bukti pembayaran
              </label>

              <input
                id="payment-proof"
                type="file"
                accept="image/*,.pdf"
                onChange={(event) => {
                  setProof(event.target.files?.[0] || null);
                  setError("");
                  setMessage("");
                }}
              />

              {proof && (
                <p className="payment-file-name">
                  File dipilih: {proof.name}
                </p>
              )}

              {error && (
                <p className="payment-feedback payment-error" role="alert">
                  {error}
                </p>
              )}

              {message && (
                <p className="payment-feedback payment-info" role="status">
                  {message}
                </p>
              )}

              <button type="submit" className="payment-submit-button">
                Konfirmasi Pembayaran
              </button>

              <p className="payment-disclaimer">
                Pembayaran belum terverifikasi. Bukti yang dipilih
                belum dikirim ke server atau tim KostFind.
              </p>
            </form>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default SurveyPayment;
