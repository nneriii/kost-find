import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import HomeAfterLogin from "./pages/HomeAfterLogin";

import Search from "./pages/Search";
import SearchAfterLogin from "./pages/SearchAfterLogin";

import KostDetail from "./pages/KostDetail";
import KostDetailAfterLogin from "./pages/KostDetailAfterLogin";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Favorites from "./pages/Favorites";
import FavoritesAfterLogin from "./pages/FavoritesAfterLogin";

import Profile from "./pages/Profile";

import CaraKerja from "./pages/CaraKerja";
import CaraKerjaAfterLogin from "./pages/CaraKerjaAfterLogin";

import TentangKami from "./pages/TentangKami";
import TentangKamiAfterLogin from "./pages/TentangKamiAfterLogin";

import PartnerPopup from "./components/PartnerPopup";
import Partners from "./pages/Partners";
import PartnersAfterLogin from "./pages/PartnersAfterLogin";

import PartnerDetail from "./pages/PartnerDetail";
import PartnerDetailAfterLogin from "./pages/PartnerDetailAfterLogin";

import SurveyBooking from "./components/SurveyBooking";
import SurveyBookingAfterLogin from "./components/SurveyBookingAfterLogin";

import SurveyPayment from "./pages/SurveyPayment";
import SurveyPaymentAfterLogin from "./pages/SurveyPaymentAfterLogin";

import OwnerRegister from "./pages/OwnerRegister";
import ActivityHistoryAfterLogin from "./pages/ActivityHistoryAfterLogin";

function App() {
  return (
    <BrowserRouter>
      <PartnerPopup />
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/home-after-login"
          element={<HomeAfterLogin />}
        />

        <Route
          path="/search"
          element={<Search />}
        />

        <Route
          path="/search-after-login"
          element={<SearchAfterLogin />}
        />

        <Route
          path="/kost/:id"
          element={<KostDetail />}
        />

        <Route
          path="/kost-after-login/:id"
          element={<KostDetailAfterLogin />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/favorites-after-login"
          element={<FavoritesAfterLogin />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/cara-kerja"
          element={<CaraKerja />}
        />

        <Route
          path="/cara-kerja-after-login"
          element={<CaraKerjaAfterLogin />}
        />

        <Route
          path="/tentang-kami"
          element={<TentangKami />}
        />

        <Route
          path="/tentang-kami-after-login"
          element={<TentangKamiAfterLogin />}
        />

        <Route
          path="/partners"
          element={<Partners />}
        />

        <Route
          path="/partners-after-login"
          element={<PartnersAfterLogin />}
        />

        <Route
          path="/partners/:id"
          element={<PartnerDetail />}
        />

        <Route
          path="/partners-after-login/:id"
          element={<PartnerDetailAfterLogin />}
        />

        <Route
          path="/survey-booking"
          element={<SurveyBooking />}
        />

        <Route
          path="/survey-booking-after-login"
          element={<SurveyBookingAfterLogin />}
        />

        <Route
          path="/survey-payment"
          element={<SurveyPayment />}
        />

        <Route
          path="/survey-payment-after-login"
          element={<SurveyPaymentAfterLogin />}
        />

        <Route
          path="/owner-register"
          element={<OwnerRegister />}
        />

        <Route
          path="/activity-history-after-login"
          element={<ActivityHistoryAfterLogin />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;