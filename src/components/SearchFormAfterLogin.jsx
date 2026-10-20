
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchForm.css";

function SearchFormAfterLogin() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [type, setType] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const params = new URLSearchParams();
    params.set("searched", "1");

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (budget) {
      params.set("budget", budget);
    }

    if (type) {
      params.set("type", type);
    }

    navigate(`/search-after-login?${params.toString()}`);
  }

  return (
    <form
      className="search-form"
      onSubmit={handleSubmit}
      role="search"
    >
      <fieldset>
        <legend className="sr-only">
          Filter pencarian kost
        </legend>

        <div className="search-field">
          <label htmlFor="kost-location-after-login">
            Lokasi
          </label>

          <input
            type="search"
            id="kost-location-after-login"
            name="location"
            placeholder="Contoh: Jimbaran"
            value={location}
            onChange={(event) =>
              setLocation(event.target.value)
            }
          />
        </div>

        <div className="search-field">
          <label htmlFor="kost-budget-after-login">
            Budget per Bulan
          </label>

          <select
            id="kost-budget-after-login"
            name="budget"
            value={budget}
            onChange={(event) =>
              setBudget(event.target.value)
            }
          >
            <option value="">Semua harga</option>
            <option value="under-1m">
              Di bawah Rp1 juta
            </option>
            <option value="1m-2m">
              Rp1 juta – Rp2 juta
            </option>
            <option value="2m-3m">
              Rp2 juta – Rp3 juta
            </option>
            <option value="above-3m">
              Di atas Rp3 juta
            </option>
          </select>
        </div>

        <div className="search-field">
          <label htmlFor="kost-type-after-login">
            Tipe Kost
          </label>

          <select
            id="kost-type-after-login"
            name="type"
            value={type}
            onChange={(event) =>
              setType(event.target.value)
            }
          >
            <option value="">Semua tipe</option>
            <option value="Putri">Kost Putri</option>
            <option value="Putra">Kost Putra</option>
            <option value="Campur">Kost Campur</option>
          </select>
        </div>

        <button type="submit" className="button-search">
          <span aria-hidden="true">⌕</span>
          Cari Kost
        </button>
      </fieldset>
    </form>
  );
}

export default SearchFormAfterLogin;
