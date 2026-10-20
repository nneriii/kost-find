
import { Link } from "react-router-dom";
import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import "./TentangKami.css";
import "./TentangKamiAfterLogin.css";

function TentangKamiAfterLogin() {
  return (
    <>
      <HeaderAfterLogin />

      <main className="about-page about-page-after-login">
        <section className="about-hero">
          <p className="about-eyebrow">TENTANG KOSTFIND</p>

          <h1>Membantu Kamu Menemukan Tempat Tinggal yang Tepat</h1>

          <p className="about-hero-description">
            KostFind hadir untuk membantu mahasiswa dan pencari
            hunian menemukan pilihan kost berdasarkan lokasi,
            anggaran, tipe kost, dan fasilitas yang dibutuhkan.
          </p>

          <Link
            to="/search-after-login"
            className="about-primary-button"
          >
            Mulai Cari Kost <span aria-hidden="true">→</span>
          </Link>
        </section>

        <section className="about-mission">
          <div className="about-mission-copy">
            <p className="about-eyebrow">TUJUAN KAMI</p>

            <h2>Pencarian Kost dalam Satu Tempat</h2>

            <p>
              Mencari kost membutuhkan pertimbangan lokasi,
              harga, fasilitas, dan tipe hunian. KostFind
              dirancang untuk menyatukan informasi tersebut
              agar pengguna lebih mudah menemukan dan
              membandingkan pilihan.
            </p>

            <p>
              Kami ingin membantu proses pencarian menjadi
              lebih praktis dengan menyajikan informasi yang
              terstruktur dan mudah dipahami.
            </p>
          </div>

          <div className="about-mission-panel">
            <span className="about-panel-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5.5 9.5V21h13V9.5" />
                <path d="M9 21v-7h6v7" />
              </svg>
            </span>

            <h3>Lebih Mudah Memilih Hunian</h3>

            <p>
              Temukan informasi kost, bandingkan pilihan,
              simpan kost favorit, dan periksa detail sebelum
              merencanakan survei.
            </p>
          </div>
        </section>

        <section className="about-values">
          <header className="about-section-heading">
            <p className="about-eyebrow">NILAI KAMI</p>

            <h2>Hal yang Kami Utamakan</h2>

            <p>
              Pengalaman mencari kost yang lebih praktis,
              jelas, dan sesuai kebutuhan.
            </p>
          </header>

          <div className="about-values-grid">
            <article className="about-value-card">
              <span aria-hidden="true">01</span>
              <h3>Kemudahan</h3>
              <p>
                Informasi kost disusun agar pengguna lebih
                mudah mencari dan membandingkan pilihan.
              </p>
            </article>

            <article className="about-value-card">
              <span aria-hidden="true">02</span>
              <h3>Kejelasan Informasi</h3>
              <p>
                Harga, lokasi, tipe kost, dan fasilitas
                ditampilkan agar lebih mudah diperiksa.
              </p>
            </article>

            <article className="about-value-card">
              <span aria-hidden="true">03</span>
              <h3>Pilihan Sesuai Kebutuhan</h3>
              <p>
                Filter pencarian membantu pengguna
                menyaring pilihan berdasarkan kebutuhannya.
              </p>
            </article>
          </div>
        </section>

        <section className="about-note">
          <h2>Kenali Informasi Sebelum Menyewa</h2>

          <p>
            Informasi yang ditampilkan perlu dikonfirmasi
            kepada pemilik kost. Pastikan harga, fasilitas,
            ketersediaan kamar, dan ketentuan sewa sebelum
            melakukan pembayaran.
          </p>

          <Link
            to="/cara-kerja-after-login"
            className="about-text-link"
          >
            Pelajari cara kerja KostFind →
          </Link>
        </section>

        <section className="about-after-login-cta">
          <div>
            <p className="about-eyebrow">LANGKAH SELANJUTNYA</p>
            <h2>Temukan Kost yang Sesuai dengan Kebutuhanmu</h2>
            <p>
              Mulai pencarian atau lihat kembali kost yang sudah
              kamu simpan sebagai favorit.
            </p>
          </div>

          <div className="about-after-login-actions">
            <Link
              to="/search-after-login"
              className="about-primary-button"
            >
              Cari Kost →
            </Link>

            <Link
              to="/favorites-after-login"
              className="about-secondary-button"
            >
              Kost Favorit
            </Link>
          </div>
        </section>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default TentangKamiAfterLogin;
