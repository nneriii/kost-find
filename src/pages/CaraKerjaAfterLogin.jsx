
import { Link } from "react-router-dom";
import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import "./CaraKerja.css";
import "./CaraKerjaAfterLogin.css";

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
      "Simpan kost favorit untuk membandingkan pilihanmu.",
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
      "Periksa informasi serta ketentuan kost.",
    ],
  },
  {
    number: "04",
    title: "Pesan Survei Kost",
    description:
      "Jika menemukan kost yang cocok, gunakan fitur survei untuk merencanakan kunjungan sebelum menyewa.",
    points: [
      "Pilih kost yang ingin dikunjungi.",
      "Isi informasi pemesanan survei.",
      "Periksa detail dan status pemesananmu.",
    ],
  },
];

function CaraKerjaAfterLogin() {
  return (
    <>
      <HeaderAfterLogin />

      <main className="how-page how-page-after-login">
        <section className="how-hero">
          <p className="how-eyebrow">PANDUAN PENGGUNA</p>

          <h1>Temukan Kost dengan Lebih Mudah</h1>

          <p>
            Ikuti langkah sederhana untuk mencari, membandingkan,
            menyimpan kost favorit, dan merencanakan survei
            sesuai kebutuhanmu.
          </p>

          <Link to="/search-after-login" className="how-primary-button">
            Mulai Cari Kost <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="how-steps-section">
          <header className="how-section-heading">
            <p className="how-eyebrow">LANGKAH-LANGKAH</p>

            <h2>Bagaimana Cara Kerjanya?</h2>

            <p>
              Manfaatkan fitur KostFind untuk menemukan tempat
              tinggal yang sesuai dengan kebutuhanmu.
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
          <h2>Siap menemukan kost favoritmu?</h2>

          <p>
            Jelajahi pilihan kost, simpan yang kamu suka,
            lalu rencanakan survei sebelum mengambil keputusan.
          </p>

          <div className="how-after-login-actions">
            <Link to="/search-after-login" className="how-primary-button">
              Jelajahi Kost <span aria-hidden="true">→</span>
            </Link>

            <Link
              to="/favorites-after-login"
              className="how-secondary-button"
            >
              Lihat Kost Favorit
            </Link>
          </div>
        </section>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default CaraKerjaAfterLogin;
