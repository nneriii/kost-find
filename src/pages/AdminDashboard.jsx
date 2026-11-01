
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaCreditCard,
  FaCheckCircle,
  FaUsers,
  FaCalendarAlt,
  FaClipboardCheck,
  FaHandshake,
  FaHome,
  FaLock,
  FaBullhorn,
  FaFileInvoice,
  FaCog,
  FaPowerOff,
  FaBuilding,
  FaEye,
  FaTimes,
} from "react-icons/fa";

import Header from "../components/Header.jsx";
import { supabase } from "../lib/supabaseClient";
import "./AdminDashboard.css";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: FaChartPie },
  { id: "pembayaran", label: "Pembayaran", icon: FaCreditCard },
  { id: "verifikasi", label: "Verifikasi Pembayaran", icon: FaCheckCircle },
  { id: "customer", label: "Customer", icon: FaUsers },
  { id: "jadwal", label: "Jadwal Survei", icon: FaCalendarAlt },
  { id: "status", label: "Status Survei", icon: FaClipboardCheck },
  { id: "deal", label: "Deal", icon: FaHandshake },
  { id: "kost", label: "Data Kost", icon: FaHome },
  { id: "kost-penuh", label: "Kost Penuh", icon: FaBuilding },
  { id: "partner", label: "KostFind Partner", icon: FaBullhorn },
  { id: "laporan", label: "Laporan", icon: FaFileInvoice },
  { id: "pengaturan", label: "Pengaturan", icon: FaCog },
];

