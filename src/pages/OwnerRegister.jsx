
import { useState } from "react";
import { Link } from "react-router-dom";
import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import "./OwnerRegister.css";

const initialForm = {
  ownerName: "",
  email: "",
  whatsapp: "",
  kostName: "",
  location: "",
  address: "",
  type: "",
  price: "",
  facilities: [],
  description: "",
};

const facilityOptions = [
  "Wi-Fi",
  "Kamar mandi dalam",
  "AC",
  "Kasur",
  "Lemari",
  "Meja belajar",
  "Parkir motor",
  "Dapur bersama",
  "Laundry",
  "Listrik termasuk",
];

function OwnerRegister() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleFacilityChange(facility) {
    setForm((previous) => ({
      ...previous,
      facilities: previous.facilities.includes(facility)
        ? previous.facilities.filter((item) => item !== facility)
        : [...previous.facilities, facility],
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleReset() {
    setForm(initialForm);
    setSubmitted(false);
  }

  return (
    <>
      <HeaderAfterLogin />

      <main className="owner-register-page">
        <section className="owner-hero">
          <div className="owner-hero-inner">
            <span className="owner-eyebrow">
              KOSTFIND PROPERTY PARTNER
            </span>

            <h1>
              Pasang Kost Anda,
              <br />
              <span>Jangkau Lebih Banyak Penghuni</span>
            </h1>

            <p>
              Perkenalkan properti Anda kepada calon penghuni
              dan bantu mereka menemukan tempat tinggal yang sesuai.
            </p>

            <a href="#owner-form" className="owner-hero-button">
              Mulai Daftarkan Kost <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section className="owner-benefits">
          <article className="owner-benefit-card">
            <span className="owner-benefit-icon" aria-hidden="true">
              ◎
            </span>
            <h2>Jangkauan Lebih Luas</h2>
            <p>
              Perkenalkan kost Anda kepada calon penghuni
              melalui platform KostFind.
            </p>
          </article>

          <article className="owner-benefit-card">
            <span className="owner-benefit-icon" aria-hidden="true">
              ✓
            </span>
            <h2>Informasi Lebih Jelas</h2>
            <p>
              Tampilkan harga, fasilitas, dan lokasi agar
              calon penghuni mudah membandingkan pilihan.
            </p>
          </article>

          <article className="owner-benefit-card">
            <span className="owner-benefit-icon" aria-hidden="true">
              ♧
            </span>
            <h2>Lebih Praktis</h2>
            <p>
              Siapkan informasi properti dalam satu formulir
              yang mudah diisi.
            </p>
          </article>
        </section>

        <section className="owner-form-section" id="owner-form">
          <div className="owner-form-heading">
            <span className="owner-eyebrow">FORMULIR PENDAFTARAN</span>
            <h2>Daftarkan Properti Anda</h2>
            <p>
              Isi informasi berikut dengan benar. Kolom bertanda
              bintang (*) wajib diisi.
            </p>
          </div>

          {submitted ? (
            <div className="owner-success" role="status">
              <span className="owner-success-icon" aria-hidden="true">
                ✓
              </span>

              <h2>Formulir berhasil divalidasi!</h2>

              <p>
                Informasi kost <strong>{form.kostName}</strong> sudah
                diperiksa di halaman ini. Namun, data belum dikirim
                atau disimpan ke database KostFind.
              </p>

              <div className="owner-success-actions">
                <button
                  type="button"
                  className="owner-primary-button"
                  onClick={handleReset}
                >
                  Isi Formulir Lagi
                </button>

                <Link
                  to="/home-after-login"
                  className="owner-secondary-button"
                >
                  Kembali ke Beranda
                </Link>
              </div>
            </div>
          ) : (
            <form className="owner-form" onSubmit={handleSubmit}>
              <div className="owner-form-block">
                <div className="owner-form-block-heading">
                  <span>01</span>
                  <div>
                    <h3>Informasi Pemilik</h3>
                    <p>Informasi kontak yang dapat dihubungi.</p>
                  </div>
                </div>

                <div className="owner-form-grid">
                  <div className="owner-field">
                    <label htmlFor="ownerName">
                      Nama pemilik <span>*</span>
                    </label>
                    <input
                      id="ownerName"
                      name="ownerName"
                      value={form.ownerName}
                      onChange={handleChange}
                      placeholder="Masukkan nama lengkap"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="owner-field">
                    <label htmlFor="email">
                      Email <span>*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="nama@email.com"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="owner-field owner-field-full">
                    <label htmlFor="whatsapp">
                      Nomor WhatsApp <span>*</span>
                    </label>
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      value={form.whatsapp}
                      onChange={handleChange}
                      placeholder="Contoh: 081234567890"
                      autoComplete="tel"
                      required
                    />
                    <small>
                      Gunakan nomor aktif yang bisa dihubungi calon penghuni.
                    </small>
                  </div>
                </div>
              </div>

              <div className="owner-form-block">
                <div className="owner-form-block-heading">
                  <span>02</span>
                  <div>
                    <h3>Informasi Properti</h3>
                    <p>Jelaskan kost yang ingin Anda tawarkan.</p>
                  </div>
                </div>

                <div className="owner-form-grid">
                  <div className="owner-field owner-field-full">
                    <label htmlFor="kostName">
                      Nama kost <span>*</span>
                    </label>
                    <input
                      id="kostName"
                      name="kostName"
                      value={form.kostName}
                      onChange={handleChange}
                      placeholder="Contoh: Kost Melati Jimbaran"
                      required
                    />
                  </div>

                  <div className="owner-field">
                    <label htmlFor="location">
                      Kota atau area <span>*</span>
                    </label>
                    <input
                      id="location"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="Contoh: Jimbaran, Badung"
                      required
                    />
                  </div>

                  <div className="owner-field">
                    <label htmlFor="type">
                      Tipe kost <span>*</span>
                    </label>
                    <select
                      id="type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Pilih tipe kost</option>
                      <option value="Putri">Kost Putri</option>
                      <option value="Putra">Kost Putra</option>
                      <option value="Campur">Kost Campur</option>
                    </select>
                  </div>

                  <div className="owner-field owner-field-full">
                    <label htmlFor="address">
                      Alamat lengkap <span>*</span>
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder="Nama jalan, nomor, kelurahan, dan petunjuk lokasi"
                      rows={3}
                      required
                    />
                  </div>

                  <div className="owner-field owner-field-full">
                    <label htmlFor="price">
                      Harga sewa per bulan (Rp) <span>*</span>
                    </label>
                    <input
                      id="price"
                      name="price"
                      type="number"
                      min="1"
                      step="1000"
                      value={form.price}
                      onChange={handleChange}
                      placeholder="Contoh: 1500000"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="owner-form-block">
                <div className="owner-form-block-heading">
                  <span>03</span>
                  <div>
                    <h3>Fasilitas Kost</h3>
                    <p>Pilih semua fasilitas yang tersedia.</p>
                  </div>
                </div>

                <div className="owner-facilities">
                  {facilityOptions.map((facility) => (
                    <label
                      className="owner-facility-option"
                      key={facility}
                    >
                      <input
                        type="checkbox"
                        checked={form.facilities.includes(facility)}
                        onChange={() => handleFacilityChange(facility)}
                      />
                      <span>{facility}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="owner-form-block">
                <div className="owner-form-block-heading">
                  <span>04</span>
                  <div>
                    <h3>Deskripsi Properti</h3>
                    <p>
                      Berikan gambaran tentang kamar dan aturan kost.
                    </p>
                  </div>
                </div>

                <div className="owner-field">
                  <label htmlFor="description">
                    Deskripsi kost <span>*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Jelaskan kondisi kamar, lingkungan, aturan kost, dan informasi penting lainnya."
                    rows={5}
                    maxLength={1500}
                    required
                  />
                  <small>
                    {form.description.length}/1500 karakter
                  </small>
                </div>
              </div>

              <div className="owner-form-note">
                <span aria-hidden="true">i</span>
                <p>
                  Pastikan informasi properti akurat dan harga sewa
                  ditulis dengan jelas. Foto properti dan penyimpanan
                  data dapat ditambahkan setelah backend terhubung.
                </p>
              </div>

              <div className="owner-form-actions">
                <button
                  type="submit"
                  className="owner-primary-button"
                >
                  Periksa Formulir <span aria-hidden="true">→</span>
                </button>

                <button
                  type="reset"
                  className="owner-reset-button"
                  onClick={() => setForm(initialForm)}
                >
                  Kosongkan Formulir
                </button>
              </div>
            </form>
          )}
        </section>
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default OwnerRegister;
