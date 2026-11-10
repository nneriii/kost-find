
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import PartnerPopup from "./components/PartnerPopup.jsx";
import KostDetail from "./pages/KostDetail.jsx";

import "./App.css";

function HomePage() {
  const [showPartnerPopup, setShowPartnerPopup] = useState(() => {
    const alreadyShown = sessionStorage.getItem("partnerPopupShown");

    if (!alreadyShown) {
      sessionStorage.setItem("partnerPopupShown", "true");
      return true;
    }

    return false;
  });

  return (
    <>
      <Home />

      {showPartnerPopup && (
        <PartnerPopup onClose={() => setShowPartnerPopup(false)} />
      )}
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/kost/:id" element={<KostDetail />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;