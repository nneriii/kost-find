import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    const demoUser = {
      name: email.split("@")[0],
      email: email,
    };

    localStorage.setItem("kostfind_user", JSON.stringify(demoUser));

    navigate("/home-after-login");
  }

  return (
    <>
      <Header />

      <main className="auth-page">
        <section className="auth-card">
          <div className="auth-heading">
            <span className="auth-eyebrow">WELCOME BACK</span>
            <h1>Masuk ke KostFind</h1>
            <p>
              Temukan kost yang sesuai kebutuhanmu dengan lebih mudah.
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                placeholder="nama@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <button className="auth-submit" type="submit">
              Masuk
            </button>
          </form>

          <p className="auth-switch">
            Belum punya akun? <Link to="/register">Daftar sekarang</Link>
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

export default Login;