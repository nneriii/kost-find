
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import HeaderAfterLogin from "../components/HeaderAfterLogin";
import FooterAfterLogin from "../components/FooterAfterLogin";
import KostCardAfterLogin from "../components/KostCardAfterLogin";
import KostData from "../data/KostData";
import "./Search.css";
import "./SearchAfterLogin.css";

function SearchAfterLogin() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [location, setLocation] = useState(
    searchParams.get("location") || ""
  );
  const [budget, setBudget] = useState(
    searchParams.get("budget") || ""
  );
  const [type, setType] = useState(
    searchParams.get("type") || ""
  );

  const showAll = searchParams.get("showAll") === "true";
  const searched = searchParams.get("searched") === "1";
  const hasSearched = showAll || searched;

  const filteredKost = useMemo(() => {
    if (showAll) return KostData;
    if (!searched) return [];

    const keyword = (searchParams.get("location") || "")
      .trim()
      .toLowerCase();

    const selectedBudget = searchParams.get("budget") || "";
    const selectedType = searchParams.get("type") || "";

    return KostData.filter((kost) => {
      const matchesLocation =
        !keyword ||
        [kost.name, kost.location, kost.area].some((value) =>
          (value || "").toLowerCase().includes(keyword)
        );

      let matchesBudget = true;

      if (selectedBudget === "under-1m") {
        matchesBudget = kost.price < 1000000;
      } else if (selectedBudget === "1m-2m") {
        matchesBudget =
          kost.price >= 1000000 && kost.price <= 2000000;
      } else if (selectedBudget === "2m-3m") {
        matchesBudget =
          kost.price > 2000000 && kost.price <= 3000000;
      } else if (selectedBudget === "above-3m") {
        matchesBudget = kost.price > 3000000;
      }

      const matchesType =
        !selectedType ||
        (kost.type || "").toLowerCase() ===
          selectedType.toLowerCase();

      return matchesLocation && matchesBudget && matchesType;
    });
  }, [showAll, searched, searchParams]);

  function handleSubmit(event) {
    event.preventDefault();

    const params = new URLSearchParams();
    params.set("searched", "1");

    if (location.trim()) params.set("location", location.trim());
    if (budget) params.set("budget", budget);
    if (type) params.set("type", type);

    setSearchParams(params);
  }

  function handleReset() {
    setLocation("");
    setBudget("");
    setType("");
    setSearchParams({});
  }

  return (
    <>
      <HeaderAfterLogin />

      <main className={`search-page ${showAll ? "all-kost-page" : ""}`}>
        <header className="page-intro">
          <p className="eyebrow">
            {showAll ? "KostFind COLLECTION" : "FIND YOUR KOST"}
          </p>

          <h1>
            {showAll ? "Semua Kost Tersedia" : "Temukan Kost Impianmu"}
          </h1>

          <p>
            {showAll
              ? "Jelajahi semua pilihan kost yang tersedia di kawasan Jimbaran dan sekitarnya."
              : "Cari tempat tinggal yang sesuai dengan lokasi kampus, budget, dan kebutuhanmu."}
          </p>

          <div className="collection-back-wrapper">
            <Link
              to="/home-after-login"
              className="collection-back-button"
            >
              <span aria-hidden="true">←</span>
              Kembali ke Home
            </Link>
          </div>
        </header>

        {!showAll && (
          <form
            className="search-page-filters"
            onSubmit={handleSubmit}
            role="search"
          >
            <div className="search-field">
              <label htmlFor="search-location">Lokasi atau Nama Kost</label>
              <input
                id="search-location"
                type="search"
                placeholder="Contoh: Jimbaran, Goa Gong"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </div>

            <div className="search-field">
              <label htmlFor="search-budget">Budget per Bulan</label>
              <select
                id="search-budget"
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
              >
                <option value="">Semua harga</option>
                <option value="under-1m">Di bawah Rp1 juta</option>
                <option value="1m-2m">Rp1 juta – Rp2 juta</option>
                <option value="2m-3m">Di atas Rp2 juta – Rp3 juta</option>
                <option value="above-3m">Di atas Rp3 juta</option>
              </select>
            </div>

            <div className="search-field">
              <label htmlFor="search-type">Tipe Kost</label>
              <select
                id="search-type"
                value={type}
                onChange={(event) => setType(event.target.value)}
              >
                <option value="">Semua tipe</option>
                <option value="Putri">Kost Putri</option>
                <option value="Putra">Kost Putra</option>
                <option value="Campur">Kost Campur</option>
              </select>
            </div>

            <div className="filter-actions">
              <button
                type="button"
                className="filter-button filter-button-reset"
                onClick={handleReset}
              >
                Reset Filter
              </button>

              <button
                type="submit"
                className="filter-button filter-button-submit"
              >
                Cari Kost →
              </button>
            </div>
          </form>
        )}

        {!hasSearched && !showAll ? (
          <section className="search-empty-state">
            <h2>Siap menemukan kost yang cocok?</h2>
            <p>
              Masukkan lokasi atau pilih filter sesuai kebutuhan,
              lalu tekan Cari Kost untuk melihat hasilnya.
            </p>
          </section>
        ) : (
          <section className="search-results-section" aria-live="polite">
            <div className="results-heading">
              <div>
                <h2>
                  {showAll ? "Jelajahi Semua Kost" : "Hasil Pencarian"}
                </h2>
                <p>
                  {showAll
                    ? "Semua pilihan kost dalam katalog KostFind"
                    : "Kost yang sesuai dengan filter pilihanmu"}
                </p>
              </div>

              <span className="results-count">
                {filteredKost.length} kost ditemukan
              </span>
            </div>

            {filteredKost.length > 0 ? (
              <div className="search-results-grid">
                {filteredKost.map((kost) => (
                  <KostCardAfterLogin key={kost.id} kost={kost} />
                ))}
              </div>
            ) : (
              <div className="search-empty-state">
                <h3>Kost belum ditemukan</h3>
                <p>Coba ubah lokasi, budget, atau tipe kost.</p>
                <button
                  type="button"
                  className="filter-button filter-button-submit"
                  onClick={handleReset}
                >
                  Reset Filter
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      <FooterAfterLogin />
    </>
  );
}

export default SearchAfterLogin;
