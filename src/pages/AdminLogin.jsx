
import Header from "../components/Header.jsx";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaCheckCircle,
  FaInfoCircle,
  FaTimes,
} from "react-icons/fa";
import { supabase } from "../lib/supabaseClient";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [notification, setNotification] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Menerima notifikasi dari halaman lain
  useEffect(() => {
    if (location.state?.notification) {
      setNotification(location.state.notification);

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location, navigate]);

  // Menghilangkan notifikasi otomatis
  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3500);

    return () => clearTimeout(timer);
  }, [notification]);

  // Proses login admin
  async function handleLogin(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) throw loginError;

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role")
          .eq("id", data.user.id)
          .single();

      if (profileError) {
        console.error("Profile error:", profileError);
        throw new Error(
          `Gagal membaca profil: ${profileError.message}`
        );
      }

      if (profile?.role !== "admin") {
        await supabase.auth.signOut();
        throw new Error(
          "Akun ini tidak memiliki akses admin."
        );
      }

      navigate("/admin/dashboard", {
        state: {
          notification: {
            type: "success",
            message: "Login Admin Berhasil!",
          },
        },
      });
    } catch (err) {
      setError(err.message || "Login gagal.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login-page">
      {notification && (
        <div className={`auth-toast ${notification.type}`}>
          <span className="auth-toast-icon">
            {notification.type === "success" ? (
              <FaCheckCircle />
            ) : (
              <FaInfoCircle />
            )}
          </span>

          <strong>{notification.message}</strong>

          <button
            type="button"
            onClick={() => setNotification(null)}
            aria-label="Tutup notifikasi"
          >
            <FaTimes />
          </button>
        </div>
      )}

      <Header />

      <main className="login-main">
        <form
          className="login-card"
          onSubmit={handleLogin}
        >
          <div className="login-lock-icon"></div>

          <h1>KostFind Internal Admin</h1>

          <p className="login-description">
            Silakan login untuk mengelola verifikasi survei,
            transaksi, dan data kost.
          </p>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <div className="login-form-group">
            <label htmlFor="admin-email">
              USERNAME
            </label>

            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email"
              required
            />
          </div>

          <div className="login-form-group">
            <label htmlFor="admin-password">
              PASSWORD
            </label>

            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
            />
          </div>

          <button
            type="submit"
            className="login-submit-button"
            disabled={loading}
          >
            {loading
              ? "Memproses..."
              : "Login Dashboard Admin"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default AdminLogin;