
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Users } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserGear,
} from "@fortawesome/free-solid-svg-icons";

import { supabase } from "../lib/supabaseClient";
import "./Header.css";

function Header() {
  const [pendingCount, setPendingCount] = useState(0);
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  useEffect(() => {
    let isMounted = true;

    const fetchPendingCount = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        if (isMounted) setPendingCount(0);
        return;
      }

      const { count, error } = await supabase
        .from("survey_transactions")
        .select("id", { count: "exact", head: true })
        .eq("verification_status", "PENDING");

      if (error) {
        console.error(
          "Gagal mengambil jumlah transaksi pending:",
          error.message
        );
        return;
      }

      if (isMounted) {
        setPendingCount(count ?? 0);
      }
    };

    fetchPendingCount();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      fetchPendingCount();
    });

    const interval = setInterval(() => {
      fetchPendingCount();
    }, 30000);

    const channel = supabase
      .channel("admin-pending-transactions")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "survey_transactions",
        },
        () => {
          fetchPendingCount();
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      subscription.unsubscribe();
      clearInterval(interval);
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <header className="kost-header">
      <div className="kost-header-inner">
        <a href="/" className="kost-brand" aria-label="KostFind">
          <img
            src="/images/logo.png"
            alt="KostFind"
            className="kost-brand-logo"
          />

          <div className="kost-brand-text">
            <h1>
              Kost<span>Find</span>
            </h1>
            <p>BALI STUDENT &amp; WORKER LIVING</p>
          </div>
        </a>

        <nav className="kost-header-nav" aria-label="Navigasi utama">
          <a
            href="/"
            className={`kost-nav-link ${
              !isAdminPage ? "active" : ""
            }`}
          >
            <Users size={18} fill="currentColor" strokeWidth={2.5} />
            <span>Portal Pencari Kost</span>
          </a>

          <a
            href="/admin"
            className={`kost-nav-link ${
              isAdminPage ? "active" : ""
            }`}
          >
            <FontAwesomeIcon icon={faUserGear} />
            <span>Admin Dashboard</span>

            {pendingCount > 0 && (
              <span
                className="admin-notification-count"
                aria-label={`${pendingCount} transaksi menunggu verifikasi`}
              >
                {pendingCount > 99 ? "99+" : pendingCount}
              </span>
            )}
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;