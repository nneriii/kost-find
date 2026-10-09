import { Link } from "react-router-dom";

import Header from "../components/Header";
import SearchForm from "../components/SearchForm";
import KostCard from "../components/KostCard";
import Footer from "../components/Footer";

import KostData from "../data/KostData";
import "./Home.css";

function Home() {
  return (
    <>
      <Header />

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">
              KOST FIND
            </p>

            <h1 id="hero-title">
              Temukan Kost Terbaik
              <span> di Sekitar Kampus</span>
            </h1>

            <p className="hero-description">
              Cari kost yang aman, nyaman, dan
              terpercaya sesuai kebutuhanmu.
              Semua informasi kost dalam satu tempat.
            </p>

            <a
              href="#search"
              className="button button-primary button-large"
            >
              Mulai Cari Kost
            </a>
          </div>

          <figure className="hero-visual">
            <div className="hero-card">
              <span>✓ Kost Terverifikasi</span>

              <strong>
                Aman & Terpercaya
              </strong>

              <p>
                Temukan tempat tinggal yang
                sesuai kebutuhanmu.
              </p>
            </div>
          </figure>
        </section>

        <section
          id="search"
          className="search-section"
          aria-labelledby="search-title"
        >
          <header className="section-header">
            <p className="eyebrow">
              FIND YOUR KOST
            </p>

            <h2 id="search-title">
              Cari Kost Sesuai Kebutuhanmu
            </h2>

            <p>
              Gunakan filter untuk menemukan kost
              yang paling sesuai.
            </p>
          </header>

          <SearchForm />
        </section>

        <section
          className="kost-section"
          aria-labelledby="popular-kost-title"
        >
          <header className="section-header">
            <div>
              <p className="eyebrow">
                RECOMMENDATION
              </p>

              <h2 id="popular-kost-title">
                Kost Pilihan
              </h2>
            </div>

            <a href="/search?showAll=true" className="text-link">
              Lihat Semua →
            </a>
          </header>

          <div className="kost-grid">
            {KostData.map((kost) => (
              <KostCard
                key={kost.id}
                kost={kost}
              />
            ))}
          </div>
        </section>
 
        <section
          id="how-it-works"
          className="benefits-section how-it-works-section"
          aria-labelledby="how-title"
        >
          <header className="section-header">
            <p className="eyebrow">HOW IT WORKS</p>

            <h2 id="how-title">
              Cara Mudah Menemukan Kost
            </h2>

            <p>
              Temukan tempat tinggal yang sesuai dengan kebutuhanmu
              melalui tiga langkah sederhana.
            </p>
          </header>

          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <h3>Cari Kost</h3>
              <p>
                Masukkan lokasi, budget bulanan, dan tipe kost
                yang kamu inginkan.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">02</span>
              <h3>Bandingkan Pilihan</h3>
              <p>
                Periksa harga, fasilitas, lokasi, dan informasi
                setiap kost sebelum memilih.
              </p>
            </article>

            <article className="step-card">
              <span className="step-number">03</span>
              <h3>Lihat Detail Kost</h3>
              <p>
                Baca informasi lengkap kost dan konfirmasikan
                ketersediaannya kepada pemilik sebelum menyewa.
              </p>
            </article>
          </div>
        </section>

        <section
          id="how-it-works"
          className="benefits-section"
          aria-labelledby="benefits-title"
        >
          <header className="section-header benefits-heading">
            <p className="eyebrow">WHY KOST FIND?</p>

            <h2 id="benefits-title">
              Cari Kost dengan Lebih Mudah
            </h2>

            <p>
              Temukan tempat tinggal yang sesuai kebutuhanmu
              tanpa harus mencari informasi dari banyak tempat.
            </p>
          </header>

          <div className="benefits-grid">
            <article className="benefit-card">
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path d="m16 16 4.2 4.2" />
                </svg>
              </span>

              <h3>Pencarian Fleksibel</h3>

              <p>
                Gunakan filter lokasi, budget, dan tipe kost
                untuk menemukan pilihan yang sesuai.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" />
                  <path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20" />
                  <path d="M8 7h8M8 10h6" />
                </svg>
              </span>

              <h3>Informasi Fasilitas</h3>

              <p>
                Periksa fasilitas dan deskripsi kost sebelum
                menentukan pilihan tempat tinggal.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>

              <h3>Lokasi Strategis</h3>

              <p>
                Cari kost berdasarkan area agar lebih mudah
                menemukan tempat dekat kampus atau tujuanmu.
              </p>
            </article>

            <article className="benefit-card">
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" />
                  <path d="m8.5 12 2.3 2.3 4.8-5" />
                </svg>
              </span>

              <h3>Informasi Transparan</h3>

              <p>
                Bandingkan harga, lokasi, dan fasilitas
                berdasarkan informasi yang tersedia.
              </p>
            </article>
          </div>
        </section>

        <section
          id="about"
          className="about-section"
          aria-labelledby="about-title"
        >
          <div className="about-content">
            <p className="eyebrow">TENTANG KOST FIND</p>

            <h2 id="about-title">
              Membantu Kamu Menemukan Tempat Tinggal yang Tepat
            </h2>

            <p>
              KOST FIND adalah platform pencarian kost yang membantu
              mahasiswa dan pencari hunian menemukan pilihan tempat
              tinggal berdasarkan lokasi, anggaran, tipe kost, dan
              fasilitas yang dibutuhkan.
            </p>

            <p>
              Kami menghadirkan informasi kost dalam satu tempat agar
              proses pencarian lebih praktis dan mudah dibandingkan
              mencari informasi dari berbagai sumber.
            </p>

            <Link to="/search" className="button button-primary">
              Mulai Cari Kost →
            </Link>
          </div>
        </section>

        <aside
          id="list-kost"
          className="owner-cta"
          aria-labelledby="owner-title"
        >
          <div>
            <p className="eyebrow">PEMILIK KOST</p>

            <h2 id="owner-title">
              Punya Kost untuk Disewakan?
            </h2>

            <p>
              Pasang kost Anda di KOST FIND dan temukan
              calon penghuni yang tepat.
            </p>
            </div>

            <Link to="/register" className="button button-light">
              Pasang Kost →
            </Link>
        </aside>
      </main>

      <Footer />
    </>
  );
}

export default Home;