import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import Search from "./pages/Search";
import KostDetail from "./pages/KostDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import CaraKerja from "./pages/CaraKerja";
import TentangKami from "./pages/TentangKami";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/search"
          element={<Search />}
        />

        <Route
          path="/kost/:id"
          element={<KostDetail />}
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
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/cara-kerja" 
          element={<CaraKerja />} 
        />

        <Route 
          path="/tentang-kami" 
          element={<TentangKami />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;