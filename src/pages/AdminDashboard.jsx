
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
  const location = useLocation();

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
  const [transactionDetails, setTransactionDetails] = useState([]);
  const [completedSchedules, setCompletedSchedules] = useState([]);
  const [kosts, setKosts] = useState([]);
  const [updatingKost, setUpdatingKost] = useState(null);
  const [kostToast, setKostToast] = useState("");
  const [partners, setPartners] = useState([]);
  const [loadingPartners, setLoadingPartners] = useState(false);
  const [adminWhatsapp, setAdminWhatsapp] = useState("+62 896-7209-3127");
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsError, setSettingsError] = useState("");
  const [toast, setToast] = useState(null);

  const loadAdminSettings = async () => {
    const { data, error } = await supabase
      .from("admin_settings")
      .select("whatsapp_number")
      .eq("id", true)
      .maybeSingle();

    if (error) {
      console.error("Gagal mengambil pengaturan:", error);
      setSettingsError(error.message);
      return;
    }

    setAdminWhatsapp(data?.whatsapp_number || "");
  };

  useEffect(() => {
    loadAdminSettings();
  }, []);

  const handleSaveSettings = async () => {
    const phone = adminWhatsapp.replace(/\D/g, "");

    if (!phone) {
      setError("Nomor WhatsApp belum diisi.");
      return;
    }

    const { error } = await supabase
      .from("admin_settings")
      .upsert({
        id: true,
        whatsapp_number: phone,
        updated_at: new Date().toISOString(),
      });

    if (error) {
      console.error("Gagal menyimpan pengaturan:", error);
      setError(error.message);
      return;
    }

    setSettingsSaved(true);
  };

  useEffect(() => {
    const loadAdminWhatsapp = async () => {
      const { data, error } = await supabase
        .from("admin_settings")
        .select("whatsapp_number")
        .eq("id", true)
        .maybeSingle();

      if (error) {
        console.error("Gagal mengambil nomor WhatsApp:", error);
        return;
      }

      if (data?.whatsapp_number) {
        setAdminWhatsapp(data.whatsapp_number);
      }
    };

    loadAdminWhatsapp();
  }, []);

  useEffect(() => {
    if (location.state?.notification) {
      setToast(location.state.notification);

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location, navigate]);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!kostToast) return;

    const timer = setTimeout(() => {
      setKostToast("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [kostToast]);

  useEffect(() => {
   if (!settingsSaved) return;

    const timer = setTimeout(() => {
      setSettingsSaved(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [settingsSaved]);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast]);

  const loadPartners = async () => {
    setLoadingPartners(true);

    try {
      const { data, error } = await supabase
        .from("partners")
        .select("*")
        .order("id", { ascending: true });

      if (error) throw error;

      setPartners(data || []);
    } catch (error) {
      console.error("Gagal mengambil data partner:", error);
      setError(error.message || "Gagal mengambil data partner.");
    } finally {
      setLoadingPartners(false);
    }
  };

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

        supabase.from("kosts").select("*").order("id", { ascending: true }),
      ]);

      if (transactionError) throw transactionError;
      if (kostError) throw kostError;

      const transactionRows = transactionData || [];
      const kostRows = kosts || [];
      setKosts(kostRows);

      const { data: detailData, error: detailError } = await supabase
        .from("survey_transaction_details")
        .select(`
          transaction_id,
          kost_name,
          kost_area,
          kost_price,
          price_period
        `);

      if (detailError) throw detailError;

      const detailRows = detailData || [];

      setTransactionDetails(detailRows);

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

      const dealCount = transactionRows.filter(
        (item) => item.customer_decision === "DEAL"
      ).length;

      const noDealCount = transactionRows.filter(
        (item) => item.customer_decision === "TIDAK_DEAL"
      ).length;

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

  useEffect(() => {
    if (activeMenu === "partner") {
      loadPartners();
    }
  }, [activeMenu]);

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      navigate("/admin", {
        replace: true,
        state: {
          notification: {
            type: "info",
            message: "Admin berhasil logout.",
          },
        },
      });
    } catch (err) {
      console.error("Logout gagal:", err);
      setToast({
        type: "error",
        message: "Gagal logout. Silakan coba lagi.",
      });
    }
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

  const [updatingSurvey, setUpdatingSurvey] = useState(null);

  const handleCompleteSurvey = async (transactionId) => {
    if (updatingSurvey) return;

    setUpdatingSurvey(transactionId);
    setError("");

    try {
      const { data, error: updateError } = await supabase
        .from("survey_transactions")
        .update({
          survey_result: "SURVEI_SELESAI",
          updated_at: new Date().toISOString(),
        })
        .eq("id", transactionId)
        .select()
        .single();

      if (updateError) throw updateError;

      setTransactions((previous) =>
        previous.map((item) =>
          item.id === transactionId
            ? { ...item, ...data }
            : item
        )
      );

      await loadDashboard();
    } catch (err) {
      console.error("Gagal memperbarui status survei:", err);
      setError(err.message || "Gagal memperbarui status survei.");
    } finally {
      setUpdatingSurvey(null);
    }
  };

  const renderSchedulePage = () => {
    const scheduleData = transactions.filter((item) => {
      const paymentStatus = String(
      item.verification_status || ""
    )
      .trim()
      .toUpperCase();

    const isRejected = [
      "REJECTED",
      "DITOLAK",
    ].includes(paymentStatus);

    return item.survey_date && !isRejected;
  });

    const formatScheduleDate = (value) => {
      if (!value) return "-";
      return value.toString().slice(0, 10);
    };

    const formatScheduleTime = (value) => {
      if (!value) return "-";
      return value.toString().slice(0, 5);
    };

    return (
      <section className="admin-module admin-schedule-module">
        <div className="admin-section-heading">
          <h1>5. Jadwal Pendampingan Survei Kost</h1>
          <p>
            Kelola janji temu dan penugasan tim survei lapangan.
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
            Memuat jadwal survei...
          </div>
        ) : scheduleData.length === 0 ? (
          <div className="admin-empty">
            Belum ada jadwal pendampingan survei.
          </div>
        ) : (
          <div className="admin-schedule-list">
            {scheduleData.map((item) => {
              const isCompleted =
                item.survey_result === "SURVEI_SELESAI";

              return (
                <article
                  className="admin-schedule-card"
                  key={item.id}
                >
                  <div className="admin-schedule-customer">
                    <strong>
                      {item.customer_name || "Customer"} (
                      {item.whatsapp || "-"})
                    </strong>

                    <p>
                      Jadwal: {formatScheduleDate(item.survey_date)}
                      {" - "}
                      Jam {formatScheduleTime(item.survey_time)} WITA
                    </p>
                  </div>

                  <div className="admin-schedule-actions">
                    {isCompleted ? (
                      <span className="admin-schedule-status completed">
                        Survei Selesai
                      </span>
                    ) : (
                      <>
                        <span className="admin-schedule-status pending">
                          Belum/Terjadwal
                        </span>

                        <button
                          type="button"
                          className="admin-schedule-complete"
                          disabled={updatingSurvey === item.id}
                          onClick={() => handleCompleteSurvey(item.id)}
                        >
                          {updatingSurvey === item.id
                            ? "Menyimpan..."
                            : "Tandai Survei Selesai ✓"}
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    );
  };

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
                                        <td colSpan="5" className="admin-empty">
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

                console.log("LOGIN SESSION:", {
                  userId: session.user.id,
                  email: session.user.email,
                });

                const { data, error } = await supabase.functions.invoke(
                  "verify-payment",
                  {
                    body: {
                      transaction_id: selectedPayment.id,
                      payment_type: selectedPayment.paymentType,
                      status,
                    },
                    headers: {
                      Authorization: `Bearer ${session.access_token}`,
                    },
                  }
                );

                if (error) {
                  console.error("Edge Function error:", error);

                  // Ambil pesan error asli dari server
                  if (error.context instanceof Response) {
                    const errorBody = await error.context.text();
                    console.error("Server response:", errorBody);

                    throw new Error(
                      errorBody || "Edge Function gagal memproses pembayaran."
                    );
                  }

                  throw error;
                }

                if (!data?.success) {
                  throw new Error(data?.error || "Gagal memperbarui pembayaran.");
                }

                // Tampilkan notifikasi
                setToast({
                  type: status === "VERIFIED" ? "success" : "error",
                  message:
                    status === "VERIFIED"
                      ? "Pembayaran berhasil diverifikasi!"
                      : "Pembayaran ditolak!",
                  });

                setSelectedPayment(null);
                setProofUrl("");

                await loadDashboard();

                } catch (err) {
                  console.error("Payment verification error:", err);

                  let errorMessage = err.message || "Gagal memperbarui pembayaran.";

                  // Ambil pesan asli dari Edge Function
                  if (err.context) {
                    try {
                      const responseError = await err.context.json();

                      errorMessage =
                        responseError.error ||
                        responseError.message ||
                        errorMessage;
                    } catch {
                      // Gunakan pesan error awal jika response tidak bisa dibaca
                    }
                  }

                  // Tampilkan notifikasi error
                  setToast({
                    type: "error",
                    message: errorMessage,
                  });

                  setProofError(errorMessage);

                } finally {
                  setProcessingPayment(false);
                }
              };


  const renderVerificationPage = () => {
    const surveyWaiting = transactions.filter((item) =>
      isPending(item.verification_status)
    );

    const dealWaiting = transactions.filter((item) => {
      const status = String(
        item.settlement_payment_status || ""
      ).trim().toUpperCase();

      const decision = String(
        item.customer_decision || ""
      ).trim().toUpperCase();

      const proof = String(
        item.settlement_payment_proof_url || ""
      ).trim();

      return (
        decision === "DEAL" &&
        Boolean(proof) &&
        [
          "MENUNGGU_VERIFIKASI",
          "PENDING",
          "MENUNGGU",
          "WAITING",
        ].includes(status)
      );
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
            <p className="admin-empty">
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
            <p className="admin-empty">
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
                                    <td colSpan="4" className="admin-empty">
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

  const getSurveyStatusText = (item) => {
    if (!item) return "BELUM ADA DATA";

    const surveyResult = String(item.survey_result || "")
      .trim()
      .toUpperCase();

    const verificationStatus = String(item.verification_status || "")
      .trim()
      .toUpperCase();

    const customerDecision = String(item.customer_decision || "")
      .trim()
      .toUpperCase();

    const settlementStatus = String(
      item.settlement_payment_status || item.deal_payment_status || ""
    )
      .trim()
      .toUpperCase();

    // 1. Pembayaran awal Rp30.000 ditolak
    if (verificationStatus === "REJECTED") {
      return "PEMBAYARAN 30K DITOLAK";
    }

    // 2. Customer memilih DEAL
    if (customerDecision === "DEAL") {
      if (settlementStatus === "SUDAH_BAYAR") {
        return "DEAL - PEMBAYARAN LENGKAP";
      }

      if (settlementStatus === "DITOLAK") {
        return "PELUNASAN 20K DITOLAK";
      }

      return "DEAL — MENUNGGU VERIFIKASI RP20.000";
    }

    // 3. Customer memilih TIDAK DEAL
    if (customerDecision === "TIDAK_DEAL") {
      return "TIDAK DEAL - SELESAI";
    }

    // 4. Survei selesai, customer belum memilih
    if (surveyResult === "SURVEI_SELESAI") {
      return "SURVEI SELESAI - MENUNGGU KEPUTUSAN DEAL";
    }

    // 5. Pembayaran awal Rp30.000 belum diverifikasi
    if (
      !["VERIFIED", "TERVERIFIKASI", "APPROVED", "BERHASIL"]
        .includes(verificationStatus)
    ) {
      return "MENUNGGU VERIFIKASI RP30.000";
    }

    // 6. Pembayaran awal terverifikasi, survei belum selesai
    return "MENUNGGU SURVEI";
  };

  const renderSurveyStatusPage = () => {
    return (
      <section className="admin-module admin-survey-status-module">
        <div className="admin-section-heading">
          <h1>6. Status Survei Customer</h1>
          <p>Monitoring tahapan pelaksanaan survei lapangan.</p>
        </div>

        {error ? (
          <div className="admin-error">
            <span>{error}</span>
            <button onClick={loadDashboard}>Coba lagi</button>
          </div>
        ) : loading ? (
          <div className="admin-loading">
            Memuat status survei...
          </div>
        ) : transactions.length === 0 ? (
          <div className="admin-empty">
            Belum ada data transaksi survei.
          </div>
        ) : (
          <div className="admin-survey-status-list">
            {transactions.filter(Boolean).map((item) => {
              const relatedKosts = transactionDetails.filter(
                (detail) => detail.transaction_id === item.id
              );

              const kostNames = relatedKosts
                .map((detail) => {
                  const name = detail.kost_name || "Kost";
                  const area = detail.kost_area || "";

                  return area ? `${name} ${area}` : name;
                })
                .filter(Boolean);

              const kostDescription = [
                ...new Set(kostNames),
              ].join(", ");

              const statusText = getSurveyStatusText(item);

              return (
                <article
                  className="admin-survey-status-card"
                  key={item.id}
                >
                  <div className="admin-survey-status-info">
                    <strong>
                      {item.transaction_code || item.id} -{" "}
                      {item.customer_name || "-"}
                    </strong>

                    <p>
                      {kostDescription || "Belum ada detail kost"}
                    </p>
                  </div>

                  <strong className="admin-survey-status-label">
                    {statusText}
                  </strong>
                </article>
              );
            })}
          </div>
        )}
      </section>
    );
  };


  const renderDealPage = () => {
    const dealTransactions = transactions.filter((item) => {
      return (
        String(item.customer_decision || "")
          .trim()
          .toUpperCase() === "DEAL"
      );
    });

    const formatRupiah = (value) =>
      new Intl.NumberFormat("id-ID").format(Number(value || 0));

    const getSettlementLabel = (item) => {
      const status = String(
        item.settlement_payment_status || ""
      ).trim().toUpperCase();

      if (status === "SUDAH_BAYAR") {
        return "LUNAS - TERVERIFIKASI";
      }

      if (status === "MENUNGGU_VERIFIKASI") {
        return "MENUNGGU VERIFIKASI";
      }

      if (status === "DITOLAK") {
        return "PEMBAYARAN DITOLAK";
      }

      return "BELUM BAYAR";
    };

    return (
      <section className="admin-module">
        <div className="admin-section-heading">
          <h2>7. Daftar Customer DEAL</h2>
          <p>
            Monitoring hasil kesepakatan DEAL dan status pelunasan Rp20.000.
          </p>
        </div>

        {error ? (
          <div className="admin-error">
            <span>{error}</span>
            <button onClick={loadDashboard}>Coba lagi</button>
          </div>
        ) : loading ? (
          <div className="admin-loading">
            Memuat data DEAL...
          </div>
        ) : dealTransactions.length === 0 ? (
          <div className="admin-empty">
            Belum ada customer yang memilih DEAL.
          </div>
        ) : (
          <div className="admin-deal-list">
            {dealTransactions.map((item) => (
              <article className="admin-deal-card" key={item.id}>
                <div className="admin-deal-info">
                  <strong>
                    {item.customer_name || "-"} (
                    {item.whatsapp || item.phone || "-"})
                  </strong>

                  <p>
                    Status Bayar {formatRupiah(item.settlement_fee || 20000)}:{" "}
                    {getSettlementLabel(item)}
                  </p>
                </div>

                <span className="admin-deal-badge">
                  DEAL
                </span>
              </article>
            ))}
          </div>
        )}
      </section>
    );
  };

  const handleToggleKostStatus = async (kost) => {
    if (updatingKost === kost.id) return;

    setUpdatingKost(kost.id);
    setError("");

    try {
      const newStatus = !kost.available;
      const statusText = newStatus ? "TERSEDIA" : "PENUH";

      const { error: updateError } = await supabase
        .from("kosts")
        .update({ available: newStatus })
        .eq("id", kost.id);

      if (updateError) throw updateError;

      setKosts((current) =>
        current.map((item) =>
          item.id === kost.id
            ? { ...item, available: newStatus }
            : item
        )
      );

      setKostToast(
        `Status kost ${kost.name} diubah menjadi ${statusText}.`
      );

    } catch (err) {
      console.error("Gagal mengubah status kost:", err);
      setError(err.message || "Gagal mengubah status kost.");
    } finally {
      setUpdatingKost(null);
    }
  };

  const renderKostPage = () => (
    <section className="admin-module">
      <div className="admin-section-heading">
        <h1>8. Kelola Data Kost (Katalog)</h1>
        <p>
          Ubah status ketersediaan (TERSEDIA / PENUH) atau tambah data kost baru.
        </p>
      </div>

      {error && (
        <div className="admin-error">
          <span>{error}</span>
          <button onClick={loadDashboard}>Coba lagi</button>
        </div>
      )}

      {loading ? (
        <div className="admin-loading">Memuat data kost...</div>
      ) : kosts.length === 0 ? (
        <div className="admin-empty">Belum ada data kost.</div>
      ) : (
        <div className="admin-katalog-list">
          {kosts.map((kost) => (
            <div className="admin-katalog-card" key={kost.id}>
              <div className="admin-katalog-info">
                <img
                  src={kost.image_url || "/images/kost/default.jpg"}
                  alt={kost.name}
                  className="admin-katalog-image"
                  onError={(e) => {
                    e.currentTarget.src = "/images/kost/default.jpg";
                  }}
                />

                <div className="admin-katalog-description">
                  <strong>{kost.name}</strong>

                  <span>
                    Wilayah {kost.area} —{" "}
                    {kost.price != null
                      ? `Rp ${Number(kost.price).toLocaleString("id-ID")}`
                      : "Harga belum tersedia"}
                    {kost.price_period === "yearly" ? " / tahun" : " / bulan"}
                  </span>
                </div>
              </div>

              <div className="admin-katalog-actions">
                <span
                  className={`admin-katalog-status ${
                    kost.available ? "available" : "full"
                  }`}
                >
                  {kost.available ? "TERSEDIA" : "PENUH"}
                </span>

                <button
                  type="button"
                  className="admin-katalog-button"
                  onClick={() => handleToggleKostStatus(kost)}
                  disabled={updatingKost === kost.id}
                >
                  {updatingKost === kost.id
                    ? "Memproses..."
                    : "Ubah Status"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {kostToast && (
        <div className="admin-kost-toast">
          <FaCheckCircle />
          <span>{kostToast}</span>

          <button
            type="button"
            onClick={() => setKostToast("")}
            aria-label="Tutup notifikasi"
          >
            <FaTimes />
          </button>
        </div>
      )}
    </section>
  );

  const renderFullKostPage = () => {
    const fullKosts = kosts.filter((kost) => !kost.available);

    return (
      <section className="admin-module">
        <div className="admin-section-heading">
          <h1>9. Daftar Kost Penuh</h1>
          <p>
            Kamar kost yang sudah terisi penuh dan disembunyikan dari pilihan
            pemesanan survei.
          </p>
        </div>

        {error ? (
          <div className="admin-error">
            <span>{error}</span>
            <button onClick={loadDashboard}>Coba lagi</button>
          </div>
        ) : loading ? (
          <div className="admin-loading">
            Memuat data kost penuh...
          </div>
        ) : (
          <div className="admin-full-kost-wrapper">
            {fullKosts.length === 0 ? (
              <div className="admin-empty">
                Belum ada kost yang berstatus penuh.
              </div>
            ) : (
              <div className="admin-full-kost-grid">
                {fullKosts.map((kost) => (
                  <article className="admin-full-kost-card" key={kost.id}>
                    <img
                      src={kost.image_url || "/images/kost/default.jpg"}
                      alt={kost.name}
                      onError={(e) => {
                        e.currentTarget.src = "/images/kost/default.jpg";
                      }}
                    />

                    <div className="admin-full-kost-info">
                      <strong>{kost.name}</strong>
                      <span>{kost.area}</span>
                      <span className="admin-full-kost-status">
                        PENUH
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    );
  };

  const renderPartnerPage = () => (
    <section className="admin-module">
      <div className="admin-section-heading">
        <h1>10. Manajemen KostFind Partner UMKM</h1>
        <p>Kelola tautan dan promosi partner terdaftar.</p>
      </div>

      {error ? (
        <div className="admin-error">
          <span>{error}</span>
          <button onClick={loadPartners}>Coba lagi</button>
        </div>
      ) : loadingPartners ? (
        <div className="admin-loading">
          Memuat data partner...
        </div>
      ) : partners.length === 0 ? (
        <div className="admin-empty">
          Belum ada partner KostFind yang terdaftar.
        </div>
      ) : (
        <div className="admin-partner-list">
          {partners.map((partner) => (
            <div className="admin-partner-item" key={partner.id}>
              <div className="admin-partner-info">
                <strong>{partner.name}</strong>

                <span>
                  {partner.category} - {partner.address || "-"}
                </span>
              </div>

              {partner.website ? (
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-partner-link"
                >
                  Link Website
                </a>
              ) : (
                <span className="admin-partner-link">
                  Website belum tersedia
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );


  const renderReportPage = () => {
    const isPaid = (value) => {
      const status = String(value || "")
        .trim()
        .toUpperCase();

      return [
        "VERIFIED",
        "TERVERIFIKASI",
        "APPROVED",
        "BERHASIL",
        "PAID",
        "LUNAS",
        "SUCCESS",
        "SUCCEEDED",
        "SUDAH_BAYAR",
      ].includes(status);
    };

    // Pendapatan survei Rp30.000
   const verifiedSurvey = transactions.filter((item) =>
      [
        item.initial_payment_status,
        item.verification_status,
      ].some(isPaid)
    );

    // Pendapatan pelunasan DEAL Rp20.000
    const verifiedDeal = transactions.filter((item) => {
      const decision = String(item.customer_decision || "")
        .trim()
        .toUpperCase();

      return (
        decision === "DEAL" &&
        [
          item.settlement_payment_status,
          item.deal_payment_status,
        ].some(isPaid)
      );
    });

    const surveyRevenue = verifiedSurvey.length * 30000;
    const dealRevenue = verifiedDeal.length * 20000;
    const totalRevenue = surveyRevenue + dealRevenue;

    const formatRupiah = (value) =>
      `Rp ${value.toLocaleString("id-ID")}`;

    return (
      <section className="admin-module admin-report-module">
        <div className="admin-section-heading">
          <h1>11. Laporan Pendapatan Layanan</h1>
          <p>
            Ringkasan total pendapatan dari biaya survei dan komitmen deal.
          </p>
        </div>

        {error ? (
          <div className="admin-error">
            <span>{error}</span>
            <button onClick={loadDashboard}>
              Coba lagi
            </button>
          </div>
        ) : loading ? (
          <div className="admin-loading">
            Memuat laporan pendapatan...
          </div>
        ) : (
          <div className="admin-report-content">
            <div className="admin-report-total">
              <span>TOTAL PENDAPATAN TERVERIFIKASI</span>
              <strong>{formatRupiah(totalRevenue)}</strong>
            </div>

            <div className="admin-report-breakdown">
              <div className="admin-report-card">
                <span>Biaya Survei (Rp30k):</span>
                <strong>{formatRupiah(surveyRevenue)}</strong>
              </div>

              <div className="admin-report-card">
                <span>Pelunasan Deal (Rp20k):</span>
                <strong>{formatRupiah(dealRevenue)}</strong>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  };

  const renderSettingsPage = () => (
    <section className="admin-module admin-settings-module">
      <div className="admin-section-heading">
        <h1>12. Pengaturan Sistem Admin</h1>
        <p>Konfigurasi akun dan nomor QRIS KostFind.</p>
      </div>

      <div className="admin-settings-form">
        <div className="admin-settings-group">
          <label htmlFor="admin-whatsapp">
            Nomor WhatsApp Business Admin
          </label>

          <input
            id="admin-whatsapp"
            type="tel"
            value={adminWhatsapp}
            onChange={(e) => {
              setAdminWhatsapp(e.target.value);
              setSettingsSaved(false);
            }}
          />
        </div>

        <div className="admin-settings-group">
          <label>Status QRIS Pembayaran</label>

          <span className="admin-settings-status">
            AKTIF
          </span>
        </div>

        <button
          type="button"
          className="admin-settings-save"
          onClick={handleSaveSettings}
          disabled={savingSettings}
        >
          {savingSettings ? "Menyimpan..." : "Simpan Pengaturan"}
        </button>

        {settingsError && (
          <p className="admin-settings-error">{settingsError}</p>
        )}

        {settingsSaved && (
          <div className="admin-settings-toast">
            <span className="admin-settings-toast-icon">✓</span>
            <span>Pengaturan disimpan!</span>

            <button
              type="button"
              onClick={() => setSettingsSaved(false)}
              aria-label="Tutup notifikasi"
            >
              <FaTimes />
            </button>
          </div>
        )}
      </div>
    </section>
  );

  return (
    <div className="admin-page">

      <Header />
      {toast && (
        <div className={`admin-toast ${toast.type}`}>
          <span className="admin-toast-icon">
            {toast.type === "success" ? "✓" : "!"}
          </span>

          <strong>{toast.message}</strong>

          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Tutup notifikasi"
          >
            <FaTimes />
          </button>
        </div>
      )}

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
                              {activity.transaction_code || activity.id} berhasil dibuat oleh <strong>{activity.customer_name || "User tidak diketahui"}</strong>.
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
          ) : activeMenu === "partner" ? (
            renderPartnerPage()
          ) : activeMenu === "kost" ? (
            renderKostPage()
          ) : activeMenu === "kost-penuh" ? (
            renderFullKostPage()
          ) : activeMenu === "jadwal" ? (
            renderSchedulePage()
          ) : activeMenu === "status" ? (
            renderSurveyStatusPage()
          ) : activeMenu === "deal" ? (
            renderDealPage()
          ) : activeMenu === "laporan" ? (
            renderReportPage()
          ) : activeMenu === "pengaturan" ? (
            renderSettingsPage()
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