import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password harus terdiri dari minimal 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    alert(
      "Form pendaftaran berhasil divalidasi. Fitur registrasi perlu dihubungkan ke backend."
    );
  }

  return (
    <>
      <Header />

      <main className="auth-page">
        <section className="auth-card register-card">
          <div className="auth-heading">
            <span className="auth-eyebrow">JOIN KOST FIND</span>
            <h1>Buat Akun</h1>
            <p>
              Daftar untuk menemukan kost yang nyaman dan sesuai kebutuhanmu.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="register-name">Nama Lengkap</label>
              <input
                id="register-name"
                type="text"
                placeholder="Masukkan nama lengkap"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-email">Email</label>
              <input
                id="register-email"
                type="email"
                placeholder="nama@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                placeholder="Minimal 8 karakter"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
              <span className="auth-field-hint">
                Gunakan minimal 8 karakter untuk password.
              </span>
            </div>

            <div className="auth-field">
              <label htmlFor="register-confirm-password">
                Konfirmasi Password
              </label>
              <input
                id="register-confirm-password"
                type="password"
                placeholder="Masukkan ulang password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />
            </div>

            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}

            <button className="auth-submit" type="submit">
              Daftar Sekarang
            </button>
          </form>

          <p className="auth-switch">
            Sudah punya akun? <Link to="/login">Masuk di sini</Link>
          </p>

          <Link to="/" className="auth-back">
            ← Kembali ke Beranda
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Register;