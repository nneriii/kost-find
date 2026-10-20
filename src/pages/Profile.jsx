
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";

import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("kostfind_user");

      if (!savedUser) {
        navigate("/login", { replace: true });
        return;
      }

      const parsedUser = JSON.parse(savedUser);

      const profileData = {
        name:
          parsedUser.name ||
          parsedUser.fullName ||
          parsedUser.email?.split("@")[0] ||
          "",
        email: parsedUser.email || "",
        phone: parsedUser.phone || "",
      };

      setUser(profileData);
      setForm(profileData);
    } catch {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  }

  function handleSave(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      setMessage("Nama dan email wajib diisi.");
      return;
    }

    try {
      const savedUser = JSON.parse(
        localStorage.getItem("kostfind_user") || "{}"
      );

      const updatedUser = {
        ...savedUser,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      };

      localStorage.setItem(
        "kostfind_user",
        JSON.stringify(updatedUser)
      );

      setUser({
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
      });

      setForm({
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
      });

      setIsEditing(false);
      setMessage("Profil berhasil diperbarui.");
    } catch {
      setMessage("Profil gagal disimpan. Silakan coba lagi.");
    }
  }

  function handleCancel() {
    setForm(user);
    setIsEditing(false);
    setMessage("");
  }

  function handleLogout() {
    localStorage.removeItem("kostfind_user");
    navigate("/login", { replace: true });
  }

  const initial = user.name.trim().charAt(0).toUpperCase() || "U";


  return (
    <>
    <HeaderAfterLogin />

    <main className="profile-page">
      <div className="profile-container">
        <section className="profile-banner">
          <div className="profile-banner-content">
            <span className="profile-banner-tag">
              KOSTFIND ACCOUNT CENTER
            </span>

            <h1>Profil Saya</h1>

            <p>
              Satu tempat untuk mengelola akun, informasi pribadi,
              dan aktivitas pencarian kost kamu.
            </p>
          </div>
        </section>

        <div className="profile-breadcrumb">
          <Link to="/home-after-login">Beranda</Link>
          <span>/</span>
          <strong>Profil Saya</strong>
        </div>

        <section className="profile-layout">
          <aside className="profile-sidebar">
            <div className="profile-sidebar-top">
              <span className="profile-small-label">MY ACCOUNT</span>

              <div className="profile-avatar">
                {initial}
              </div>

              <h2>{user.name || "Pengguna KostFind"}</h2>

              <p className="profile-sidebar-email">
                {user.email || "Email belum tersedia"}
              </p>

              <div className="profile-status">
                <span className="profile-status-dot" />
                Akun aktif
              </div>
            </div>

            <div className="profile-sidebar-divider" />

            <nav className="profile-sidebar-links">
              <span className="profile-nav-heading">MENU AKUN</span>

              <a href="#personal-information" className="profile-nav-link active">
                <span className="profile-nav-icon">♙</span>
                Informasi Pribadi
                <span className="profile-nav-arrow">›</span>
              </a>

              <Link to="/favorites-after-login" className="profile-nav-link">
                <span className="profile-nav-icon">♡</span>
                Kost Favorit
                <span className="profile-nav-arrow">›</span>
              </Link>

              <Link to="/activity-history-after-login" className="profile-nav-link">
                <span className="profile-nav-icon">↺</span>
                Riwayat Aktivitas
                <span className="profile-nav-arrow">›</span>
              </Link>
            </nav>

            <div className="profile-sidebar-footer">
              <span className="profile-footer-icon">✓</span>
              <div>
                <strong>Akun kamu terlindungi</strong>
                <p>Jaga informasi akunmu tetap terbaru.</p>
              </div>
            </div>
          </aside>

          <div className="profile-main">
            <section className="profile-overview">
              <div className="profile-overview-icon">♙</div>
              <div>
                <span className="profile-small-label">ACCOUNT OVERVIEW</span>
                <h2>Selamat datang, {user.name || "Pengguna"}!</h2>
                <p>
                  Periksa dan perbarui informasi akunmu kapan saja.
                </p>
              </div>
            </section>

            <section
              id="personal-information"
              className="profile-details"
            >
              <header className="profile-details-header">
                <div>
                  <span className="profile-small-label">
                    PERSONAL DETAILS
                  </span>
                  <h2>Informasi Pribadi</h2>
                  <p>
                    Informasi ini digunakan untuk mengenali akunmu.
                  </p>
                </div>

                {!isEditing && (
                  <button
                    type="button"
                    className="profile-button profile-button-secondary"
                    onClick={() => {
                      setIsEditing(true);
                      setMessage("");
                    }}
                  >
                    <span>✎</span> Edit Profil
                  </button>
                )}
              </header>

              {message && (
                <p className="profile-message" role="status">
                  {message}
                </p>
              )}

              <form onSubmit={handleSave}>
                <div className="profile-form-grid">
                  <div className="profile-field">
                    <label htmlFor="profile-name">Nama Lengkap</label>
                    <input
                      id="profile-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Masukkan nama lengkap"
                      required
                    />
                  </div>

                  <div className="profile-field">
                    <label htmlFor="profile-email">Alamat Email</label>
                    <input
                      id="profile-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="nama@email.com"
                      required
                    />
                  </div>

                  <div className="profile-field profile-field-full">
                    <label htmlFor="profile-phone">Nomor Telepon</label>
                    <input
                      id="profile-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Masukkan nomor telepon (opsional)"
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="profile-form-actions">
                    <button
                      type="button"
                      className="profile-button profile-button-secondary"
                      onClick={handleCancel}
                    >
                      Batal
                    </button>

                    <button
                      type="submit"
                      className="profile-button profile-button-primary"
                    >
                      Simpan Perubahan
                    </button>
                  </div>
                )}
              </form>

              <div className="profile-divider" />

              <div className="profile-logout">
                <div className="profile-logout-icon">↗</div>
                <div className="profile-logout-content">
                  <h3>Keluar dari Akun</h3>
                  <p>
                    Akhiri sesi penggunaan KostFind pada perangkat ini.
                  </p>
                </div>

                <button
                  type="button"
                  className="profile-button profile-button-danger"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </section>

            <section className="profile-help-card">
              <div className="profile-help-icon">i</div>
              <div>
                <h3>Butuh tempat tinggal yang tepat?</h3>
                <p>
                  Lanjutkan pencarianmu dan temukan kost sesuai
                  lokasi, anggaran, serta kebutuhanmu.
                </p>
                <Link to="/search-after-login">
                  Jelajahi pilihan kost <span>→</span>
                </Link>
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>

    <FooterAfterLogin />
    </>
  );

}

export default Profile;