const formatDate = (value) => {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "-";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}`;
};

const getStatus = (value) => {
  const status = (value || "").toString().trim().toUpperCase();

  if (!status) return "BELUM ADA DATA";

  return status.replaceAll("_", " ");
};

const isVerified = (value) => {
  const status = (value || "").toString().trim().toUpperCase();

  return ["VERIFIED", "TERVERIFIKASI", "APPROVED", "BERHASIL"].includes(
    status
  );
};

const isPending = (value) => {
  const status = (value || "").toString().trim().toUpperCase();

  return ["PENDING", "MENUNGGU"].includes(status);
};

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [proofUrl, setProofUrl] = useState("");
  const [proofLoading, setProofLoading] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [proofError, setProofError] = useState("");

  const [stats, setStats] = useState({
    customers: 0,
    pending: 0,
    deals: 0,
    noDeals: 0,
    available: 0,
    full: 0,
  });

  const [activities, setActivities] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [customers, setCustomers] = useState([]);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        navigate("/admin", { replace: true });
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", user.id)
        .single();

      if (profileError) throw profileError;

      if (profile?.role !== "admin") {
        await supabase.auth.signOut();
        navigate("/admin", { replace: true });
        return;
      }

      const [
        { data: transactionData, error: transactionError },
        { data: kosts, error: kostError },
      ] = await Promise.all([
        supabase
          .from("survey_transactions")
          .select("*")
          .order("created_at", { ascending: false }),

        supabase.from("kosts").select("id, available"),
      ]);

      if (transactionError) throw transactionError;
      if (kostError) throw kostError;

      const transactionRows = transactionData || [];
      const kostRows = kosts || [];

      const { data: detailData, error: detailError } = await supabase
        .from("survey_transaction_details")
        .select("transaction_id");

      if (detailError) throw detailError;

      const detailRows = detailData || [];

      const customerMap = new Map();

      transactionRows.forEach((transaction) => {
        const name = (transaction.customer_name || "").trim();
        const whatsapp = (transaction.whatsapp || transaction.phone || "").trim();

        if (!name && !whatsapp) return;

        const customerKey = whatsapp || name.toLowerCase();

        if (!customerMap.has(customerKey)) {
            customerMap.set(customerKey, {
                name: name || "-",
                whatsapp,
                transactionIds: new Set(),
                totalKost: 0,
            });
        }

        customerMap.get(customerKey).transactionIds.add(transaction.id);
      });

      detailRows.forEach((detail) => {
        for (const customer of customerMap.values()) {
            if (customer.transactionIds.has(detail.transaction_id)) {
                customer.totalKost += 1;
                break;
            }
        }
      });

      setCustomers(Array.from(customerMap.values()));

      setTransactions(transactionRows);

      const uniqueCustomers = new Set(
        transactionRows
          .map((item) => item.customer_name?.trim().toLowerCase())
          .filter(Boolean)
      );

      const pendingCount = transactionRows.filter((item) =>
        isPending(item.verification_status)
      ).length;

      const dealCount = transactionRows.filter((item) => {
        const status = (item.deal_status || "").toUpperCase();

        return ["DEAL", "BERHASIL_DEAL"].includes(status);
      }).length;

      const noDealCount = transactionRows.filter((item) => {
        const status = (item.deal_status || "").toUpperCase();

        return status.includes("TIDAK_DEAL") || status === "TIDAK DEAL";
      }).length;

      const availableCount = kostRows.filter(
        (item) => item.available === true
      ).length;

      const fullCount = kostRows.filter(
        (item) => item.available === false
      ).length;

      setStats({
        customers: uniqueCustomers.size,
        pending: pendingCount,
        deals: dealCount,
        noDeals: noDealCount,
        available: availableCount,
        full: fullCount,
      });

      setActivities(transactionRows.slice(0, 5));
    } catch (err) {
      console.error("Dashboard error:", err);
      setError(err.message || "Gagal mengambil data dashboard.");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin", { replace: true });
  };

  const selectedMenu = menuItems.find(
    (item) => item.id === activeMenu
  );

  const verifiedPayments = transactions.filter((item) =>
    isVerified(item.verification_status)
  ).length;

  const pendingPayments = transactions.filter((item) =>
    isPending(item.verification_status)
  ).length;

    const renderPaymentPage = () => (
        <section className="admin-module">
            <div className="admin-section-heading">
                <h1>2. Monitoring Pembayaran (30k &amp; 20k)</h1>
                    <p>
                        Daftar riwayat seluruh dana masuk dari biaya survei Rp30.000
                        dan pelunasan deal Rp20.000.
                    </p>
            </div>

            {error ? (
                <div className="admin-error">
                    <span>{error}</span>
                    <button onClick={loadDashboard}>Coba lagi</button>
                </div>
            ) : loading ? (
                <div className="admin-loading">
                    Memuat data pembayaran...
                </div>
            ) : (
                <div className="admin-payment-wrapper">
                    <div className="admin-payment-table-container">
                        <table className="admin-payment-table">
                            <thead>
                                <tr>
                                    <th>ID Tx</th>
                                    <th>Customer</th>
                                    <th>Rp30.000 (Survei)</th>
                                    <th>Rp20.000 (Deal)</th>
                                    <th>Status Keseluruhan</th>
                                </tr>
                            </thead>

                            <tbody>
                                {transactions.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="admin-payment-empty">
                                            Belum ada data transaksi.
                                        </td>
                                    </tr>
                                ) : (
                                    transactions.map((item) => {
                                        const surveyStatus =
                                            item.initial_payment_status ||
                                            item.verification_status;

                                        const dealPaymentStatus =
                                            item.settlement_payment_status ||
                                            item.deal_payment_status;

                                        const overallStatus =
                                            item.survey_result ||
                                            (item.deal_status
                                                ? item.deal_status
                                                : isVerified(item.verification_status)
                                                    ? "SURVEI SELESAI - MENUNGGU KEPUTUSAN DEAL"
                                                    : isPending(item.verification_status)
                                                        ? "MENUNGGU VERIFIKASI PEMBAYARAN"
                                                        : "BELUM SURVEI");

                                        return (
                                            <tr key={item.id}>
                                                <td>
                                                    <strong>
                                                        {item.transaction_code || item.id}
                                                    </strong>
                                                </td>

                                                <td>
                                                    <div className="admin-payment-customer">
                                                        <strong>
                                                            {item.customer_name || "-"}
                                                        </strong>
                                                        <span>
                                                            {item.whatsapp || item.phone || "-"}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td>
                                                    <span
                                                        className={`payment-status ${
                                                            isVerified(item.verification_status)
                                                                ? "success"
                                                                : isPending(item.verification_status)
                                                                    ? "pending"
                                                                    : "neutral"
                                                        }`}
                                                    >
                                                        {getStatus(surveyStatus)}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className="payment-status neutral">
                                                        {getStatus(dealPaymentStatus)}
                                                    </span>
                                                </td>

                                                <td>
                                                    <strong className="admin-payment-overall">
                                                        {getStatus(overallStatus)}
                                                    </strong>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </section>
    );

    const openVerificationModal = async (item, type) => {
        setSelectedPayment({ ...item, paymentType: type, kostDetails: [], });
        setProofUrl("");
        setProofError("");
        setProofLoading(true);

        try {
            const { data: kostDetails, error: kostDetailsError } = await supabase
                .from("survey_transaction_details")
                .select("kost_name, kost_area, kost_price, price_period")
                .eq("transaction_id", item.id);

            if (kostDetailsError) throw kostDetailsError;

            setSelectedPayment((previous) =>
                previous?.id === item.id
                    ? {
                        ...previous,
                        kostDetails: kostDetails || [],
                    }
                : previous
            );
            // Sesuaikan nama kolom ini dengan kolom bukti transfer di database.
            const proofPath =
                type === "survey"
                    ? item.payment_proof_url ||
                        item.payment_proof_path ||
                        item.proof_url ||
                        item.initial_payment_proof
                    : item.settlement_payment_proof_url ||
                        item.deal_payment_proof_url ||
                        item.settlement_payment_proof;

                if (!proofPath) {
                    throw new Error("Bukti transfer belum ditemukan pada data transaksi.");
                }

                if (proofPath.startsWith("http")) {
                    setProofUrl(proofPath);
                } else {
                    const { data, error } = await supabase.storage
                        .from("payment-proofs")
                        .createSignedUrl(proofPath, 3600);

                    if (error) throw error;

                    setProofUrl(data.signedUrl);
                }
            } catch (err) {
                console.error("Gagal membuka bukti pembayaran:", err);
                setProofError(err.message || "Gagal memuat bukti transfer.");
            } finally {
                setProofLoading(false);
            }
        };

        const closeVerificationModal = () => {
            if (processingPayment) return;

            setSelectedPayment(null);
            setProofUrl("");
            setProofError("");
        };

        const handlePaymentVerification = async (status) => {
            if (!selectedPayment || processingPayment) return;

            setProcessingPayment(true);
            setProofError("");

            try {
                const {
                    data: { session },
                    error: sessionError,
                } = await supabase.auth.getSession();

                if (sessionError) throw sessionError;

                if (!session?.access_token) {
                    throw new Error("Sesi login admin tidak ditemukan. Silakan login ulang.");
                }

                const { data, error } = await supabase.functions.invoke(
                    "verify-payment",
                {
                    body: {
                        transaction_id: selectedPayment.id,
                        status,
                    },
                }
            );

    if (error) {
      console.error("Edge Function error:", error);
      throw error;
    }

    if (!data?.success) {
      throw new Error(data?.error || "Gagal memperbarui pembayaran.");
    }

    setSelectedPayment(null);
    setProofUrl("");

    await loadDashboard();

  } catch (err) {
    console.error("Payment verification error:", err);
    setProofError(
      err.message || "Gagal menghubungi server verifikasi pembayaran."
    );
  } finally {
    setProcessingPayment(false);
  }
};


  const renderVerificationPage = () => {
    const surveyWaiting = transactions.filter((item) =>
      isPending(item.verification_status)
    );

    const dealWaiting = transactions.filter((item) => {
      const status = (
        item.settlement_payment_status ||
        item.deal_payment_status ||
        ""
      ).toString().trim().toUpperCase();

      return ["PENDING", "MENUNGGU", "WAITING"].includes(status);
    });

      const renderVerificationCard = (item, type) => (
    <div className="admin-verification-card" key={item.id}>
      <div className="admin-verification-card-header">
        <strong>
          {item.transaction_code || item.id} - {item.customer_name || "-"}
        </strong>

        <span>{formatDate(item.created_at)}</span>
      </div>

      <button
        type="button"
        className="admin-verification-proof-button"
        onClick={() => openVerificationModal(item, type)}
      >
        Lihat Bukti Transfer {type === "survey" ? "Rp30k" : "Rp20k"}
        <FaEye />
      </button>
    </div>
  );

    return (
      <section className="admin-module admin-verification-module">
        <div className="admin-section-heading">
          <h1>3. Verifikasi Pembayaran Menunggu Konfirmasi</h1>
          <p>
            Periksa bukti transfer dan lakukan approval / penolakan transaksi.
          </p>
        </div>

        <div className="admin-verification-section">
          <div className="admin-verification-title survey">
            A. Bukti Transfer Rp30.000 (Pendampingan Survei)
          </div>

          {surveyWaiting.length === 0 ? (
            <p className="admin-verification-empty">
              Tidak ada pembayaran 30k yang menunggu verifikasi.
            </p>
          ) : (
            <div className="admin-verification-list">
              {surveyWaiting.map((item) =>
                renderVerificationCard(item, "survey")
              )}
            </div>
          )}
        </div>

        <div className="admin-verification-section">
          <div className="admin-verification-title deal">
            B. Bukti Transfer Rp20.000 (Pelunasan DEAL Kamar)
          </div>

          {dealWaiting.length === 0 ? (
            <p className="admin-verification-empty">
              Tidak ada pembayaran 20k deal yang menunggu verifikasi.
            </p>
          ) : (
            <div className="admin-verification-list">
              {dealWaiting.map((item) =>
                renderVerificationCard(item, "deal")
              )}
            </div>
          )}
        </div>
      </section>
    );
  };

    const renderCustomerPage = () => (
        <section className="admin-module">
            <div className="admin-section-heading">
                <h1>4. Monitoring Data Customer</h1>
                <p>
                    Daftar riwayat pengguna yang terdaftar mengajukan permohonan survei.
                </p>
            </div>

            {error ? (
                <div className="admin-error">
                    <span>{error}</span>
                    <button onClick={loadDashboard}>Coba lagi</button>
                </div>
            ) : loading ? (
                <div className="admin-loading">
                    Memuat data customer...
                </div>
            ) : (
                <div className="admin-customer-wrapper">
                    <div className="admin-customer-table-container">
                        <table className="admin-customer-table">
                            <thead>
                                <tr>
                                    <th>Nama Customer</th>
                                    <th>Nomor WhatsApp</th>
                                    <th>Total Survei Kost</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>

                        <tbody>
                            {customers.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="admin-customer-empty">
                                        Belum ada data customer.
                                    </td>
                                </tr>
                            ) : (
                                customers.map((customer, index) => {
                                    const phone = customer.whatsapp.replace(/\D/g, "");
                                    const whatsappNumber = phone.startsWith("0")
                                        ? `62${phone.slice(1)}`
                                        : phone;

                                        return (
                                            <tr key={`${customer.whatsapp}-${index}`}>
                                                <td>
                                                    <strong>{customer.name}</strong>
                                                </td>

                                                <td>{customer.whatsapp || "-"}</td>

                                                <td>
                                                    <strong>{customer.totalKost} Kost</strong>
                                                </td>

                                                <td>
                                                    {whatsappNumber ? (
                                                        <a
                                                            href={`https://wa.me/${whatsappNumber}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="admin-customer-wa"
                                                        >
                                                            Chat WA
                                                        </a>
                                                    ) : (
                                                        <span>-</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </section>
    );

  return (
    <div className="admin-page">
      <Header />

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-sidebar-heading">
            <span>INTERNAL NAVIGATION</span>

            <button onClick={handleLogout}>
              Logout <FaPowerOff />
            </button>
          </div>

          {selectedPayment && (
            <div
                className="admin-modal-overlay"
                onClick={closeVerificationModal}
            >
                <div
                    className="admin-verification-modal"
                    onClick={(event) => event.stopPropagation()}
                >
                    <button
                        type="button"
                        className="admin-modal-close"
                        onClick={closeVerificationModal}
                        disabled={processingPayment}
                        aria-label="Tutup modal"
                    >
                <FaTimes />
            </button>

            <h2>
                Verifikasi Bukti Transfer{" "}
                {selectedPayment.paymentType === "survey"
                    ? "Rp 30.000 (Survei)"
                    : "Rp 20.000 (Deal)"}
            </h2>

            <div className="admin-modal-transaction-info">
                <p>
                    <strong>ID Transaksi:</strong>{" "}
                    {selectedPayment.transaction_code || selectedPayment.id}
                </p>

                <p>
                    <strong>Nama Customer:</strong>{" "}
                    {selectedPayment.customer_name || "-"} (
                    {selectedPayment.whatsapp || selectedPayment.phone || "-"})
                </p>

                <div className="admin-modal-kost-info">
                    <strong>Target Survei Kost:</strong>

                    {selectedPayment.kostDetails?.length > 0 ? (
                        <ol>
                            {selectedPayment.kostDetails.map((kost, index) => (
                                <li key={`${selectedPayment.id}-${index}`}>
                                    <strong>{kost.kost_name || "Nama kost tidak tersedia"}</strong>
                                    <span>
                                        {kost.kost_area || "Area tidak tersedia"}
                                    </span>
                                </li>
                            ))}
                        </ol>
                    ) : (
                        <span>-</span>
                    )}
                </div>
            </div>

            <div className="admin-modal-proof-preview">
                {proofLoading ? (
                    <p>Memuat bukti transfer...</p>
                ) : proofError ? (
                    <p className="admin-modal-proof-error">{proofError}</p>
                ) : proofUrl ? (
                    <img
                        src={proofUrl}
                        alt="Bukti transfer customer"
                    />
                ) : (
                    <p>Bukti transfer tidak tersedia.</p>
                )}
            </div>

            {proofError && (
                <p className="admin-modal-action-error">{proofError}</p>
            )}

            <div className="admin-modal-actions">
                <button
                    type="button"
                    className="admin-modal-reject"
                    onClick={() => handlePaymentVerification("REJECTED")}
                    disabled={processingPayment || proofLoading}
                >
                    {processingPayment ? "Memproses..." : "Tolak Pembayaran"}
                </button>

                <button
                    type="button"
                    className="admin-modal-approve"
                    onClick={() => handlePaymentVerification("VERIFIED")}
                    disabled={processingPayment || proofLoading || !proofUrl}
                >
                    <FaCheckCircle />
                    {processingPayment ? "Memproses..." : "Verifikasi & Setujui"}
                </button>
            </div>
        </div>
    </div>
)}

          <nav className="admin-menu">
            {menuItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  className={`admin-menu-item ${
                    activeMenu === item.id ? "active" : ""
                  }`}
                  onClick={() => setActiveMenu(item.id)}
                >
                  <Icon className="admin-menu-icon" />

                  <span>
                    {index + 1}. {item.label}
                  </span>

                  {item.id === "verifikasi" && stats.pending > 0 && (
                    <span className="admin-menu-badge">
                      {stats.pending}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="admin-content">
          {activeMenu === "dashboard" ? (
            <>
              <div className="admin-section-heading">
                <h1>1. Executive Overview Dashboard</h1>
                <p>
                  Ringkasan aktivitas operasional, statistik transaksi
                  survei, dan status ketersediaan kost.
                </p>
              </div>

              {error && (
                <div className="admin-error">
                  <span>{error}</span>
                  <button onClick={loadDashboard}>Coba lagi</button>
                </div>
              )}

              {loading ? (
                <div className="admin-loading">
                  Memuat data dashboard...
                </div>
              ) : (
                <>
                  <section className="admin-stats-grid">
                    <div className="admin-stat-card customer">
                      <span>TOTAL CUSTOMER</span>
                      <strong>{stats.customers}</strong>
                    </div>

                    <div className="admin-stat-card pending">
                      <span>MENUNGGU VERIFIKASI</span>
                      <strong>{stats.pending}</strong>
                    </div>

                    <div className="admin-stat-card deal">
                      <span>TOTAL DEAL</span>
                      <strong>{stats.deals}</strong>
                    </div>

                    <div className="admin-stat-card no-deal">
                      <span>TIDAK DEAL</span>
                      <strong>{stats.noDeals}</strong>
                    </div>
                  </section>

                  <section className="admin-kost-grid">
                    <div className="admin-kost-card available">
                      <div>
                        <span>KOST STATUS TERSEDIA</span>
                        <strong>{stats.available} Kamar</strong>
                      </div>

                      <div className="admin-kost-symbol available-symbol">
                        <FaHome />
                        <FaCheckCircle className="admin-kost-badge" />
                      </div>
                    </div>

                    <div className="admin-kost-card full">
                      <div>
                        <span>KOST STATUS PENUH</span>
                        <strong>{stats.full} Kamar</strong>
                      </div>

                      <div className="admin-kost-symbol full-symbol">
                        <FaHome />
                        <FaLock className="admin-kost-badge" />
                      </div>
                    </div>
                  </section>

                  <section className="admin-activity">
                    <h3>LOG AKTIVITAS TERBARU SISTEM</h3>

                    <div className="admin-activity-box">
                      {activities.length === 0 ? (
                        <p>Belum ada aktivitas transaksi.</p>
                      ) : (
                        activities.map((activity) => (
                          <div
                            className="admin-activity-line"
                            key={activity.id}
                          >
                            <span>›</span>
                            <p>
                              {formatDate(activity.created_at)} - Transaksi{" "}
                              {activity.transaction_code || activity.id} berhasil dibuat.
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                </>
              )}
            </>
          ) : activeMenu === "pembayaran" ? (
            renderPaymentPage()
          ) : activeMenu === "verifikasi" ? (
            renderVerificationPage()
          ) : activeMenu === "customer" ? (
            renderCustomerPage()
          ) : (
            <section className="admin-module">
              <h1>
                {menuItems.findIndex(
                  (item) => item.id === activeMenu
                ) + 1}. {selectedMenu?.label}
              </h1>

              <p>Modul {selectedMenu?.label} KostFind.</p>

              <div className="admin-module-placeholder">
                {selectedMenu?.icon && <selectedMenu.icon />}

                <h2>{selectedMenu?.label}</h2>

                <p>
                  Halaman ini akan dihubungkan dengan database
                  Supabase pada tahap pengembangan modul berikutnya.
                </p>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;