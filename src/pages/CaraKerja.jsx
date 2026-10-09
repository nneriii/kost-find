
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./CaraKerja.css";

const steps = [
  {
    number: "01",
    title: "Tentukan Kebutuhan",
    description:
      "Tentukan lokasi kost, anggaran bulanan, tipe kost, dan fasilitas yang kamu butuhkan sebelum mulai mencari.",
    points: [
      "Pilih area di sekitar kampus atau tujuanmu.",
      "Sesuaikan harga dengan anggaran bulanan.",
      "Tentukan tipe kost dan fasilitas pilihanmu.",
    ],
  },
  {
    number: "02",
    title: "Cari dan Bandingkan Kost",
    description:
      "Gunakan fitur pencarian untuk menemukan kost yang sesuai, kemudian bandingkan informasi setiap pilihan.",
    points: [
      "Gunakan filter lokasi, harga, dan tipe kost.",
      "Bandingkan harga dan fasilitas yang tersedia.",
      "Pilih beberapa kost yang menarik untuk diperiksa.",
    ],
  },
  {
    number: "03",
    title: "Periksa Detail Kost",
    description:
      "Buka halaman detail untuk memahami informasi kost sebelum memutuskan pilihan.",
    points: [
      "Periksa foto dan deskripsi yang tersedia.",
      "Perhatikan lokasi, harga, dan fasilitas.",
      "Baca catatan informasi pada halaman detail.",
    ],
  },
  {
    number: "04",
    title: "Konfirmasi kepada Pemilik",
    description:
      "Sebelum menyewa, pastikan seluruh informasi sesuai dengan kondisi kost yang sebenarnya.",
    points: [
      "Konfirmasi ketersediaan kamar.",
      "Tanyakan harga dan biaya tambahan.",
      "Pastikan aturan serta ketentuan sewa.",
    ],
  },
];

function CaraKerja() {
  return (
    <>
      <Header />

      <main className="how-page">
        <section className="how-hero">
          <p className="how-eyebrow">PANDUAN PENGGUNA</p>
          <h1>Temukan Kost dengan Lebih Mudah</h1>
          <p>
            Ikuti langkah sederhana untuk mencari, membandingkan,
            dan memeriksa pilihan kost sesuai kebutuhanmu.
          </p>

          <Link to="/search" className="how-primary-button">
            Mulai Cari Kost <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="how-steps-section">
          <header className="how-section-heading">
            <p className="how-eyebrow">LANGKAH-LANGKAH</p>
            <h2>Bagaimana Cara Kerjanya?</h2>
            <p>
              Dari pencarian hingga konfirmasi, pastikan kamu
              memeriksa informasi kost sebelum mengambil keputusan.
            </p>
          </header>

          <div className="how-steps-list">
            {steps.map((step) => (
              <article className="how-step-card" key={step.number}>
                <div className="how-step-number">{step.number}</div>

                <div className="how-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>

                  <ul>
                    {step.points.map((point) => (
                      <li key={point}>
                        <span aria-hidden="true">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="how-reminder">
          <h2>Sudah siap mencari kost?</h2>
          <p>
            Mulai dengan menentukan lokasi dan anggaran yang
            sesuai dengan kebutuhanmu.
          </p>
          <Link to="/search" className="how-primary-button">
            Jelajahi Kost <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default CaraKerja;